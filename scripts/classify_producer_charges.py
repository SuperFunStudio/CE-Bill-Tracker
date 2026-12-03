"""Classify every stated charge in prod's fee_amounts into receipt line types, payer and category.

Read-only against prod (input file comes from extract_rates.py). Results are cached one JSON object
per line in the output file, so a rerun skips batches already done.
"""
import json, sys, os, concurrent.futures as cf
import anthropic

LAWS_PATH, OUT_PATH = sys.argv[1], sys.argv[2]

LINE_TYPES = ['pro_fee', 'government_epr_fee', 'product_tax', 'shortfall_levy', 'registration_admin',
              'collected_charge', 'deposit', 'municipal_tax', 'penalty', 'other_party_cost', 'not_a_charge']
PAYERS = ['producer', 'importer', 'retailer_or_outlet', 'consumer', 'pro_or_scheme', 'waste_operator',
          'public_body', 'unclear']
CATS = ['packaging', 'textiles', 'electronics', 'batteries', 'vehicles', 'furniture', 'chemicals', 'pharma',
        'solar', 'construction', 'other']

SYSTEM = """You classify charges stated in circular-economy laws so they can be shown as line items on a producer's itemized bill: every amount a business owes because it places a product or its packaging on a market.

For each entry, choose:

line_type
- pro_fee: paid by producers to a producer responsibility organisation, compliance scheme, collective system or deposit-system operator (including scheme membership fees).
- government_epr_fee: an EPR or product fee paid to a government authority, public fund or state-run scheme as the main way producer responsibility is financed (e.g. a national recycling fund fee, an eco-fee per tonne placed on the market, a single-use plastics fund levy).
- product_tax: a tax on products or packaging placed on the market (plastic packaging tax, excise), owed whether or not the business is in a scheme.
- shortfall_levy: owed only when a target or obligation is missed, or as the alternative to joining a scheme (product fee on unmet recycling targets, resource tax for producers outside a scheme).
- registration_admin: registration, licence, application, annual subsistence or reporting fees that a producer or its scheme pays an authority.
- collected_charge: a charge the seller must collect from its customers and remit or show separately (bag charges, cup or container charges at the till, single-use surcharges).
- deposit: a refundable deposit or redemption value, or handling fees paid between distributors, retailers and redemption points in a deposit system.
- municipal_tax: a local tax set by a city or municipality on products or packaging.
- penalty: a fine or sanction for breaking the rules.
- other_party_cost: a charge borne by someone other than the business placing the product: waste operators, landfill or incineration taxes, permits for waste facilities, payments from schemes to municipalities, grants, inspection fees for slaughterhouses, ship recycling certificates.
- not_a_charge: a threshold, target, cost cap, budget, cost-sharing percentage, or anything that is not an amount someone pays.

payer: who pays it. producer (brand owner, manufacturer or first business to place it on the market), importer, retailer_or_outlet (the shop, restaurant or seller), consumer, pro_or_scheme, waste_operator, public_body, or unclear.

category: the product category the charge applies to: packaging (includes single-use plastic items and beverage containers), textiles (clothing, footwear, household textiles), electronics, batteries, vehicles (cars, tyres, oils), furniture (furniture, mattresses, carpet), chemicals (paint, hazardous household products, mercury, pesticides), pharma (medicines, sharps), solar, construction, or other.

label: a short English receipt line, at most 60 characters, naming the charge and its unit, e.g. "Plastic packaging tax, per tonne" or "Refashion eco-contribution, per item".

Judge from the law title, the excerpt and the entry text. Return one item for every entry, with its law id and index exactly as given."""

SCHEMA = {
    'type': 'object',
    'properties': {'items': {'type': 'array', 'items': {
        'type': 'object',
        'properties': {
            'law': {'type': 'integer'}, 'i': {'type': 'integer'},
            'line_type': {'type': 'string', 'enum': LINE_TYPES},
            'payer': {'type': 'string', 'enum': PAYERS},
            'category': {'type': 'string', 'enum': CATS},
            'label': {'type': 'string'},
        },
        'required': ['law', 'i', 'line_type', 'payer', 'category', 'label'],
        'additionalProperties': False,
    }}},
    'required': ['items'], 'additionalProperties': False,
}


def batches(laws, size=40):
    cur, n = [], 0
    for law in laws:
        rates = law['rates']
        for start in range(0, len(rates), size):
            chunk = dict(law, rates=rates[start:start + size])
            if n + len(chunk['rates']) > size and cur:
                yield cur
                cur, n = [], 0
            cur.append(chunk)
            n += len(chunk['rates'])
    if cur:
        yield cur


def render(batch):
    parts = []
    for law in batch:
        parts.append(
            f"<law id=\"{law['bill_id']}\" market=\"{law['region']}/{law['state']}\" status=\"{law['status']}\">\n"
            f"Title: {law['title']}\nExcerpt: {law['excerpt']}\nEntries:\n" +
            '\n'.join(f"  [{r['i']}] {r['material']} | basis={r['basis']} | amount={r['amount']} {r['currency'] or ''}"
                      for r in law['rates']) + '\n</law>')
    return '\n\n'.join(parts)


def key(batch):
    return '|'.join(f"{l['bill_id']}:{l['rates'][0]['i']}" for l in batch)


def run(client, batch):
    resp = client.messages.create(
        model='claude-opus-5-5',
        max_tokens=16000,
        system=SYSTEM,
        messages=[{'role': 'user', 'content': render(batch)}],
        extra_headers={'anthropic-beta': 'server-side-fallback-2026-07-01'},
        extra_body={'output_config': {'effort': 'low', 'format': {'type': 'json_schema', 'schema': SCHEMA}},
                    'fallbacks': 'default'},
    )
    if resp.stop_reason in ('refusal', 'max_tokens'):
        raise RuntimeError(f'stop_reason={resp.stop_reason}')
    text = next(b.text for b in resp.content if b.type == 'text')
    items = json.loads(text)['items']
    return items, resp.usage.input_tokens, resp.usage.output_tokens


def main():
    laws = json.load(open(LAWS_PATH, encoding='utf-8'))
    done = set()
    if os.path.exists(OUT_PATH):
        for line in open(OUT_PATH, encoding='utf-8'):
            done.add(json.loads(line)['key'])
    todo = [b for b in batches(laws) if key(b) not in done]
    print(f'{len(todo)} batches to run ({len(done)} cached)', flush=True)
    client = anthropic.Anthropic(max_retries=4)
    tin = tout = 0
    with cf.ThreadPoolExecutor(6) as ex, open(OUT_PATH, 'a', encoding='utf-8') as out:
        futs = {ex.submit(run, client, b): b for b in todo}
        for n, f in enumerate(cf.as_completed(futs), 1):
            b = futs[f]
            try:
                items, i_t, o_t = f.result()
            except Exception as e:  # leave it uncached; a rerun retries it
                print('batch failed:', key(b)[:60], type(e).__name__, str(e)[:120], flush=True)
                continue
            tin += i_t; tout += o_t
            out.write(json.dumps({'key': key(b), 'items': items}, ensure_ascii=False) + '\n')
            out.flush()
            if n % 10 == 0:
                print(f'{n}/{len(todo)} done', flush=True)
    print(f'tokens in={tin} out={tout} est cost=${tin * 4e-6 + tout * 20e-6:.2f}')


if __name__ == '__main__':
    main()
