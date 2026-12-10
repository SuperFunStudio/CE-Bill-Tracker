// A product deep dive as a page: server-rendered blocks with small client islands for measurement,
// sharing and the request form (DeepDiveClient).
import Link from 'next/link';
import type { Block, DeepDive, Para } from '@/content/deepDives/types';
import { BagCoverageChart, BagThicknessChart, BagTimeline, CupFeesChart, CupTimeline, TransitTimeline } from './figures';

const FIGURES = { timeline: CupTimeline, fees: CupFeesChart, 'bag-timeline': BagTimeline, 'bag-coverage': BagCoverageChart, 'bag-thickness': BagThicknessChart, 'transit-timeline': TransitTimeline } as const;
import { DeepDiveTracker, RequestDeepDive, ShareDeepDive } from './DeepDiveClient';

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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

function Cell({ paras }: { paras: Para[] }) {
  return <>{paras.map((p, i) => <p key={i}><Inline runs={p} /></p>)}</>;
}

function BlockView({ block }: { block: Block }) {
  switch (block.k) {
    case 'h':
      return block.level === 2 ? (
        <h2 id={slugify(block.text)} className="scroll-mt-24 pt-6 font-serif text-2xl text-ink">{block.text}</h2>
      ) : (
        <h3 id={slugify(block.text)} className="scroll-mt-24 pt-2 font-serif text-lg text-ink">{block.text}</h3>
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
      );
    }
    case 'figure':
      return (
        <figure className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-rule bg-raised p-2">
            {(() => { const F = FIGURES[block.figure]; return <F />; })()}
          </div>
          <figcaption className="text-xs text-ink-subtle">{block.caption}</figcaption>
        </figure>
      );
  }
}

export function DeepDiveArticle({ dive }: { dive: DeepDive }) {
  const sections = dive.blocks.filter((b): b is Extract<Block, { k: 'h' }> => b.k === 'h' && b.level === 2);
  const date = new Date(`${dive.published}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    <article className="page measure space-y-8 py-10">
      <DeepDiveTracker slug={dive.slug} />
      <header className="space-y-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
          <Link href="/deep-dives/" className="hover:text-ink">Product deep dive</Link> · {date}
        </p>
        <h1 className="font-serif text-[1.875rem] font-medium leading-[1.15] tracking-[-0.01em] text-ink sm:text-[2.25rem]">{dive.title}</h1>
        <p className="max-w-[72ch] text-base leading-relaxed text-ink-muted">{dive.description}</p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <ShareDeepDive slug={dive.slug} title={dive.title} />
          <RequestDeepDive
            slug={dive.slug}
            where="top"
            label="Request one for your product"
            className="rounded-md border border-rule bg-raised px-3 py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
          />
        </div>
      </header>

      <nav aria-label="On this page" className="rounded-lg border border-rule bg-raised p-4">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">On this page</p>
        <ol className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {sections.map(s => (
            <li key={s.text}><a href={`#${slugify(s.text)}`} className="text-action hover:underline">{s.text}</a></li>
          ))}
        </ol>
      </nav>

      <aside role="note" className="rounded-lg border border-rule bg-surface px-4 py-3 text-sm leading-relaxed text-ink-muted">
        <strong className="font-semibold text-ink">Check current rates before you budget.</strong> Fees and taxes
        here are as published on {date}. Producer responsibility organizations change their rates every year and
        sometimes mid-year, so confirm the figure with the organization or authority linked beside it.
      </aside>

      <div id="deep-dive-body" className="space-y-5">
        {dive.blocks.map((b, i) => <BlockView key={i} block={b} />)}
      </div>

      <section className="space-y-3 rounded-lg border border-rule bg-raised p-5">
        <h2 className="font-serif text-xl text-ink">A deep dive for your product</h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          We can put every rule on your product side by side in the same way: bans, per-item charges and
          producer fees by material and market, each checked against the law text. Containers, cutlery,
          bottles, textiles or something else.
        </p>
        <RequestDeepDive slug={dive.slug} where="bottom" />
      </section>
    </article>
  );
}
