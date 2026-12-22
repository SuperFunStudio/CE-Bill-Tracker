// A product deep dive as a page: server-rendered blocks with small client islands for measurement,
// sharing, CSV downloads and the follow-up form (DeepDiveClient). Every table and chart offers its data
// as CSV; the file is built here, on the server, from the same blocks the page renders.
import Link from 'next/link';
import type { Block, DeepDive, DeepDiveLang, Para } from '@/content/deepDives/types';
import { deepDiveUi } from '@/content/deepDives/i18n';
import { DEEP_DIVE_KEY, DEEP_DIVE_OPEN_ATTR, DEEP_DIVE_STORAGE, DEEP_DIVE_UNLOCKED_ATTR } from '@/lib/deepDiveLock';
import { SAMPLE_DEEP_DIVE } from '@/content/deepDives/meta';
import { DeepDiveUnlockForm } from './DeepDiveUnlockForm';
import { DeepDiveSectionNav, type NavSection } from './DeepDiveSectionNav';
import { BagCoverageChart, BagThicknessChart, BagTimeline, CupFeesChart, CupTimeline, TransitTimeline, figureCsv, type CsvTable } from './figures';

const FIGURES = { timeline: CupTimeline, fees: CupFeesChart, 'bag-timeline': BagTimeline, 'bag-coverage': BagCoverageChart, 'bag-thickness': BagThicknessChart, 'transit-timeline': TransitTimeline } as const;
import { AskAboutDeepDive, DeepDiveTracker, DownloadAllData, DownloadCsv, ShareDeepDive } from './DeepDiveClient';

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Non-English headings fold accents first ("Método" -> "metodo", not "m-todo"). English keeps the old rule so
// existing anchors ("uk-t-rkiye-...") don't move.
const slugFor = (lang?: DeepDiveLang) => (s: string) => lang && lang !== 'en' ? slugify(s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) : slugify(s);

function Inline({ runs }: { runs: Para }) {
  return (
    <>
      {runs.map((r, i) => {
        const text = r.b ? <strong className="font-semibold text-ink">{r.t}</strong> : r.t;
        return r.href ? (
          <a key={i} href={r.href} target="_blank" rel="noopener noreferrer" className="text-action underline underline-offset-2">
            {text}
          </a>
        ) : (
          <span key={i}>{text}</span>
        );
      })}
    </>
  );
}

const plain = (paras: Para[]) => paras.map(p => p.map(r => r.t).join('')).join(' ').replace(/\s+/g, ' ').trim();

function toCsv({ header, rows }: CsvTable) {
  const q = (v: string | number) => { const t = String(v); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  return [header, ...rows].map(r => r.map(q).join(',')).join('\r\n') + '\r\n';
}

/** A table block as CSV: cell text, plus a last column with the row's source links, if any. */
function tableCsv(block: Extract<Block, { k: 'table' }>, sourceLinks = 'Source links'): string {
  const head = block.rows.find(r => r.header);
  const body = block.rows.filter(r => !r.header);
  const links = body.map(r => [...new Set(r.cells.flat(2).filter(run => run.href).map(run => run.href as string))].join(' '));
  const withLinks = links.some(Boolean);
  return toCsv({
    header: [...(head ? head.cells.map(plain) : []), ...(withLinks ? [sourceLinks] : [])],
    rows: body.map((r, i) => [...r.cells.map(plain), ...(withLinks ? [links[i]] : [])]),
  });
}

function Cell({ paras }: { paras: Para[] }) {
  return <>{paras.map((p, i) => <p key={i}><Inline runs={p} /></p>)}</>;
}

function BlockView({ block, slug, csvName, sheet, id, tall, lang }: { block: Block; slug: string; csvName?: string; sheet?: string; id?: string; tall?: boolean; lang?: DeepDiveLang }) {
  switch (block.k) {
    case 'h':
      return block.level === 2 ? (
        <h2 id={id} className={`${tall ? 'scroll-mt-28' : 'scroll-mt-20'} pt-6 font-serif text-2xl text-ink`}>{block.text}</h2>
      ) : (
        <h3 id={id} className="scroll-mt-28 pt-2 font-serif text-lg text-ink">{block.text}</h3>
      );
    case 'p':
      return <p className="leading-relaxed text-ink-muted"><Inline runs={block.runs} /></p>;
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className={`space-y-2 pl-5 leading-relaxed text-ink-muted ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">{item.map((p, j) => <p key={j}><Inline runs={p} /></p>)}</li>
          ))}
        </Tag>
      );
    }
    case 'table': {
      const head = block.rows.filter(r => r.header);
      const body = block.rows.filter(r => !r.header);
      return (
        <div className="space-y-1.5" data-sheet={sheet}>
        <div className="overflow-x-auto rounded-lg border border-rule">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            {head.length > 0 && (
              <thead className="bg-surface">
                {head.map((r, i) => (
                  <tr key={i}>
                    {r.cells.map((c, j) => (
                      <th key={j} scope="col" className="border-b border-rule px-3 py-2 align-bottom font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-subtle">
                        <Cell paras={c} />
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
            )}
            <tbody>
              {body.map((r, i) => (
                <tr key={i} className="border-b border-rule last:border-0">
                  {r.cells.map((c, j) => (
                    <td key={j} className={`px-3 py-2 align-top ${j === 0 ? 'font-medium text-ink' : 'text-ink-muted'}`}>
                      <Cell paras={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {csvName && <p className="text-right"><DownloadCsv slug={slug} name={csvName} csv={tableCsv(block, deepDiveUi(lang).sourceLinks)} lang={lang} /></p>}
        </div>
      );
    }
    case 'figure':
      return (
        <figure className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-rule bg-raised p-2">
            {(() => { const F = FIGURES[block.figure]; return <F />; })()}
          </div>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-ink-subtle">
            <span>{block.caption}</span>
            {csvName && <DownloadCsv slug={slug} name={csvName} csv={toCsv(figureCsv(block.figure))} lang={lang} />}
          </figcaption>
        </figure>
      );
  }
}

// Runs inside the <article> before anything paints (see lib/deepDiveLock.ts): sets <html data-dd-unlocked>
// if this browser already holds the current key, and on the sample dive opened from a "See a sample" link
// (?sample=1) marks just this <article data-dd-open>. The sample test mirrors isSampleVisit().
function unlockPrepaint(slug: string): string {
  const stored = `if(localStorage.getItem(${JSON.stringify(DEEP_DIVE_STORAGE)})===${JSON.stringify(DEEP_DIVE_KEY)})document.documentElement.setAttribute(${JSON.stringify(DEEP_DIVE_UNLOCKED_ATTR)},'');`;
  const sample = slug === SAMPLE_DEEP_DIVE.slug
    ? `if(new URLSearchParams(location.search).get('sample')==='1')document.currentScript.parentElement.setAttribute(${JSON.stringify(DEEP_DIVE_OPEN_ATTR)},'');`
    : '';
  return `try{${sample}${stored}}catch(e){}`;
}

export function DeepDiveArticle({ dive }: { dive: DeepDive }) {
  const ui = deepDiveUi(dive.lang);
  const slugify = slugFor(dive.lang);
  // Without a key (local `next dev` with no DEEP_DIVE_PASSWORD) there is no gate.
  const gated = Boolean(DEEP_DIVE_KEY);
  const lockedClass = gated ? 'dd-gate-content' : '';
  // Heading anchors: a section's own slug; a subsection is prefixed with its section's, since region names
  // ("Europe", "Asia") repeat under several sections.
  const headingIds: (string | undefined)[] = [];
  const sections: NavSection[] = [];
  const seen = new Set<string>();
  for (const b of dive.blocks) {
    if (b.k !== 'h') { headingIds.push(undefined); continue; }
    let id = b.level === 2 || !sections.length ? slugify(b.text) : `${sections[sections.length - 1].id}--${slugify(b.text)}`;
    for (let n = 2; seen.has(id); n++) id = `${id.replace(/-\d+$/, '')}-${n}`;
    seen.add(id);
    headingIds.push(id);
    if (b.level === 2) sections.push({ id, text: b.text, subs: [] });
    else if (sections.length) sections[sections.length - 1].subs.push({ id, text: b.text });
  }
  // CSV file names: the section a table or chart sits under, numbered when a section has several.
  const csvNames: (string | undefined)[] = [];
  const used = new Map<string, number>();
  let section = 'summary';
  for (const b of dive.blocks) {
    if (b.k === 'h') section = slugify(b.text);
    if (b.k === 'table' || b.k === 'figure') {
      const base = b.k === 'figure' ? `${section}-chart` : section;
      const n = (used.get(base) ?? 0) + 1;
      used.set(base, n);
      csvNames.push(n === 1 ? base : `${base}-${n}`);
    } else csvNames.push(undefined);
  }
  // Excel caps sheet names at 31 characters, so long section and region names get a short form.
  const SHORT: Record<string, string> = {
    'Rules by region': 'Rules', 'Rules by jurisdiction': 'Rules', 'How producers comply': 'Comply',
    'What must happen at end of life': 'End of life', 'Fees and taxes': 'Fees', 'Fees and charges': 'Fees',
    'Latin America and the Caribbean': 'Latin America', 'UK, Türkiye and wider Europe': 'UK and wider Europe',
    'European Union (EU-wide)': 'EU-wide', 'Materials: hazardous-substance rules': 'Hazardous substances', 'EPR fees on commercial and industrial packaging': 'B2B EPR fees',
  };
  const short = (t: string) => SHORT[t] ?? t;
  // Sheet names for "Download all data": the section, and the region under it ("Rules by region - Asia").
  const sheetNames: (string | undefined)[] = [];
  let h2 = 'Summary', h3 = '';
  for (const b of dive.blocks) {
    if (b.k === 'h') { if (b.level === 2) { h2 = b.text; h3 = ''; } else h3 = b.text; }
    sheetNames.push(b.k === 'table' ? (h3 ? `${short(h2)} - ${short(h3)}` : h2) : undefined);
  }
  const charts = dive.blocks.flatMap(b => b.k === 'figure' ? [{ name: `Chart - ${b.caption}`, ...figureCsv(b.figure) }] : []);
  // Sources start collapsed: a long list of links readers rarely need to scroll past.
  const srcAt = dive.blocks.findIndex(b => b.k === 'h' && b.level === 2 && b.text === 'Sources');
  const srcLinks = srcAt < 0 ? 0 : dive.blocks.slice(srcAt + 1).reduce((n, b) =>
    n + (b.k === 'p' ? b.runs : b.k === 'list' ? b.items.flat(2) : []).filter(r => r.href).length, 0);
  const view = (b: Block, i: number) => <BlockView key={i} block={b} slug={dive.slug} csvName={csvNames[i]} sheet={sheetNames[i]} id={headingIds[i]} tall={b.k === 'h' && b.level === 2 && Boolean(sections.find(x => x.id === headingIds[i])?.subs.length)} lang={dive.lang} />;
  const date = new Date(`${dive.published}T12:00:00Z`).toLocaleDateString(ui.locale, { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    // suppressHydrationWarning: the pre-paint script may add data-dd-open before React hydrates.
    <article lang={dive.lang} className="page measure space-y-8 py-10" suppressHydrationWarning>
      {/* Password screen (lib/deepDiveLock.ts). Runs before anything paints, so a returning visitor who
          has unlocked never sees the form flash. */}
      {gated && <script dangerouslySetInnerHTML={{ __html: unlockPrepaint(dive.slug) }} />}
      <DeepDiveTracker slug={dive.slug} />
      <header className="space-y-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
          <Link href="/deep-dives/" className="hover:text-ink">{dive.kind === 'briefing' ? ui.kicker.briefing : ui.kicker.dive}</Link> · {date}
        </p>
        <h1 className="atlas-title text-[1.875rem] leading-[1.15] text-ink sm:text-[2.25rem]">{dive.title}</h1>
        <p className="max-w-[72ch] text-base leading-relaxed text-ink-muted">{dive.description}</p>
        {dive.alternate && (
          <p className="text-sm">
            <Link href={`/deep-dives/${dive.alternate.slug}/`} className="text-action underline underline-offset-2">{dive.alternate.label}</Link>
          </p>
        )}
        <div className={`flex flex-wrap items-center gap-2 pt-1 ${lockedClass}`}>
          <ShareDeepDive slug={dive.slug} title={dive.title} lang={dive.lang} />
          <DownloadAllData slug={dive.slug} title={dive.title} url={`https://www.atlascircular.com/deep-dives/${dive.slug}/`} date={date} charts={charts} lang={dive.lang} />
          <AskAboutDeepDive slug={dive.slug} where="top" label={ui.askTop} lang={dive.lang} />
        </div>
      </header>

      {gated && (
        <section aria-label="Password" className="dd-gate-form">
          <DeepDiveUnlockForm slug={dive.slug} lang={dive.lang} />
        </section>
      )}

      <div className={`space-y-8 ${lockedClass}`}>
      <DeepDiveSectionNav sections={sections} slug={dive.slug} label={ui.sectionsLabel} />

      {/* A briefing quotes few rates, so the budgeting notice is left off it. */}
      {dive.kind !== 'briefing' && (
        <aside role="note" className="rounded-lg border border-rule bg-surface px-4 py-3 text-sm leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">{ui.ratesNote.lead}</strong>{ui.ratesNote.body(date)}
        </aside>
      )}

      {/* break-words: a long unbroken string (a URL, a slash-joined list) wraps instead of widening the page. */}
      <div id="deep-dive-body" className="min-w-0 space-y-5 break-words">
        {(srcAt < 0 ? dive.blocks : dive.blocks.slice(0, srcAt + 1)).map(view)}
        {srcAt >= 0 && (
          <details data-opens-with={headingIds[srcAt]} className="group space-y-5">
            <summary className="cursor-pointer list-none text-sm text-action hover:underline">
              <span className="group-open:hidden">{ui.showSources(srcLinks)}</span>
              <span className="hidden group-open:inline">{ui.hideSources}</span>
            </summary>
            <div className="space-y-5 pt-4">{dive.blocks.slice(srcAt + 1).map((b, j) => view(b, srcAt + 1 + j))}</div>
          </details>
        )}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
        <p className="text-base text-ink">{ui.askBottomLine}</p>
        <AskAboutDeepDive slug={dive.slug} where="bottom" lang={dive.lang} />
      </section>
      </div>
    </article>
  );
}
