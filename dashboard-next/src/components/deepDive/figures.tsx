// The cups deep dive's two figures, redrawn from the research doc in the site's tokens so they follow
// light and dark. Both are wide SVGs: on a phone they scroll sideways rather than shrink the text.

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

// ── Carryout bags ──────────────────────────────────────────────────────────────────────────────────

const BAG_COLS = [
  { x: 88, label: 'United States' },
  { x: 252, label: 'Europe and UK' },
  { x: 416, label: 'Asia-Pacific' },
  { x: 580, label: 'Rest of world' },
];
const BL = (top: number, i: number) => top + 22 + 15 * i;
type BLine = { t: string; bold?: boolean };

/** Year rows: top y, label, then per column (US, Europe, Asia-Pacific, rest) the lines. */
const BAG_YEARS: { y: number; year: string; cols: BLine[][] }[] = [
  {
    y: 92, year: '2026', cols: [
      [{ t: 'Jan 1: California ends' }, { t: 'film bags at checkout' }, { t: 'Jan 1: Washington film' }, { t: 'charge rises to 12¢' }],
      [{ t: 'Aug 12: EU PPWR applies' }, { t: 'Aug 12: Germany narrows' }, { t: 'its thin-bag exemption' }],
      [{ t: 'Jan 1: Vietnam stops' }, { t: 'making thin bags' }, { t: 'Mar 1: Perak bans bags' }],
      [{ t: 'Jan 1: UAE bans bags of' }, { t: 'any material, paper too' }, { t: "Jan 30: Canada's ban" }, { t: 'upheld on appeal' }],
    ],
  },
  {
    y: 172, year: '2027', cols: [
      [{ t: 'Jan 1: Oregon ends all', bold: true }, { t: 'film checkout bags,', bold: true }, { t: 'restaurants included', bold: true }],
      [{ t: 'Jan 1: Italy plastic tax' }, { t: 'Feb 12: takeaway must' }, { t: 'accept own containers' }],
      [],
      [{ t: 'Jan 1: South Africa bags' }, { t: 'need 100% recycled' }],
    ],
  },
  {
    y: 252, year: '2028', cols: [
      [{ t: 'Jan 1: Washington film' }, { t: 'bags must be 4 mil' }, { t: 'Jan 1: California paper' }, { t: 'needs 50% recycled' }],
      [{ t: 'Feb 12: takeaway must' }, { t: 'offer a reusable option' }, { t: 'Aug 12: sorting labels' }],
      [{ t: 'NSW: all plastic bags' }, { t: 'with handles (planned)' }, { t: 'Dec 31: Korea ends' }, { t: 'compostable allowance' }],
      [],
    ],
  },
  {
    y: 332, year: '2030', cols: [
      [],
      [{ t: 'Jan 1: very thin bags' }, { t: 'banned, except hygiene' }, { t: 'Jan 1: dine-in plastic' }, { t: 'bags banned' }, { t: 'Jan 1: 35% recycled' }, { t: 'content in plastic' }],
      [{ t: 'Jan 1: Indonesia bans' }, { t: 'single-use plastic bags' }, { t: 'End 2030: Vietnam ends' }, { t: 'non-biodegradable bags' }],
      [{ t: 'Jul: Colombia bans bags' }, { t: 'for takeout liquids' }],
    ],
  },
  { y: 442, year: '2032', cols: [[], [{ t: 'Feb 12: EU reviews' }, { t: 'paper bag substitution' }], [], []] },
];

export function BagTimeline() {
  return (
    <svg viewBox="0 0 760 512" role="img" aria-label="Bag rules tighten each year to 2028, then again in 2030; Oregon's film exit is next" fontSize="11.5" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Bag rules tighten each year to 2028, then again in 2030; Oregon&apos;s film exit is next</text>
      <text x="24" y="50" className="fill-ink-subtle">Dated steps that reach carryout bags, by year and region; equal bands, not to scale</text>
      <rect x="24" y="172" width="712" height="80" className="fill-atlas-teal/10" />
      {[92, 172, 252, 332, 442, 492].map(v => <line key={v} x1="24" x2="736" y1={v} y2={v} className="stroke-rule" />)}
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

/** Circular Action Alliance 2027 Oregon fee and Colorado dues schedules, US cents per pound. */
const BAG_FEES: { material: string; key: string; oregon: number; colorado: number }[] = [
  { material: 'Kraft paper', key: 'kraft', oregon: 2, colorado: 9 },
  { material: 'HDPE and LDPE film', key: 'film', oregon: 12, colorado: 62 },
  { material: 'Compostable film', key: 'compost', oregon: 56, colorado: 27 },
  { material: 'PP film', key: 'pp', oregon: 56, colorado: 69 },
  { material: 'Plastic laminates', key: 'laminate', oregon: 56, colorado: 78 },
];

export function BagFeesChart() {
  const x0 = 200, span = 470, max = 80;
  const W = (v: number) => (v / max) * span;
  const gy = (i: number) => 108 + i * 56;
  const states = [
    { name: 'Oregon', key: 'oregon' as const, op: 1 },
    { name: 'Colorado', key: 'colorado' as const, op: 0.45 },
  ];
  return (
    <svg viewBox="0 0 760 428" role="img" aria-label="Kraft paper pays 2 to 9 cents a pound in producer fees; film pays 12 to 62 cents" fontSize="13" className="w-full min-w-[640px]">
      <text x="24" y="30" fontSize="15" fontWeight="600" className="fill-ink">Kraft paper pays 2¢ to 9¢ a pound in producer fees; film pays 12¢ to 62¢</text>
      <text x="24" y="50" fontSize="11.5" className="fill-ink-subtle">2027 packaging EPR fees for bag materials, cents per pound</text>
      {states.map((s, j) => (
        <g key={s.name}>
          <rect x={x0 + j * 100} y="68" width="14" height="10" className="fill-ink-subtle" fillOpacity={s.op} />
          <text x={x0 + 20 + j * 100} y="77" fontSize="11.5" className="fill-ink-subtle">{s.name}</text>
        </g>
      ))}
      <line x1={x0} x2={x0} y1="100" y2="388" className="stroke-ink-subtle" />
      {BAG_FEES.map((m, i) => (
        <g key={m.key}>
          <text x="24" y={gy(i) + 22} fontWeight={m.key === 'kraft' ? 600 : 400} className="fill-ink">{m.material}</text>
          {states.map((s, j) => {
            const cents = m[s.key];
            const y = gy(i) + j * 20;
            return (
              <g key={s.name}>
                <rect x={x0} y={y} width={W(cents)} height="16" className={m.key === 'kraft' ? 'fill-atlas-teal' : 'fill-ink-subtle'} fillOpacity={s.op}>
                  <title>{`${m.material}, ${s.name} 2027: ${cents}¢ per lb`}</title>
                </rect>
                <text x={x0 + W(cents) + 6} y={y + 12} fontSize="11.5" className="fill-ink">{`${cents}¢`}</text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="24" y="412" fontSize="11.5" className="fill-ink-subtle">Oregon&apos;s film rate is after a 17¢ reserve drawdown; its base rate is 29¢. Colorado&apos;s compostable line is ASTM D6400 film.</text>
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
