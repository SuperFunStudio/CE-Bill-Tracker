'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { track } from '@/lib/analytics';
import { useScope, useScopeActive } from '@/components/scope/ScopeContext';
import { attributionInScope, packagingInScope } from '@/lib/scope';
import { streamLabel } from '@/lib/producerProfile';
import { billHref } from '@/lib/utils';
import {
  fetchProducerAttribution,
  REGIME_LABELS,
  SOURCING_LABELS,
  type AttributionRegime,
  type AttributionSourcing,
  type ProducerAttributionRow,
} from '@/lib/producerAttribution';

// Sentinel for "my jurisdiction isn't listed" — deliberately a visible choice, not a fallthrough,
// so the unknown card is something the reader asked for and reads as an answer.
const OTHER = '__other__';

const CONFIDENCE_HINTS: Record<string, string> = {
  statutory: 'written in the statute itself',
  regulatory: 'set by regulation, easier to amend than statute',
  guidance: 'agency guidance, not binding',
  unresolved: 'no authority has settled this yet',
};

/**
 * "Who is the producer?" — the attribution answer, cited to the article. One card per lookup:
 * jurisdiction × regime × (franchised, sourcing), rendered from the hand-researched table behind
 * GET /compliance/producer-attribution.
 *
 * The absent-row contract is load-bearing: a combination the table doesn't cover renders as an
 * explicit "unknown — verify yourself" card, NEVER as "not obligated". Silence is not an exemption.
 *
 * Relevance lens: with a scope set, the franchise and sourcing answers come from it, the reader's
 * own markets lead the jurisdiction list and the first is pre-picked, and a scope with no packaging
 * stream gets a one-line pointer instead of a panel about packaging.
 */
export function ProducerAttributionPanel() {
  const { ready, scope } = useScope();
  const scopeActive = useScopeActive();
  const [regime, setRegime] = useState<AttributionRegime>('packaging_epr');
  const [jurisdiction, setJurisdiction] = useState<string>('');
  const [franchised, setFranchised] = useState(false);
  const [sourcing, setSourcing] = useState<AttributionSourcing | ''>('');

  // The saved Producer Check answers are the defaults; the controls below still override them here.
  useEffect(() => {
    if (!ready) return;
    setFranchised(scope.franchised ?? false);
    setSourcing(scope.sourcing ?? '');
  }, [ready, scope.franchised, scope.sourcing]);

  const { data, isLoading } = useQuery({
    queryKey: ['producer-attribution', regime, franchised, sourcing],
    queryFn: () => fetchProducerAttribution({ regime, franchised, sourcing: sourcing || null }),
    staleTime: 30 * 60 * 1000, // curated in-code table; changes only on deploy
  });

  const rows = useMemo(
    () => [...(data?.rows ?? [])].sort((a, b) => a.jurisdiction_label.localeCompare(b.jurisdiction_label)),
    [data],
  );
  const row = jurisdiction && jurisdiction !== OTHER
    ? rows.find(r => r.jurisdiction === jurisdiction) ?? null
    : null;

  // The reader's own markets, first in the list and pre-picked, so the panel opens on an answer
  // that's theirs instead of an alphabetical list of fourteen jurisdictions.
  const mine = useMemo(
    () => (scopeActive ? rows.filter(r => attributionInScope(r.jurisdiction, scope)) : []),
    [rows, scopeActive, scope],
  );
  const others = mine.length ? rows.filter(r => !mine.includes(r)) : rows;
  useEffect(() => {
    if (!jurisdiction && mine.length) setJurisdiction(mine[0].jurisdiction);
  }, [jurisdiction, mine]);

  if (scopeActive && !packagingInScope(scope)) {
    return (
      <p className="text-sm text-text-muted">
        Producer rules cover packaging only. Your scope:{' '}
        {scope.role === 'recycler' ? 'recycling' : scope.streams.map(streamLabel).join(', ').toLowerCase()}.{' '}
        <Link href="/producer-check" className="text-green-accent hover:underline">
          What the Producer Check covers →
        </Link>
      </p>
    );
  }

  const pick = (code: string) => {
    setJurisdiction(code);
    if (code) track('attribution_lookup', { regime, jurisdiction: code, franchised });
  };

  const controlCls =
    'bg-bg-primary border border-border-default rounded px-2 py-1 text-sm text-text-primary focus:outline-none focus:border-green-accent';

  return (
    <section className="rounded-xl border border-border-default bg-bg-tertiary/30 p-5">
      <h2 className="font-serif text-2xl text-text-primary">Obligated producer</h2>
      <p className="text-text-secondary text-sm mt-1">
        The obligated producer differs by region and regime. Select your situation to see the rule and
        its citation.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="flex items-center gap-1.5 text-xs text-text-muted uppercase tracking-wider">
          Regime
          <select
            value={regime}
            onChange={e => { setRegime(e.target.value as AttributionRegime); setJurisdiction(''); }}
            className={controlCls}
          >
            {Object.entries(REGIME_LABELS).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-text-muted uppercase tracking-wider">
          Where you sell
          <select value={jurisdiction} onChange={e => pick(e.target.value)} className={controlCls}>
            <option value="">Choose…</option>
            {mine.length > 0 ? (
              <>
                <optgroup label="Your markets">
                  {mine.map(r => (
                    <option key={r.jurisdiction} value={r.jurisdiction}>{r.jurisdiction_label}</option>
                  ))}
                </optgroup>
                <optgroup label="Other regions">
                  {others.map(r => (
                    <option key={r.jurisdiction} value={r.jurisdiction}>{r.jurisdiction_label}</option>
                  ))}
                </optgroup>
              </>
            ) : (
              rows.map(r => (
                <option key={r.jurisdiction} value={r.jurisdiction}>{r.jurisdiction_label}</option>
              ))
            )}
            <option value={OTHER}>Somewhere else…</option>
          </select>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={franchised}
            onChange={e => setFranchised(e.target.checked)}
            className="accent-green-accent"
          />
          We franchise
        </label>
        <label className="flex items-center gap-1.5 text-xs text-text-muted uppercase tracking-wider">
          Sourcing
          <select
            value={sourcing}
            onChange={e => setSourcing(e.target.value as AttributionSourcing | '')}
            className={controlCls}
          >
            <option value="">Not sure</option>
            {Object.entries(SOURCING_LABELS).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4">
        {!jurisdiction ? (
          data && (
            <p className="text-xs text-text-muted">
              Cited rules for {rows.length} region{rows.length === 1 ? '' : 's'} under{' '}
              {REGIME_LABELS[regime]} · researched {data.coverage.researched}. Unlisted regions are
              unknown, not exempt.
            </p>
          )
        ) : isLoading ? (
          <p className="text-sm text-text-muted">Looking it up…</p>
        ) : row ? (
          <AttributionCard row={row} sourcing={sourcing || null} />
        ) : (
          <UnknownCard regime={regime} />
        )}
      </div>

      <p className="mt-3 text-xs text-text-muted">
        {mine.length > 1 ? `${mine.length} of your regions have cited rules. ` : ''}
        <Link href="/producer-check" className="text-green-accent hover:underline">
          See all your regions in the Producer Check →
        </Link>
      </p>
    </section>
  );
}

export function AttributionCard({ row, sourcing }: { row: ProducerAttributionRow; sourcing: AttributionSourcing | null }) {
  const conf = row.confidence;
  const confHint = CONFIDENCE_HINTS[conf] ?? '';
  return (
    <div className="rounded-lg border border-border-default bg-bg-primary p-4 space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-text-primary font-semibold">
          {row.jurisdiction_label} · {row.liable_party_label ?? 'See the rule below'}
        </h3>
        <span
          title={confHint}
          className={`text-meta uppercase tracking-wider rounded-full border px-1.5 py-px ${
            conf === 'statutory'
              ? 'border-green-accent/40 text-green-accent'
              : conf === 'unresolved'
                ? 'border-urgency-high/40 text-urgency-high'
                : 'border-border-default text-text-secondary'
          }`}
        >
          {conf}
        </span>
      </div>

      <p className="text-sm text-text-secondary">{row.because}</p>

      <p className="text-xs text-text-muted">
        {row.atlas_bill ? (
          <Link href={billHref(row.atlas_bill)} className="text-green-accent hover:underline">
            {row.citation}
          </Link>
        ) : row.source_url ? (
          <a href={row.source_url} target="_blank" rel="noopener noreferrer" className="text-green-accent hover:underline">
            {row.citation}
          </a>
        ) : (
          row.citation
        )}
        {row.atlas_bill && row.source_url && (
          <>
            {' · '}
            <a href={row.source_url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Official source ↗
            </a>
          </>
        )}
      </p>

      {row.quote && (
        <details>
          <summary className="cursor-pointer text-xs text-text-muted hover:text-text-primary">
            What the law says, verbatim →
          </summary>
          <blockquote className="mt-2 border-l-2 border-green-accent/40 pl-3 text-sm italic text-text-secondary">
            {row.quote}
          </blockquote>
        </details>
      )}

      {row.threshold_summary && (
        <p className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">Size thresholds:</span> {row.threshold_summary}
        </p>
      )}

      {row.exemptions.length > 0 && (
        <div className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">Exemptions</span>
          <ul className="mt-1 space-y-1">
            {row.exemptions.map(e => (
              <li key={e.kind}>
                <span className="text-text-primary">{e.label}</span>
                {e.applies_to_chain === false && (
                  <span className="text-urgency-medium"> · doesn&apos;t apply to a chain</span>
                )}
                {e.applies_to_chain === true && <span className="text-green-accent"> · available</span>}
                {e.detail && <span className="block text-xs text-text-muted">{e.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Only promise a flip where one is encoded; say so plainly where it isn't. */}
      {(row.sourcing_options ?? []).length > 0 && !sourcing && (
        <p className="text-xs text-urgency-medium">
          Here, the answer depends on your sourcing route. Select where your packaging comes from.
        </p>
      )}
      {row.sourcing_encoded === false && (
        <p className="text-xs text-urgency-medium">
          Sourcing can change the answer here; not yet encoded. This is the general rule. Check the
          citation for your route.
        </p>
      )}

      {row.open_questions.length > 0 && (
        <details>
          <summary className="cursor-pointer text-xs text-text-muted hover:text-text-primary">
            {row.open_questions.length} unresolved question{row.open_questions.length === 1 ? '' : 's'} →
          </summary>
          <ul className="mt-2 list-disc pl-5 text-xs text-text-muted space-y-1">
            {row.open_questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </details>
      )}

      {Object.keys(row.notes ?? {}).length > 0 && (
        <details>
          <summary className="cursor-pointer text-xs text-text-muted hover:text-text-primary">
            Research notes →
          </summary>
          <ul className="mt-2 space-y-2 text-xs text-text-secondary">
            {Object.entries(row.notes).map(([k, v]) => (
              <li key={k}>{v}</li>
            ))}
          </ul>
        </details>
      )}

      <p className="text-meta text-text-muted">
        Cited from primary sources{row.verified ? `, checked ${row.verified}` : ''}. Not legal advice;
        confirm with counsel.
      </p>
    </div>
  );
}

/** The absent-row answer. Amber and explicit: unknown must not look safe. */
export function UnknownCard({ regime }: { regime: AttributionRegime }) {
  return (
    <div className="rounded-lg border border-urgency-medium/40 bg-bg-primary p-4 space-y-2">
      <h3 className="text-urgency-medium font-semibold">Unknown: no cited rule</h3>
      <p className="text-sm text-text-secondary">
        The obligated producer for {REGIME_LABELS[regime].toLowerCase()} in this region is not yet
        researched. Unknown is <em>not</em> exempt; verify with the regulator or counsel.
      </p>
    </div>
  );
}
