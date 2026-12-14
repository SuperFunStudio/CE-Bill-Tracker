// The cups deep dive's two figures, redrawn from the research doc in the site's tokens so they follow
// light and dark. Both are wide SVGs: on a phone they scroll sideways rather than shrink the text.
import type { Block } from '@/content/deepDives/types';

const L = (top: number, i: number) => top + 20 + 16 * i;

type Line = { t: string; quiet?: boolean };

const COLS = [
  { x: 100, label: 'EU-wide' },
  { x: 260, label: 'European countries' },
  { x: 420, label: 'United States' },
  { x: 580, label: 'India' },
];

/** Year rows: top y, label, then per column the lines (EU, Europe, US, India). */
const YEARS: { y: number; year: string; cols: Line[][] }[] = [
  { y: 88, year: '2025', cols: [[], [], [{ t: 'CA, OR, RI foam bans' }, { t: '(Jan 1)', quiet: true }, { t: 'VA chains, DE (Jul 1)' }], []] },
  {
    y: 152, year: '2026', cols: [
      [{ t: 'PFAS limits in food' }, { t: 'packaging (Aug 12)' }],
      [{ t: 'Freiburg tax (Jan 1)' }, { t: 'Italy compostable (Aug 8)' }, { t: 'Potsdam tax (Oct 1)' }],
      [{ t: 'VA foam ban, all' }, { t: 'vendors (Jul 1)' }],
      [{ t: '30% recycled content' }, { t: 'rigid, due Mar 31', quiet: true }],
    ],
  },
  {
    y: 216, year: '2027', cols: [
      [{ t: "Accept customers'" }, { t: 'own cups (Feb 12)' }],
      [{ t: 'Freiburg: cups only' }, { t: 'Bulgaria BGN 0.25' }, { t: 'Italy plastic tax' }, { t: 'France: business pkg' }, { t: '(Jan 1; Italy maybe Jul)', quiet: true }],
      [{ t: 'CA producer plan' }, { t: 'decision; invoices' }],
      [{ t: '40% recycled content' }, { t: '70% min. recycling' }],
    ],
  },
  {
    y: 312, year: '2028', cols: [
      [{ t: 'Offer a reuse option' }, { t: '(Feb 12); grades set' }],
      [],
      [{ t: 'CA: 30% recycling;' }, { t: 'EPS 30% (Jan 1)' }],
      [{ t: '50% recycled content' }, { t: '80% min. recycling' }],
    ],
  },
  {
    y: 360, year: '2029', cols: [
      [{ t: 'XPS cups and lids' }, { t: 'banned (Feb 12)' }],
      [],
      [{ t: 'MN PRO funds 50% of' }, { t: 'recycling (Feb 1)' }],
      [{ t: '60% recycled content' }, { t: 'Food backlog cleared' }],
    ],
  },
  {
    y: 408, year: '2030', cols: [
      [{ t: 'Dine-in plastic ban' }, { t: 'Grade C minimum' }, { t: 'Food PET 30% recycled' }, { t: 'Other food plastic 10%' }],
      [{ t: 'Italy fines start' }, { t: '(Jan 1)', quiet: true }],
      [{ t: 'CA: 20% source cut,' }, { t: '40% recycling, EPS 50%' }],
      [],
    ],
  },
  { y: 488, year: '2032', cols: [[], [], [{ t: 'CA: all recyclable or' }, { t: 'compostable; 65%' }], []] },
  { y: 536, year: '2038+', cols: [[{ t: 'Grade B minimum (2038)' }, { t: 'Food PET 50% recycled' }, { t: 'Other 25% (2040)' }], [], [], []] },
];

const RULES = [88, 152, 216, 312, 360, 408, 488, 536, 600];

export function CupTimeline() {
  return (
    <svg viewBox="0 0 760 624" role="img" aria-label="Cup rules tighten every year to 2032, and 2027 is the busiest year" fontSize="11.5" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Cup rules tighten every year to 2032, and 2027 is the busiest year</text>
      <text x="24" y="50" className="fill-ink-subtle">Dated steps that reach cups, by year and region; equal bands, not to scale</text>
      <rect x="24" y="216" width="704" height="96" className="fill-atlas-teal/10" />
      {RULES.map(v => <line key={v} x1="24" x2="728" y1={v} y2={v} className="stroke-rule" />)}
      {COLS.map(c => (
        <text key={c.label} x={c.x} y="76" fontSize="13" fontWeight="600" className="fill-ink">{c.label}</text>
      ))}
      {YEARS.map(row => (
        <g key={row.year}>
          <text x="24" y={L(row.y, 0)} fontSize="13" fontWeight="600" className="fill-ink">{row.year}</text>
          {row.cols.map((lines, ci) =>
            lines.map((l, li) => (
              <text key={`${ci}-${li}`} x={COLS[ci].x} y={L(row.y, li)} className={l.quiet ? 'fill-ink-subtle' : 'fill-ink'}>{l.t}</text>
            )),
          )}
        </g>
      ))}
    </svg>
  );
}

/** Circular Action Alliance 2026 rates, US cents per pound; null = no rate in the schedule. */
const FEES: { material: string; key: string; oregon: number | null; colorado: number | null }[] = [
  { material: 'Foamed PS (EPS)', key: 'eps', oregon: 138, colorado: 172 },
  { material: 'PP', key: 'pp', oregon: 62, colorado: 20 },
  { material: 'PET', key: 'pet', oregon: 57, colorado: 17 },
  { material: 'PE-coated paper', key: 'pe-paper', oregon: 48, colorado: 20 },
  { material: 'PLA-coated paper', key: 'pla-paper', oregon: null, colorado: 26 },
];

export function CupFeesChart() {
  const max = 180, x0 = 232, span = 440;
  const W = (v: number) => (v / max) * span;
  const gy = (i: number) => 112 + i * 60;
  const states = [
    { name: 'Oregon', key: 'oregon' as const, op: 1 },
    { name: 'Colorado', key: 'colorado' as const, op: 0.5 },
  ];
  return (
    <svg viewBox="0 0 760 448" role="img" aria-label="Foam pays 2 to 10 times more per pound than other cup materials" fontSize="13" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Foam pays 2 to 10 times more per pound than other cup materials</text>
      <text x="24" y="50" fontSize="11.5" className="fill-ink-subtle">Producer fee per pound by cup material, US cents, Circular Action Alliance 2026 rates</text>
      {states.map((s, j) => (
        <g key={s.name}>
          <rect x={24 + j * 110} y="68" width="12" height="12" rx="2" className="fill-ink-subtle" fillOpacity={s.op} />
          <text x={42 + j * 110} y="78" fontSize="11.5" className="fill-ink-subtle">{s.name}</text>
        </g>
      ))}
      <line x1={x0} x2={x0} y1="100" y2={gy(4) + 48} className="stroke-ink-subtle" />
      {FEES.map((m, i) => (
        <g key={m.key}>
          <text x="24" y={gy(i) + 23} fontWeight={m.key === 'eps' ? 600 : 400} className="fill-ink">{m.material}</text>
          {states.map((s, j) => {
            const cents = m[s.key];
            const y = gy(i) + j * 20;
            if (cents == null) {
              return <text key={s.name} x={x0 + 6} y={y + 13} fontSize="11.5" className="fill-ink-subtle">{`${s.name}: no rate`}</text>;
            }
            return (
              <g key={s.name}>
                <rect x={x0} y={y} width={W(cents)} height="16" className={m.key === 'eps' ? 'fill-atlas-pink' : 'fill-ink-subtle'} fillOpacity={s.op}>
                  <title>{`${m.material}, ${s.name}: ${cents}¢ per lb`}</title>
                </rect>
                <text x={x0 + W(cents) + 6} y={y + 13} fontSize="11.5" className="fill-ink">{`${cents}¢`}</text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="24" y="412" fontSize="11.5" className="fill-ink-subtle">Colorado&apos;s PET bar is the clear rate; pigmented PET is 50¢.</text>
      <text x="24" y="430" fontSize="11.5" className="fill-ink-subtle">No schedule has a PLA-coated cup rate; Colorado&apos;s bar is its rate for compostable coated paper.</text>
    </svg>
  );
}

// ── Carryout bags (global rerun, Dec 10, 2026) ────────────────────────────────────────────────────────

const BAG_COLS = [
  { x: 88, label: 'North America' },
  { x: 252, label: 'Europe and UK' },
  { x: 416, label: 'Asia-Pacific' },
  { x: 580, label: 'Rest of world' },
];
const BL = (top: number, i: number) => top + 22 + 15 * i;
type BLine = { t: string; bold?: boolean };

/** Year rows: top y, label, then per column (North America, Europe, Asia-Pacific, rest) the lines. */
const BAG_YEARS: { y: number; year: string; cols: BLine[][] }[] = [
  {
    y: 92, year: '2026', cols: [
      [{ t: 'Jan 1: California ends' }, { t: 'film bags at checkout' }, { t: 'Jan 1: Washington film' }, { t: 'charge rises to 12¢' }],
      [{ t: 'Aug 12: EU PPWR applies' }, { t: 'Aug 12: Germany narrows' }, { t: 'its thin-bag exemption' }, { t: 'Dec 5: Türkiye plastics' }, { t: 'regulation in force' }],
      [{ t: 'Jan 1: Vietnam stops' }, { t: 'making thin bags' }, { t: 'Apr 1: Nepal 40 µm ban' }, { t: 'Sep 1: Perak enforces' }, { t: 'its bag ban' }],
      [{ t: 'Jan 1: UAE bans bags of', bold: true }, { t: 'any material, paper too', bold: true }, { t: "Jan 31: Ethiopia's bag" }, { t: 'ban takes full effect' }, { t: 'Aug 20: Bahrain 57 µm' }, { t: 'Dec 16: Dominican Rep.' }, { t: 'ends free bags' }],
    ],
  },
  {
    y: 232, year: '2027', cols: [
      [{ t: 'Jan 1: Oregon ends all', bold: true }, { t: 'film checkout bags,', bold: true }, { t: 'restaurants included', bold: true }],
      [{ t: 'Jan 1: Italy plastic tax' }, { t: 'Feb 12: takeaway must' }, { t: 'accept own containers' }],
      [],
      [{ t: 'Jan 1: South Africa bags' }, { t: 'need 100% recycled' }, { t: "Jul 1: Oman's ban", bold: true }, { t: 'reaches restaurants', bold: true }],
    ],
  },
  {
    y: 324, year: '2028', cols: [
      [{ t: 'Jan 1: Washington film' }, { t: 'bags must be 4 mil' }, { t: 'Jan 1: California paper' }, { t: 'needs 50% recycled' }],
      [{ t: 'Feb 12: takeaway must' }, { t: 'offer a reusable option' }, { t: 'Jul 1: Türkiye oxo ban' }, { t: 'Aug 12: sorting labels' }],
      [{ t: 'NSW: all plastic bags' }, { t: 'with handles (planned)' }, { t: 'Dec 31: Korea ends' }, { t: 'compostable allowance' }],
      [],
    ],
  },
  {
    y: 416, year: '2030', cols: [
      [],
      [{ t: 'Jan 1: very thin bags' }, { t: 'banned, except hygiene' }, { t: 'Jan 1: dine-in plastic' }, { t: 'bags banned' }, { t: 'Jan 1: 35% recycled' }, { t: 'content in plastic' }],
      [{ t: 'Jan 1: Indonesia bans' }, { t: 'bags in food service' }, { t: 'End 2030: Vietnam ends' }, { t: 'non-biodegradable bags' }],
      [{ t: 'Jul: Colombia bans bags' }, { t: 'for takeout liquids' }],
    ],
  },
];

export function BagTimeline() {
  return (
    <svg viewBox="0 0 760 556" role="img" aria-label="Bag rules tighten every year to 2028, then again in 2030" fontSize="11.5" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Bag rules tighten every year to 2028, then again in 2030</text>
      <text x="24" y="50" className="fill-ink-subtle">Dated steps that reach carryout bags, by year and region; equal bands, not to scale; 2027 shaded as next</text>
      <rect x="24" y="232" width="712" height="92" className="fill-atlas-teal/10" />
      {[92, 232, 324, 416, 536].map(v => <line key={v} x1="24" x2="736" y1={v} y2={v} className="stroke-rule" />)}
      {BAG_COLS.map(c => <text key={c.label} x={c.x} y="80" fontSize="13" fontWeight="600" className="fill-ink">{c.label}</text>)}
      {BAG_YEARS.map(row => (
        <g key={row.year}>
          <text x="24" y={BL(row.y, 0)} fontSize="13" fontWeight="600" className="fill-ink">{row.year}</text>
          {row.cols.map((lines, ci) =>
            lines.map((l, li) => (
              <text key={`${ci}-${li}`} x={BAG_COLS[ci].x} y={BL(row.y, li)} fontWeight={l.bold ? 600 : 400} className="fill-ink">{l.t}</text>
            )),
          )}
        </g>
      ))}
    </svg>
  );
}

/** Verdicts from the Dec 10, 2026 coverage sweep, by region (the regions the page's tables use). */
const BAG_COVERAGE: { continent: string; applies: number; partial: number; noRule: number; unknown: number }[] = [
  { continent: 'US states', applies: 10, partial: 9, noRule: 33, unknown: 0 },
  { continent: 'Canada and Mexico', applies: 6, partial: 6, noRule: 0, unknown: 0 },
  { continent: 'European Union', applies: 26, partial: 2, noRule: 0, unknown: 0 },
  { continent: 'UK, Türkiye and wider Europe', applies: 13, partial: 6, noRule: 0, unknown: 0 },
  { continent: 'Middle East', applies: 7, partial: 0, noRule: 1, unknown: 1 },
  { continent: 'Africa', applies: 14, partial: 9, noRule: 0, unknown: 0 },
  { continent: 'Asia', applies: 8, partial: 11, noRule: 2, unknown: 0 },
  { continent: 'Latin America and the Caribbean', applies: 12, partial: 3, noRule: 6, unknown: 1 },
  { continent: 'Oceania', applies: 12, partial: 1, noRule: 1, unknown: 0 },
];

export function BagCoverageChart() {
  const x0 = 232, span = 420, max = 56;
  const W = (v: number) => (v / max) * span;
  const gy = (i: number) => 112 + i * 40;
  const total = BAG_COVERAGE.reduce((s, r) => s + r.applies + r.partial + r.noRule + r.unknown, 0);
  const ruled = BAG_COVERAGE.reduce((s, r) => s + r.applies + r.partial, 0);
  const legend = [
    { label: 'Applies', cls: 'fill-atlas-teal', op: 1 },
    { label: 'Partly applies', cls: 'fill-atlas-teal', op: 0.4 },
    { label: 'No rule', cls: 'fill-ink-subtle', op: 0.6 },
    { label: "Couldn't confirm", cls: 'fill-ink-subtle', op: 0.25 },
  ];
  return (
    <svg viewBox="0 0 760 512" role="img" aria-label="A bag rule applies in most places checked; the gaps are US states" fontSize="12" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">A bag rule applies in most places checked; the gaps are US states</text>
      <text x="24" y="50" fontSize="11.5" className="fill-ink-subtle">{`Verdicts for ${total} jurisdictions, by region: a rule applies fully or partly in ${ruled}`}</text>
      {legend.map((l, j) => (
        <g key={l.label}>
          <rect x={x0 + [0, 90, 220, 310][j]} y="68" width="12" height="12" className={l.cls} fillOpacity={l.op} />
          <text x={x0 + [0, 90, 220, 310][j] + 18} y="78" fontSize="11.5" className="fill-ink-subtle">{l.label}</text>
        </g>
      ))}
      {BAG_COVERAGE.map((r, i) => {
        const y = gy(i);
        const segs = [
          { v: r.applies, cls: 'fill-atlas-teal', op: 1, what: 'applies' },
          { v: r.partial, cls: 'fill-atlas-teal', op: 0.4, what: 'partly applies' },
          { v: r.noRule, cls: 'fill-ink-subtle', op: 0.6, what: 'no rule' },
          { v: r.unknown, cls: 'fill-ink-subtle', op: 0.25, what: "couldn't confirm" },
        ];
        let x = x0;
        const n = r.applies + r.partial + r.noRule + r.unknown;
        return (
          <g key={r.continent}>
            <text x="24" y={y + 14} className="fill-ink">{r.continent}</text>
            {segs.map(s => {
              const rect = (
                <rect key={s.what} x={x} y={y} width={W(s.v)} height="20" className={s.cls} fillOpacity={s.op}>
                  <title>{`${r.continent}: ${s.what} in ${s.v}`}</title>
                </rect>
              );
              x += W(s.v);
              return rect;
            })}
            <text x={x + 8} y={y + 14} fontSize="11.5" className="fill-ink-subtle">{`${r.applies + r.partial} of ${n}`}</text>
          </g>
        );
      })}
      <line x1={x0} x2={x0} y1="104" y2="472" className="stroke-ink-subtle" />
      <text x="24" y="496" fontSize="11.5" className="fill-ink-subtle">The 33 US states with no rule include 21 that bar cities from regulating bags.</text>
    </svg>
  );
}

/** Thickness below which a plastic carry bag is banned (charged, for England), by market. */
const BAG_THICKNESS: { um: number; markets: string }[] = [
  { um: 20, markets: 'Israel, Sri Lanka' },
  { um: 24, markets: 'South Africa' },
  { um: 25, markets: 'China, Bulgaria' },
  { um: 30, markets: 'Denmark, Uganda, Mozambique, Zimbabwe, Cambodia' },
  { um: 35, markets: 'NSW, Victoria, Tasmania, NT, Mongolia, Vanuatu' },
  { um: 40, markets: 'Tunisia, Qatar, Nepal, Lagos' },
  { um: 50, markets: 'EU lightweight bags, Oman, Peru, Fiji, Ukraine, Vietnam' },
  { um: 57, markets: 'Dubai, Bahrain' },
  { um: 60, markets: 'Cameroon, Malawi, Jamaica' },
  { um: 70, markets: 'New Zealand, Albania; England charges up to here' },
  { um: 75, markets: 'Punjab (Pakistan)' },
  { um: 102, markets: 'Connecticut, Maine, Rhode Island; Washington from 2028' },
  { um: 120, markets: 'India' },
];

export function BagThicknessChart() {
  const x0 = 92, span = 300, max = 120;
  const W = (v: number) => (v / max) * span;
  const gy = (i: number) => 84 + i * 28;
  return (
    <svg viewBox="0 0 760 492" role="img" aria-label="Where film is allowed, the thickness line runs from 20 to 120 microns; 50 is the most common" fontSize="12" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Where film is allowed, the line runs from 20 µm to 120 µm; 50 µm is most common</text>
      <text x="24" y="50" fontSize="11.5" className="fill-ink-subtle">Thickness below which a plastic carry bag is banned (or charged, England), by market</text>
      {BAG_THICKNESS.map((r, i) => {
        const y = gy(i), hi = r.um === 50;
        return (
          <g key={r.um}>
            <text x={x0 - 12} y={y + 13} textAnchor="end" fontWeight={hi ? 600 : 400} className="fill-ink">{`${r.um} µm`}</text>
            <rect x={x0} y={y} width={W(r.um)} height="18" className={hi ? 'fill-atlas-teal' : 'fill-ink-subtle'} fillOpacity={hi ? 1 : 0.5}>
              <title>{`${r.um} µm: ${r.markets}`}</title>
            </rect>
            <text x={x0 + W(r.um) + 8} y={y + 13} fontSize="11.5" className={hi ? 'fill-ink' : 'fill-ink-subtle'}>{r.markets}</text>
          </g>
        );
      })}
      <line x1={x0} x2={x0} y1="78" y2="452" className="stroke-ink-subtle" />
      <text x="24" y="476" fontSize="11.5" className="fill-ink-subtle">About 40 other countries, states and cities ban plastic carry bags at any thickness. 4 mil = 102 µm.</text>
    </svg>
  );
}

/** Transit packaging: dated obligations by jurisdiction (rows) and period (columns), from the transit deep dive. */
const TRANSIT_COLS = [{ x: 132, label: '2027' }, { x: 282, label: '2028–2029' }, { x: 432, label: '2030' }, { x: 582, label: '2035–2040' }];
const TRANSIT_ROWS: { name: string; y: number; h: number; cells: (string[] | null)[] }[] = [
  { name: 'EU (PPWR)', y: 88, h: 64, cells: [['Reuse count method', 'due Jun 30'], ['Design-for-recycling', 'acts due Jan 1, 2028', 'Loose-fill ban 2029'], ['40% reusable; 100%', 'in-company, domestic', '35% recycled plastic'], ['Grade A–B by 2038', '65% recycled, 2040', '70% reuse aim, 2040']] },
  { name: 'France', y: 158, h: 48, cells: [['EPRO fees start', 'Jan 1'], ['Recycling 2028:', 'wood 25%, steel 70%'], ['40%/100% reuse;', 'wood 30%, steel 80%'], null] },
  { name: 'Germany', y: 212, h: 48, cells: [['Take-back record', 'due May 15'], ['ZSVR authorization', 'needed Jan 1, 2028'], null, null] },
  { name: 'Spain', y: 266, h: 48, cells: [null, null, ['20% reusable;', 'film 30% recycled'], ['30% reusable, 2035']] },
  { name: 'Italy', y: 320, h: 48, cells: [['€0.45/kg plastic tax', 'Jan 1 or Jul 1'], null, null, null] },
  { name: 'UK', y: 374, h: 48, cells: [['PPT £236.56/t, Apr 1', 'post-consumer only'], null, null, null] },
  { name: 'Poland', y: 428, h: 48, cells: [null, ['EPR replaces fee', 'Jan 1, 2028 (draft)'], null, null] },
  { name: 'India', y: 482, h: 48, cells: [['Film recycled 20%', 'from Apr 1'], ['Rigid recycled 60%', 'from Apr 1, 2028'], null, null] },
  { name: 'Brazil', y: 536, h: 48, cells: [null, null, ['30% recycled plastic'], ['35% recycled, 2035', '40% recycled, 2040']] },
];

export function TransitTimeline() {
  return (
    <svg viewBox="0 0 760 628" role="img" aria-label="Most transit-packaging obligations land on Jan 1, 2030" fontSize="11.5" className="w-full min-w-[640px]">
      <text x="24" y="28" fontSize="15" fontWeight="600" className="fill-ink">Most transit-packaging obligations land on Jan 1, 2030</text>
      <text x="24" y="48" className="fill-ink-subtle">Dated obligations for pallets, drums and stretch film, by jurisdiction; columns not to scale</text>
      <rect x="426" y="60" width="156" height="530" rx="8" className="fill-atlas-teal/10" />
      {TRANSIT_COLS.map(c => (
        <text key={c.label} x={c.x + 72} y="78" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-ink">{c.label}</text>
      ))}
      {TRANSIT_ROWS.map(r => (
        <g key={r.name}>
          <text x="24" y={r.y + 20} fontSize="13" fontWeight="600" className="fill-ink">{r.name}</text>
          {r.cells.map((lines, ci) => lines && (
            <g key={ci}>
              <rect x={TRANSIT_COLS[ci].x} y={r.y} width="144" height={r.h} rx="6" fill="none" className="stroke-rule" />
              {lines.map((t, li) => <text key={li} x={TRANSIT_COLS[ci].x + 10} y={L(r.y, li)} className="fill-ink">{t}</text>)}
            </g>
          ))}
        </g>
      ))}
      <text x="24" y="612" className="fill-ink-subtle">Italy moves to Jul 1 only if the 2027 budget law passes. Poland is draft law UC100. India runs on fiscal years.</text>
    </svg>
  );
}

// ── CSV export of each figure's data ──────────────────────────────────────────────────────────────

/** Turn a cell's wrapped display lines back into whole items: a line continues the item above when it
 *  starts lower-case or with "(", starts with a bare date ("Jan 1, 2028"), or the line above ends
 *  mid-phrase (",", ";", " of", " or"). Lines like "Jan 1: Oregon ends" start a new item. */
function itemsFromLines(lines: string[]): string[] {
  const out: string[] = [];
  for (const t of lines) {
    const prev = out[out.length - 1];
    const cont = prev !== undefined && (
      /^[a-z(]/.test(t) ||
      (/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d/.test(t) && !/^\w+ \d+:/.test(t)) ||
      /(,|;| of| or)$/.test(prev));
    if (cont) out[out.length - 1] = `${prev} ${t}`;
    else out.push(t);
  }
  return out;
}

export type CsvTable = { header: string[]; rows: (string | number)[][] };

/** The data behind a figure, as a table, for the page's CSV download. */
export function figureCsv(figure: Extract<Block, { k: 'figure' }>['figure']): CsvTable {
  switch (figure) {
    case 'timeline':
      return {
        header: ['Year', 'Region', 'Step'],
        rows: YEARS.flatMap(y => y.cols.flatMap((lines, ci) => {
          // A quiet last line under several items is the cell's shared note ("Jan 1; Italy maybe Jul"):
          // give it to each item. Anywhere else it continues the item above ("(Jan 1)").
          const last = lines[lines.length - 1];
          const main = itemsFromLines(lines.slice(0, -1).map(l => l.t));
          const items = last?.quiet && main.length > 1 ? main.map(s => `${s} ${last.t}`) : itemsFromLines(lines.map(l => l.t));
          return items.map(s => [y.year, COLS[ci].label, s]);
        })),
      };
    case 'bag-timeline':
      return {
        header: ['Year', 'Region', 'Step'],
        rows: BAG_YEARS.flatMap(y => y.cols.flatMap((lines, ci) => itemsFromLines(lines.map(l => l.t)).map(s => [y.year, BAG_COLS[ci].label, s]))),
      };
    case 'transit-timeline':
      return {
        header: ['Period', 'Jurisdiction', 'Obligation'],
        rows: TRANSIT_COLS.flatMap((c, ci) => TRANSIT_ROWS.flatMap(r => itemsFromLines(r.cells[ci] ?? []).map(s => [c.label, r.name, s]))),
      };
    case 'fees':
      return {
        header: ['Material', 'Oregon 2026 (US cents per lb)', 'Colorado 2026 (US cents per lb)'],
        rows: FEES.map(f => [f.material, f.oregon ?? '', f.colorado ?? '']),
      };
    case 'bag-coverage':
      return {
        header: ['Region', 'Rules apply', 'Partly', 'No rule found', 'Could not confirm'],
        rows: BAG_COVERAGE.map(r => [r.continent, r.applies, r.partial, r.noRule, r.unknown]),
      };
    case 'bag-thickness':
      return { header: ['Thickness (microns)', 'Markets'], rows: BAG_THICKNESS.map(r => [r.um, r.markets]) };
  }
}

