"""Export the Yum "Task 1 – Regional Policy Landscape" table (Europe, LA&C, Asia) from the corpus.

Why
---
Yum's template asks, per policy: type, status, EPR parameters, covered products, obligated entity,
and a PRO block (required/permitted, names, role, outlook). This fills it from ``bills`` +
``compliance_details`` for the ce_relevant laws of the 38 regions Yum operates in, and adds
SignalScout columns for fees / financial mechanisms and eco-modulation.

Two layers, kept separate on purpose:

* per-law columns come from each act's extracted text — the v4 ``fee_amounts`` / ``penalties`` /
  ``eco_modulation`` envelopes, NOT the legacy ``fees.details`` string (stale schema; the first
  export read only that and came out with no fee or eco-modulation data);
* laws rarely name PROs or set tariffs (the PRO/authority publishes those yearly), so PRO names,
  tariffs and outlook fall back to the country-level packaging reference in
  ``pro_fee_reference.py``, tagged "[country ref]" in the cell and listed on its own tab with a
  confidence column.

Read-only. Writes an .xlsx (4 tabs) and a CSV of the main tab to --out-dir. Point --dsn at prod
through the Cloud SQL Auth Proxy (prod is the mature corpus):

    python scripts/export_yum_policy_landscape.py --dsn "postgresql://signalscout:<pw>@127.0.0.1:5462/signalscout"

Needs openpyxl (not in requirements.txt — script-only): ``pip install openpyxl``.
"""
import argparse, asyncio, asyncpg, json, re, csv, datetime, collections, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))
sys.path.insert(0, str(Path(__file__).parent))

from app.config import settings  # noqa: E402
from pro_fee_reference import REF, COLS as REF_COLS  # noqa: E402

try:
    from openpyxl import Workbook
    from openpyxl.styles import Font, Alignment, PatternFill
    from openpyxl.utils import get_column_letter
except ImportError:
    sys.exit("openpyxl is required: pip install openpyxl")

TODAY=datetime.date.today()
EU_MS={'AT':'Austria','BE':'Belgium','BG':'Bulgaria','HR':'Croatia','CY':'Cyprus','CZ':'Czechia','DK':'Denmark','EE':'Estonia','FI':'Finland','FR':'France','DE':'Germany','GR':'Greece','HU':'Hungary','IE':'Ireland','IT':'Italy','LV':'Latvia','LT':'Lithuania','LU':'Luxembourg','MT':'Malta','NL':'Netherlands','PL':'Poland','PT':'Portugal','RO':'Romania','SK':'Slovakia','SI':'Slovenia','ES':'Spain','SE':'Sweden'}
OTHER={'EU':'European Union (EU-wide)','MX':'Mexico','CO':'Colombia','BR':'Brazil','EC':'Ecuador','ID':'Indonesia','MY':'Malaysia','VN':'Vietnam','IN':'India','JP':'Japan','PH':'Philippines','TH':'Thailand'}
NAMES={**EU_MS,**OTHER}
REGION={**{k:'Europe' for k in EU_MS},'EU':'Europe','MX':'LA&C','CO':'LA&C','BR':'LA&C','EC':'LA&C','ID':'Asia','MY':'Asia','VN':'Asia','IN':'Asia','JP':'Asia','PH':'Asia','TH':'Asia'}
ORDER=['EU']+sorted(EU_MS,key=lambda k:EU_MS[k])+['MX','CO','BR','EC','ID','MY','VN','IN','JP','PH','TH']
ITYPE={'epr':'EPR','labeling':'Labeling law','deposit_return':'Deposit return scheme','disposal_ban':'Disposal/landfill ban','recycled_content':'Recycled-content mandate','chemical_restriction':'Chemical/substance restriction','organics_diversion':'Organics/food-waste diversion','incentives':'Incentives/fiscal instrument','waste_shipment':'Waste shipment regulation','right_to_repair':'Right to repair','other':'Waste regulation (general)','product_stewardship':'Product stewardship','budget':'Budget/appropriation','preemption':'Preemption'}
HEAD1=["Geography","","","","","","Policy Information","","","","","","","*For EPR Policies: Producer Responsibility Organizations (PROs)*","","","","","Sources","","","","","SignalScout (added)","","","","",""]
HEAD2=["Region (Europe, LA&C, Asia)","Country","State/Province/Municipality (If applicable)","Yum Presence: # KFC Stores","Yum Presence: # Taco Bell Stores","Yum Presence: # Habit Burger Grill Stores","Policy Name","Policy Type (ex. EPR, packaging law, waste regulation, single-use plastics policy, etc.)","Policy Status (Proposed / adopted / in force / under revision, for example)","Adoption Date (or Effective date)","EPR Parameters / requirements IF it's EPR","Covered Products/materials (packaging types, food-service packaging, etc.)","Obligated entity (ex. Producer, importer, distributor, retailer, restaurant/food-service operator, franchisee, etc.)","PRO required/ permitted?","PRO name(s)","PRO Role","PRO stability/ outlook?","Potential Yum engagement opportunity?","Source/links","Source/links","Source/links","Source/links","Source/links","Summary (English)","Food-service relevance","SignalScout ID / notes","Fees & financial mechanisms (from legal text)","Eco-modulation (from legal text)","Country PRO tariffs & other charges (reference – see 'PRO & fee reference' tab)"]
FS_KW=re.compile(r"food[- ]?service|take[- ]?away|takeout|take-out|restaurant|caf[eé]\b|catering|horeca|fast[- ]food|\bcups?\b|cutlery|\bstraws?\b|food container|lunch box|single[- ]use (plastic|tableware|cup|packag|item|product)|disposable (tableware|cup|plate|packag|food|cutlery)|beverage container|vending|à emporter|restauration|vaisselle|gobelet|descartáve|desechable|un solo uso|sekali pakai|使い捨て|飲食|外食|food packaging|plastic bag|carrier bag|carry bag|polystyrene|styrofoam|\bEPS\b",re.I)
PKG_KW=re.compile(r"packag|emballage|embalag|envase|empaque|embalaje|verpack|opakow|förpack|verpakking|imballagg|kemasan|容器包装|包装|single[- ]use plastic|plastic (bag|product|waste)|plastic straw|bottle|beverage container|organic waste|food waste|biowaste|bio-waste|gaspillage|desperdício|desperdicio|sampah plastik|食品ロス|食品循環",re.I)
PKG_MAT={'plastic_packaging','paper_packaging','glass','biobased','organics','all'}

def clip(s,n):
    s=re.sub(r"\s+"," ",s or "").strip()
    return s if len(s)<=n else s[:n-1].rsplit(" ",1)[0]+"…"

def pct_list(items,key='material'):
    out=[]
    for t in items or []:
        if isinstance(t,dict) and t.get('percent') is not None:
            out.append(f"{t.get(key) or t.get('scope')}: {t['percent']}%"+(f" by {t['by_year']}" if t.get('by_year') else ""))
    return out

def epr_params(cd):
    p=[]
    po=cd.get('producer_obligations') or []
    if isinstance(po,list) and po: p.append("Obligations: "+"; ".join(clip(str(x),180) for x in po[:4]))
    ct=pct_list((cd.get('collection_targets') or {}).get('targets'))
    if ct: p.append("Collection/recycling targets: "+"; ".join(ct[:6]))
    rc=pct_list((cd.get('recycled_content') or {}).get('minimums'))
    if rc: p.append("Recycled content: "+"; ".join(rc[:6]))
    rr=pct_list((cd.get('reuse_refill') or {}).get('targets'),'scope')
    if rr: p.append("Reuse targets: "+"; ".join(rr[:4]))
    return clip(" | ".join(p),1500) or "EPR – parameters not extracted from text"

BASIS={'per_ton':'per tonne','per_unit':'per unit','flat':'flat','percent_revenue':'% of revenue','eco_modulated':'eco-modulated'}
NOFEE=('not specif','does not establish','no specific','not set','not provided','no fee','none','n/a','not applicable','unknown','not mention')

def env(cd,k):
    e=cd.get(k)
    return e if isinstance(e,dict) else {}

def num(v):
    try: return float(str(v).replace(',',''))
    except (TypeError,ValueError): return None

# Reads the v4 fee_amounts / penalties envelopes, not just the legacy fees.details string the
# first export relied on (fee-data-api-feasibility: fees.details is the stale schema).
def fee_text(cd):
    p=[]
    fa=env(cd,'fee_amounts')
    if fa.get('status')=='present':
        rates=[]
        for x in fa.get('rates') or []:
            if not isinstance(x,dict): continue
            a=num(x.get('amount')); b=x.get('basis'); m=str(x.get('material') or '')
            if a is None: s=f"rate set by implementing act/PRO ({BASIS.get(b,b or 'basis unspecified')})"
            elif b=='percent_revenue': s=f"{a:,.4g}%"
            else:
                # the material text often states the real unit ("per kg") when the basis tag disagrees
                unit="" if re.search(r"per (kg|kilogram|unit|item|tonne|ton)\b|/kg|/t\b",m,re.I) else BASIS.get(b,b or '')
                s=f"{a:,.4g} {x.get('currency') or ''} {unit}".strip()
            if x.get('material'): s+=f" – {clip(str(x['material']),160)}"
            rates.append(s)
        if rates: p.append("Rates: "+"; ".join(rates[:6]))
    f=env(cd,'fees')
    d=f.get('details') or ''
    if d and not any(x in d.lower() for x in NOFEE):
        p.append(f"Mechanism ({f.get('structure') or 'unspecified'}): "+clip(d,320))
    pen=env(cd,'penalties')
    if pen.get('status')=='present':
        a=num(pen.get('max_amount'))
        p.append("Penalties: "+(f"up to {a:,.0f} {pen.get('currency') or ''}"+(f" per {pen['per']}" if pen.get('per') not in (None,'null') else "") if a is not None else "stated in text, amount not specified"))
    if p: return clip(" | ".join(p),1200)
    st=fa.get('status')
    return {'absent':"No fee amounts stated in this act (text reviewed) – tariffs usually set by PRO/authority, see country reference",'not_applicable':"N/A"}.get(st,"Not extracted – check source")

def ecomod_text(cd,is_epr):
    em=env(cd,'eco_modulation'); st=em.get('status')
    if st=='present':
        cr=[str(c.get('criterion') or c.get('detail') or c) if isinstance(c,dict) else str(c) for c in em.get('criteria') or []]
        s="Yes – "+("; ".join(clip(c,160) for c in cr[:6]) if cr else "criteria not itemised")
        if em.get('source_excerpt'): s+=f' | Excerpt: "{clip(em["source_excerpt"],220)}"'
        return clip(s,900)
    if st=='absent': return "None in this act (text reviewed)"+(" – may be set in PRO tariff, see country reference" if is_epr else "")
    if st=='not_applicable': return "N/A"
    return "Not extracted – check source"

def ref_summary(k):
    r=REF.get(k)
    if not r: return ""
    parts=[f"PROs: {r[0]}",f"Billing: {r[2]}"]
    if r[3] not in ("","—","Not captured","None set"): parts.append(f"Tariffs: {r[3]}")
    if r[4] not in ("","—","Not captured","None set","None"): parts.append(f"Eco-mod: {r[4]}")
    if r[5] not in ("","—"): parts.append(f"Other charges: {r[5]}")
    return clip(" | ".join(parts),1500)+f" [{r[8].split(' – ')[0].split(' (')[0]}]"

def pro_fields(cd):
    ps=cd.get('pro_structure') or {}; pr=cd.get('pro_requirements')
    model=ps.get('model') or 'unspecified'
    req={'collective':'Yes – collective PRO(s) required/permitted','single_pro':'Yes – single PRO','multiple_pro':'Yes – multiple competing PROs permitted','individual':'Individual compliance (PRO optional / not mandated)','government':'Government-run scheme (no private PRO)','government_run':'Government-run scheme (no private PRO)','competitive_pros':'Yes – multiple competing PROs permitted','not_applicable':'N/A','hybrid':'Individual or collective (PRO permitted)'}.get(model)
    if not req:
        req = "Not specified in text – see PRO role" if pr else "Not extracted – check source"
    names="; ".join(n if isinstance(n,str) else (n.get('name') or "") for n in (ps.get('named_pros') or []))
    role=clip(pr if isinstance(pr,str) else (json.dumps(pr,ensure_ascii=False) if pr else (ps.get('source_excerpt') or "")),700)
    return req,names,role

def status_of(r,cd):
    st=(r['status'] or '').lower(); eff=r['effective_date']
    if not eff and isinstance(cd.get('effective_date'),str):
        try: eff=datetime.date.fromisoformat(cd['effective_date'][:10])
        except ValueError: eff=None
    if st=='repealed': s='Repealed'
    elif st in('active','introduced','pending'): s='Proposed / in legislative process'
    elif eff and eff>TODAY: s='Adopted (not yet in force)'
    else: s='In force' if st=='enacted' else (r['status'] or '')
    if r['is_amending']: s+=' – amending act'
    d=[]
    if r['status_date']: d.append(f"{'Introduced/last action' if s.startswith('Proposed') else 'Adopted'} {r['status_date']}")
    if eff: d.append(f"Effective {eff}")
    return s,"; ".join(d)

def sup_flag(cd):
    for it in (cd.get('bans_restrictions') or {}).get('items') or []:
        if isinstance(it,dict) and re.search(r"single[- ]use|disposable|plastic bag|carry bag|straw|cutlery|polystyrene|foam",str(it.get('target')),re.I): return True
    return False

# Policies that matter to Yum but are not in the corpus (unreachable national sources, drafts, or
# Cabinet policy rather than law). Kept out of `bills` on purpose; labelled in the notes column.
DR="NOT IN SIGNALSCOUT CORPUS – desk research {}, verify before use"
RESEARCH=[
 ('TH',dict(name="Draft Sustainable Packaging Materials Management Act (Pollution Control Department)",type="EPR; Packaging law",
   status="Proposed – draft bill (2nd public consultation 11–25 Feb 2025; Cabinet/parliament status unconfirmed Oct 2026)",
   dates="Draft released 2024-03-18 and 2025-01-31; expected enactment 2027; in force 360 days after Royal Gazette publication, penalties 2 years after",
   params="Producers, importers and brand owners would be financially and operationally responsible for packaging they place on the market, discharged through certified PROs. Fee levels, targets and eco-modulation not yet published.",
   cov="Packaging of at least five material types: glass, metal, paper, plastic, composite",
   obl="Producers, importers, brand owners (draft)",req="Yes – certified PROs (draft)",
   names="None certified yet. Today: TIPMSE (Federation of Thai Industries institute driving EPR); PRO-Thailand Network (voluntary, launched Jun 2023; members incl. Coca-Cola, Nestlé, Tetra Pak)",
   role="Collection and recycling of post-consumer packaging on members' behalf (draft)",
   outlook="Slipped from 2026 to expected 2027 enactment",
   opp="[auto-flag] Proposed EPR covering food & beverage packaging – engagement window before enactment; consider PRO-Thailand Network membership",
   src=["https://enviliance.com/regions/southeast-asia/th/report_13183","https://sustainability.chemlinked.com/news/thailand-unveils-the-draft-of-the-sustainable-packaging-management-act","https://www.thailand.go.th/event-detail/001_04_024","https://bangkokpost.com/thailand/pr/2647651/epr-driven-pro-transforms-thai-post-consumer-packaging-landscape"],
   summary="Thailand's first packaging EPR law, still in draft: producers and brand owners would fund collection and recycling of glass, metal, paper, plastic and composite packaging through certified PROs.",
   rel="High – all consumer packaging incl. food-service",fees="Not yet published in the draft",eco="Not yet published in the draft")),
 ('TH',dict(name="Roadmap on Plastic Waste Management 2018–2030 + Action Plan on Plastic Waste Management Phase I (2020–2022) and Phase II (2023–2027)",
   type="Single-use plastics policy",status="Adopted – Cabinet policy (not legislation); enforcement of the 2022 phase-outs unconfirmed",
   dates="Roadmap 2019; Phase I approved Nov 2021; Phase II 2023–2027",params="N/A – not an EPR instrument (Phase II pilots EPR for low-recycling-rate plastics)",
   cov="Phase-out targeted by 2022: foam food containers, plastic straws (exceptions for children, patients, elderly), carrier bags <36 µm, plastic cups <100 µm. By 2027: 100% of target plastics (bottles, caps, single-layer film, carrier bags, cups, utensils, boxes/trays, lids) recycled or reused, not landfilled",
   obl="Government programme – implemented through retailers, food-service operators and local authorities; voluntary retailer carrier-bag ban since 1 Jan 2020",
   req="",names="",role="",outlook="",
   opp="[auto-flag] Foam food containers, straws, cups targeted – packaging-substitution planning; watch for binding rules",
   src=["https://www.iea.org/policies/26016-roadmap-on-plastic-waste-management-2018-2030","https://rkcmpd-eria.org/thailand/action-plans-and-roadmaps","https://www.env.go.jp/en/recycle/asian_net/Annual_Workshops/2025_PDF/Session2/S2_Thailand.pdf"],
   summary="National single-use plastics roadmap: 2022 phase-out targets for foam food containers, straws, thin bags and cups, and a 2027 goal of 100% recycling of targeted plastics. Policy, not law.",
   rel="High – food-service containers, straws, cups named",fees="None",eco="N/A")),
]

def research_row(k,d):
    return [REGION[k],NAMES[k],"",None,None,None,d['name'],d['type'],d['status'],d['dates'],d['params'],d['cov'],d['obl'],
            d['req'],d['names'],d['role'],d['outlook'],d['opp']]+(d['src']+[""]*5)[:5]+[d['summary'],d['rel'],DR.format(TODAY),
            d['fees'],d['eco'],ref_summary(k)]

def fmt(ws):
    f=Font(name="Arial",size=9); hb=Font(name="Arial",size=9,bold=True)
    fill=PatternFill("solid",fgColor="D9E1F2"); fill2=PatternFill("solid",fgColor="FFF2CC")
    for row in ws.iter_rows():
        for cell in row:
            cell.font=f; cell.alignment=Alignment(wrap_text=True,vertical="top")
    for rr in (1,2):
        for cell in ws[rr]: cell.font=hb; cell.fill=fill
        for col in range(24,30): ws.cell(rr,col).fill=fill2
    widths=[10,14,12,9,9,9,40,22,18,20,55,45,40,24,30,40,30,35,30,30,30,20,20,45,20,24,50,45,60]
    for i,w in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=w
    ws.freeze_panes="H3"; ws.auto_filter.ref=f"A2:{get_column_letter(len(HEAD2))}{ws.max_row}"

async def main():
    ap=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dsn",default=None,help="Target DSN (defaults to app DATABASE_URL).")
    ap.add_argument("--out-dir",default=".",help="Where to write the .xlsx and .csv (default: cwd).")
    args=ap.parse_args()
    dsn=(args.dsn or settings.database_url).replace("postgresql+asyncpg://","postgresql://")
    out=Path(args.out_dir); out.mkdir(parents=True,exist_ok=True)
    c=await asyncpg.connect(dsn,ssl=False)
    rows=await c.fetch("""select id,region,state,bill_number,title,status,status_date,effective_date,instrument_type,instrument_types,
      material_categories,ai_summary,compliance_details,source_url,source_url_final,source_url_status,celex_id,is_amending
      from bills where ce_relevant and region = any($1::text[]) order by region, coalesce(status_date,'1900-01-01') desc""",ORDER)
    main_rows=[];other_rows=[];stats=collections.Counter()
    for r in rows:
        cd=r['compliance_details'] or {}
        if isinstance(cd,str): cd=json.loads(cd)
        if not isinstance(cd,dict): cd={}
        itypes=json.loads(r['instrument_types']) if r['instrument_types'] else ([r['instrument_type']] if r['instrument_type'] else [])
        mats=json.loads(r['material_categories']) if r['material_categories'] else []
        cov=cd.get('covered_products') or []
        cov_s="; ".join(map(str,cov)) if isinstance(cov,list) else str(cov)
        blob=" ".join([r['title'] or "",r['ai_summary'] or "",cov_s,json.dumps(cd.get('bans_restrictions') or {},ensure_ascii=False)])
        fs=bool(FS_KW.search(blob))
        pkg=bool(PKG_KW.search(blob)) or bool({'deposit_return','organics_diversion'}&set(itypes))
        types=[ITYPE.get(t,t) for t in itypes]
        if re.search(r"packag|emballage|embalag|envase|verpack|容器包装|kemasan",blob,re.I) and 'EPR' not in types: types.append('Packaging law')
        if sup_flag(cd): types.append('Single-use plastics policy')
        s,dates=status_of(r,cd)
        is_epr='epr' in itypes
        if is_epr:
            req,names,role=pro_fields(cd); params=epr_params(cd)
        else:
            req=names=role=""; params="N/A – not an EPR instrument"
        outlook=""
        rf=REF.get(r['region'])
        if is_epr and pkg and rf:
            tag=" [country ref – packaging stream]"
            if not names: names=rf[0]+tag
            if req.startswith(("Not extracted","Not specified")): req=rf[1]+tag
            if not role: role=f"{rf[1]}. Billing: {rf[2]}"+tag
            if rf[6] not in ("","—"): outlook=rf[6]+tag
            stats['pro_ref']+=1
        if not cov_s: cov_s="Material categories: "+", ".join(m.replace('_',' ') for m in mats)
        obl=clip(cd.get('producer_definition') or "",700)
        if not obl and cd.get('producer_obligations'): obl="Producers (definition not extracted)"
        rel="High – food-service / single-use / take-away items named" if fs else ("Medium – packaging or food-waste in scope" if pkg else "Low – not packaging/food-service")
        opp=""
        if fs and 'epr' in itypes and s.startswith(('In force','Adopted')): opp="[auto-flag] Food-service packaging under EPR – check PRO membership/reporting (franchisee vs. brand-owner obligation)"
        elif fs and s.startswith('Proposed'): opp="[auto-flag] Proposed rule naming food-service items – possible comment/engagement window"
        elif fs: opp="[auto-flag] Food-service / single-use items in scope – review operational compliance"
        srcs=[u for u in [r['source_url'], r['source_url_final'] if r['source_url_final']!=r['source_url'] else None,
              f"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:{r['celex_id']}" if r['celex_id'] and 'eur-lex' not in (r['source_url'] or '') else None] if u]
        name=r['title'] or r['bill_number'] or ''
        junk=re.match(r"((?:Directive|Regulation) \(EU\) \d+/\d+) (sets|lays|requires|furthermore|establishes|introduces|provides|obliges|aims|defines|also|mandates|prohibits|amends)",name)
        cm=re.match(r"3(\d{4})([DRL])(\d{4})",r['celex_id'] or "")
        if junk and cm:
            kind={'D':'Decision','R':'Regulation','L':'Directive'}[cm.group(2)]
            name=f"Commission {kind} (EU) {cm.group(1)}/{int(cm.group(3))} implementing {junk.group(1)} – re: {name[len(junk.group(1))+1:]}"
        if r['bill_number'] and r['bill_number'] not in name and r['region']!='JP': name+=f" [{r['bill_number']}]"
        note=f"SignalScout bill {r['id']}"+(f"; source link status: {r['source_url_status']}" if r['source_url_status'] and r['source_url_status'] not in ('ok','alive') else "")
        row=[REGION[r['region']],NAMES[r['region']],"",None,None,None,clip(name,400),"; ".join(dict.fromkeys(types)),s,dates,params,clip(cov_s,900),obl,req,clip(names,500),role,outlook,opp]+(srcs+[""]*5)[:5]+[clip(r['ai_summary'],600),rel,note,
             fee_text(cd),ecomod_text(cd,is_epr),ref_summary(r['region']) if pkg else ""]
        (main_rows if (fs or pkg) else other_rows).append((r['region'],row)); stats[(r['region'],fs or pkg)]+=1
    await c.close()
    main_rows+=[(k,research_row(k,d)) for k,d in RESEARCH]
    key=lambda t:ORDER.index(t[0])
    main_rows.sort(key=key); other_rows.sort(key=key)
    wb=Workbook()
    for ws,data,title in ((wb.active,main_rows,"Policies - packaging & FS"),(wb.create_sheet(),other_rows,"Other CE laws (non-pkg)")):
        ws.title=title; ws.append(HEAD1); ws.append(HEAD2)
        for _,row in data: ws.append(row)
        fmt(ws)
    ws=wb.create_sheet("Coverage & gaps")
    ws.append(["Country","Region","Rows - packaging/food-service tab","Rows - other CE laws tab","Note"])
    for k in ORDER:
        man=sum(1 for rk,_ in RESEARCH if rk==k)
        a=stats[(k,True)]+man; b=stats[(k,False)]
        note="EU member state with NO national laws in corpus (EU-wide acts still apply)" if k in EU_MS and a+b==0 else (f"{man} desk-research row(s) for policies not in corpus - verify" if man else "")
        ws.append([NAMES[k],REGION[k],a,b,note])
    ws.append([])
    ws.append([f"Legend: Yum store-count columns (D-F) are blank - SignalScout has no store data. '[auto-flag]' engagement notes are keyword-generated, not reviewed. Columns X-AC were added by SignalScout. AA-AB are extracted from each act's text; AC and any value tagged '[country ref]' in N-Q come from the 'PRO & fee reference' tab (packaging stream, country level) - laws rarely name PROs or set tariffs, which PROs/authorities publish separately. Check each reference row's Confidence column. Source: SignalScout corpus, pulled {TODAY}."])
    for row in ws.iter_rows():
        for cell in row: cell.font=Font(name="Arial",size=9,bold=cell.row==1)
    for i,w in enumerate([26,10,14,14,60],1): ws.column_dimensions[get_column_letter(i)].width=w
    ws=wb.create_sheet("PRO & fee reference")
    ws.append(["Country","Region"]+REF_COLS)
    for k in ORDER:
        if k in REF: ws.append([NAMES[k],REGION[k]]+REF[k])
    ws.append([])
    ws.append(["Packaging stream only. Textile, WEEE, battery etc. PROs differ per stream. Tariffs change annually - re-pull before invoicing or budgeting."])
    for row in ws.iter_rows():
        for cell in row:
            cell.font=Font(name="Arial",size=9,bold=cell.row==1); cell.alignment=Alignment(wrap_text=True,vertical="top")
    for c in ws[1]: c.fill=PatternFill("solid",fgColor="D9E1F2")
    for i,w in enumerate([16,8,40,30,40,50,50,55,45,40,28],1): ws.column_dimensions[get_column_letter(i)].width=w
    ws.freeze_panes="C2"
    wb.save(out/f"Task1_Regional_Policy_Landscape_FILLED_{TODAY}.xlsx")
    with open(out/f"Task1_Regional_Policy_Landscape_Policies_FILLED_{TODAY}.csv","w",newline="",encoding="utf-8-sig") as fh:
        w=csv.writer(fh); w.writerow(HEAD1); w.writerow(HEAD2)
        for _,row in main_rows: w.writerow(["" if v is None else v for v in row])
    print("main",len(main_rows),"other",len(other_rows))
    for k in ORDER: print(k,stats[(k,True)],stats[(k,False)])
    print("high FS",sum(1 for _,r in main_rows if r[24].startswith('High')))
    print("EPR",sum(1 for _,r in main_rows if 'EPR' in r[7]),"pro_ref fallback",stats['pro_ref'])

asyncio.run(main())

