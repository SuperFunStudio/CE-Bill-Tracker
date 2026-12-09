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

// How firm the answer is, in words a reader doesn't need a law degree for. The badge names where the
// rule lives; the line under it says what that means for how binding and how stable it is.
const CONFIDENCE_LABELS: Record<string, { badge: string; means: string }> = {
  statutory: { badge: 'In the law', means: 'Written into the law itself. Only the legislature can change it.' },
  regulatory: { badge: 'In regulations', means: "Set by the regulator's rules under the law. Binding, but easier to change than the law." },
  guidance: { badge: 'Agency guidance', means: "The regulator's published reading of the law. Not binding; a court could read it differently." },
  unresolved: { badge: 'Not settled', means: 'No law, rule or guidance answers this yet. Treat it as open.' },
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
      <p className="text-sm text-ink-subtle">
        Producer rules cover packaging only. Your products:{' '}
        {scope.role === 'recycler' ? 'recycling' : scope.streams.map(streamLabel).join(', ').toLowerCase()}.{' '}
        <Link href="/producer-check" className="text-action hover:underline">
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
    'bg-bg border border-rule rounded px-2 py-1 text-sm text-ink focus:outline-none focus:border-action';

  return (
    <section className="rounded-lg border border-rule bg-surface p-5">
      <h2 className="font-serif text-2xl text-ink">Obligated producer</h2>
      <p className="text-ink-muted text-sm mt-1">
        Who the obligated producer is depends on the market and the program. Choose yours to see the rule
        and its citation.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="flex items-center gap-1.5 text-xs text-ink-subtle uppercase tracking-wider">
          Program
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
        <label className="flex items-center gap-1.5 text-xs text-ink-subtle uppercase tracking-wider">
          Where you sell
          <select value={jurisdiction} onChange={e => pick(e.target.value)} className={controlCls}>
            <option value="">Choose a market</option>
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
        <label className="flex items-center gap-2 cursor-pointer text-sm text-ink-muted">
          <input
            type="checkbox"
            checked={franchised}
            onChange={e => setFranchised(e.target.checked)}
            className="accent-green-accent"
          />
          We franchise
        </label>
        <label className="flex items-center gap-1.5 text-xs text-ink-subtle uppercase tracking-wider">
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
            <p className="text-xs text-ink-subtle">
              Rules cited for {rows.length} region{rows.length === 1 ? '' : 's'} under{' '}
              {sentenceCase(REGIME_LABELS[regime])}, last checked {longDate(data.coverage.researched)}. A
              region not listed here hasn&apos;t been researched yet, and it may still apply.
            </p>
          )
        ) : isLoading ? (
          <p className="text-sm text-ink-subtle">Looking it up…</p>
        ) : row ? (
          <AttributionCard row={row} sourcing={sourcing || null} />
        ) : (
          <UnknownCard regime={regime} />
        )}
      </div>

      <p className="mt-3 text-xs text-ink-subtle">
        {mine.length > 1 ? `${mine.length} of your regions have cited rules. ` : ''}
        <Link href="/producer-check" className="text-action hover:underline">
          See all your regions in the Producer Check →
        </Link>
      </p>
    </section>
  );
}

export function AttributionCard({ row, sourcing }: { row: ProducerAttributionRow; sourcing: AttributionSourcing | null }) {
  const conf = row.confidence;
  const confLabel = CONFIDENCE_LABELS[conf] ?? { badge: conf, means: '' };
  return (
    <div className="rounded-lg border border-rule bg-bg p-4 space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-ink font-semibold">
          {row.jurisdiction_label} · {row.liable_party_label ?? 'See the rule below'}
        </h3>
        <span
          className={`text-xs font-medium rounded-full border px-2 py-px ${
            conf === 'statutory'
              ? 'border-enacted text-enacted'
              : conf === 'unresolved'
                ? 'border-urgency-high text-urgency-high'
                : 'border-rule text-ink-muted'
          }`}
        >
          {confLabel.badge}
        </span>
      </div>

      <p className="text-sm text-ink-muted">{row.because}</p>
      {confLabel.means && <p className="text-xs text-ink-subtle">How firm: {confLabel.means}</p>}

      <p className="text-xs text-ink-subtle">
        {row.atlas_bill ? (
          <Link href={billHref(row.atlas_bill)} className="text-action hover:underline">
            {row.citation}
          </Link>
        ) : row.source_url ? (
          <a href={row.source_url} target="_blank" rel="noopener noreferrer" className="text-action hover:underline">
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
          <summary className="cursor-pointer text-xs text-ink-subtle hover:text-ink">
            What the law says, verbatim →
          </summary>
          <blockquote className="mt-2 border-l-2 border-rule pl-3 text-sm italic text-ink-muted">
            {row.quote}
          </blockquote>
        </details>
      )}

      {row.threshold_summary && (
        <p className="text-sm text-ink-muted">
          <span className="text-ink font-medium">Size thresholds:</span> {row.threshold_summary}
        </p>
      )}

      {row.exemptions.length > 0 && (
        <div className="text-sm text-ink-muted">
          <span className="text-ink font-medium">Exemptions</span>
          <ul className="mt-1 space-y-1">
            {row.exemptions.map(e => (
              <li key={e.kind}>
                <span className="text-ink">{e.label}</span>
                {e.applies_to_chain === false && (
                  <span className="text-urgency-medium"> · doesn&apos;t apply to a chain</span>
                )}
                {e.applies_to_chain === true && <span className="text-enacted"> · available</span>}
                {e.detail && <span className="block text-xs text-ink-subtle">{e.detail}</span>}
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
          <summary className="cursor-pointer text-xs text-ink-subtle hover:text-ink">
            {row.open_questions.length} unresolved question{row.open_questions.length === 1 ? '' : 's'} →
          </summary>
          <ul className="mt-2 list-disc pl-5 text-xs text-ink-subtle space-y-1">
            {row.open_questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </details>
      )}

      {Object.keys(row.notes ?? {}).length > 0 && (
        <details>
          <summary className="cursor-pointer text-xs text-ink-subtle hover:text-ink">
            Research notes →
          </summary>
          <ul className="mt-2 space-y-2 text-xs text-ink-muted">
            {Object.entries(row.notes).map(([k, v]) => (
              <li key={k}>{v}</li>
            ))}
          </ul>
        </details>
      )}

      <p className="text-meta text-ink-subtle">
        Cited from primary sources{row.verified ? `, checked ${row.verified}` : ''}. Not legal advice;
        confirm with counsel.
      </p>
    </div>
  );
}

/** A program label mid-sentence: "Packaging EPR" → "packaging EPR" (acronyms keep their capitals). */
function sentenceCase(label: string): string {
  return label.charAt(0).toLowerCase() + label.slice(1);
}

/** "2026-08-11" → "August 11, 2026" (read as a calendar date, so no time-zone shift). */
function longDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

/** The absent-row answer. Amber and explicit: unknown must not look safe. */
export function UnknownCard({ regime }: { regime: AttributionRegime }) {
  return (
    <div className="rounded-lg border border-urgency-medium bg-bg p-4 space-y-2">
      <h3 className="text-urgency-medium font-semibold">Unknown: no cited rule</h3>
      <p className="text-sm text-ink-muted">
        The obligated producer for {sentenceCase(REGIME_LABELS[regime])} in this region is not yet
        researched. Unknown is <em>not</em> exempt; verify with the regulator or counsel.
      </p>
    </div>
  );
}
