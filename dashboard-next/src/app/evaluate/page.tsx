'use client';

import { useEffect, useState } from 'react';
import { useAuth, useProGate } from '@/components/auth/AuthContext';
import { evaluateBill, fetchMaterialMap } from '@/lib/api';
import { dimensionMap, dimensionStatus, DIMENSION_LABELS } from '@/lib/dimensions';
import { MaterialPositionMap } from '@/components/insights/MaterialPositionMap';
import type {
  EvaluateResponse, RequirementResult, CorpusCrossCheck, CorpusAnalog, MaterialMapPoint,
} from '@/lib/types';

// "Evaluate a Bill" (Pro) — paste a draft/enacted measure; it's run through the same SonnetExtractor as
// the corpus, its target material is positioned into a regime (incremental-viable vs critical-mass), and
// its extracted mechanisms are scored against the baseline that regime demands. Strength is a *fit*:
// a lean battery bill and a heavy textiles bill can both be strong because each matches its own playbook.

const SAMPLE_TITLE = 'Responsible Textile Recovery Act (SB 707)';
const SAMPLE_TEXT =
  'This act establishes an extended producer responsibility program for apparel and textile articles. ' +
  'Producers of covered textile products must join a producer responsibility organization, which shall ' +
  'submit a plan for the collection, transportation, sorting, repair, reuse, and recycling of covered ' +
  'products. The program shall provide convenient collection locations statewide. Producers shall pay ' +
  'fees to the PRO to fund the program, with fees eco-modulated based on durability, repairability, and ' +
  'recycled content. The plan shall include collection targets measured by weight of textiles diverted.';

const BAND_STYLE: Record<string, string> = {
  strong: 'text-enacted border-enacted',
  moderate: 'text-moving border-moving',
  weak: 'text-error border-error/40',
};
const STATUS_STYLE: Record<string, { dot: string; label: string }> = {
  met: { dot: 'bg-enacted', label: 'In place' },
  partial: { dot: 'bg-moving', label: 'Partial' },
  missing: { dot: 'bg-error', label: 'Missing' },
};
const IMPORTANCE_LABEL: Record<string, string> = {
  load_bearing: 'Load-bearing', supporting: 'Supporting', bonus: 'Bonus',
};

function RegimeCard({ regime }: { regime: EvaluateResponse['regime'] }) {
  return (
    <div className="rounded-lg border border-rule bg-bg p-4 space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <span className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">Material regime</span>
          <div className="text-ink font-serif text-lg">{regime.label}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-ink">{regime.material}</div>
          {regime.confidence === 'estimated' && <div className="text-xs text-moving">axes estimated from bill text</div>}
          {regime.confidence === 'low' && <div className="text-xs text-moving">positioning uncertain</div>}
        </div>
      </div>
      <p className="text-sm text-ink-muted leading-relaxed">{regime.rationale}</p>
    </div>
  );
}

// Dimension-by-dimension: the draft's extracted envelopes vs the strong model bill for its regime.
function DimensionDiff({ draft, baseline }: { draft: EvaluateResponse['compliance_details']; baseline: EvaluateResponse['baseline_details'] }) {
  const dMap = dimensionMap(draft), bMap = dimensionMap(baseline);
  return (
    <div className="space-y-2">
      <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">
        Your bill vs. the strong baseline, by dimension
      </div>
      <div className="divide-y divide-rule rounded-lg border border-rule">
        {Object.keys(DIMENSION_LABELS).map(key => {
          const d = dMap[key], b = bMap[key];
          const baseStatus = dimensionStatus(baseline, key);
          const notRequired = baseStatus === 'not_applicable';
          const gap = !!b && !d;  // baseline expects it, draft doesn't have it
          return (
            <div key={key} className="grid grid-cols-[8rem_1fr_1fr] gap-2 px-3 py-2 text-xs">
              <div className="text-ink-muted font-medium flex items-center gap-1.5">
                {gap && <span className="h-1.5 w-1.5 rounded-full bg-moving shrink-0" title="gap vs baseline" />}
                {DIMENSION_LABELS[key]}
              </div>
              <div className={d ? 'text-ink' : 'text-ink-subtle italic'}>
                {d ? d.summary : 'Not addressed'}
              </div>
              <div className={notRequired ? 'text-ink-subtle italic' : 'text-ink-muted'}>
                {notRequired ? 'Not required in this regime' : b ? b.summary : '—'}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-4 px-1 text-[10px] text-ink-subtle">
        <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-moving" /> gap vs baseline</span>
        <span>middle column: your bill · right column: strong model bill</span>
      </div>
    </div>
  );
}

function RequirementRow({ r }: { r: RequirementResult }) {
  const s = STATUS_STYLE[r.status];
  return (
    <div className="py-1.5">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full shrink-0 ${s.dot}`} />
        <span className="text-body text-ink font-medium">{r.label}</span>
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{IMPORTANCE_LABEL[r.importance]}</span>
        <span className="ml-auto text-xs text-ink-muted">{s.label}</span>
      </div>
      <div className="pl-4 mt-1 grid gap-1 text-xs sm:grid-cols-2">
        <div className="text-ink-muted"><span className="text-ink-subtle">This bill: </span>{r.your_value}</div>
        <div className="text-ink-muted"><span className="text-ink-subtle">Strong baseline: </span>{r.baseline}</div>
      </div>
    </div>
  );
}

const OUTCOME_STYLE: Record<string, string> = {
  positive: 'text-enacted', negative: 'text-error', mixed: 'text-moving',
};

function AnalogCard({ a }: { a: CorpusAnalog }) {
  const metCount = Object.values(a.mechanisms).filter(v => v === 'met').length;
  const total = Object.keys(a.mechanisms).length;
  return (
    <div className="rounded-lg border border-rule bg-bg p-3 space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-mono text-ink-muted text-sm">{a.state} {a.bill_number}</span>
        {a.year && <span className="text-ink-subtle text-xs">{a.year}</span>}
        {a.same_material
          ? <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] rounded border border-rule text-ink-muted px-2 py-0.5">same material</span>
          : <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{a.material}</span>}
        {a.reviewed && <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">reviewed</span>}
        <span className="ml-auto text-xs text-ink-muted">{metCount}/{total} mechanisms</span>
      </div>
      {a.title && <p className="text-sm text-ink-muted leading-snug">{a.title}</p>}
      {a.outcomes.length > 0 && (
        <div className="space-y-1 border-t border-rule pt-2">
          {a.outcomes.map((o, i) => (
            <div key={i} className="text-xs leading-snug">
              <span className={`font-semibold ${OUTCOME_STYLE[o.direction] ?? ''}`}>
                {o.metric || o.direction}
              </span>
              <span className="text-ink-muted"> — {o.summary}</span>
              {o.source_url && (
                <a href={o.source_url} target="_blank" rel="noreferrer" className="text-ink-subtle hover:text-ink ml-1">
                  ({o.source_name || 'source'})
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CrossCheck({ corpus }: { corpus: CorpusCrossCheck }) {
  return (
    <div className="space-y-4 border-t border-rule pt-6">
      <div>
        <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">
          Comparison with enacted laws in this regime
        </div>
        <p className="text-xs text-ink-subtle mt-1 leading-relaxed">{corpus.note}</p>
      </div>

      {/* Did the laws that got enacted carry each mechanism? — analog share vs your draft. */}
      <div className="space-y-2">
        {corpus.baseline.map(b => {
          const s = STATUS_STYLE[b.your_status];
          return (
            <div key={b.key} className="flex items-center gap-3">
              <div className="w-48 shrink-0 text-xs text-ink-muted text-right">{b.label}</div>
              <div className="flex-1 h-4 rounded bg-surface overflow-hidden">
                <div className="h-full rounded bg-rose" style={{ width: `${Math.round(b.analog_share * 100)}%` }} />
              </div>
              <div className="w-12 shrink-0 text-xs text-ink-subtle font-mono">{Math.round(b.analog_share * 100)}%</div>
              <div className="w-24 shrink-0 flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                <span className="text-xs text-ink-muted">you: {s.label.toLowerCase()}</span>
              </div>
            </div>
          );
        })}
      </div>
      {corpus.value_basis_share != null && (
        <p className="text-xs text-ink-muted">
          <span className="text-ink-subtle">Value-aligned targets: </span>
          {Math.round(corpus.value_basis_share * 100)}% of these enacted analogs measure recovery by value
          recovered / material-specific rather than raw weight.
        </p>
      )}

      {corpus.analogs.length > 0 && (
        <div className="space-y-2">
          <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em]">
            Closest enacted analogs ({corpus.analogs.length})
          </div>
          <div className="grid gap-2">
            {corpus.analogs.map(a => <AnalogCard key={`${a.bill_id}-${a.bill_number}`} a={a} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Result({ data, mapPoints }: { data: EvaluateResponse; mapPoints: MaterialMapPoint[] }) {
  return (
    <div className="space-y-5 border-t border-rule pt-6">
      {/* Score + regime */}
      <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-stretch">
        <div className={`rounded-lg border p-4 flex flex-col items-center justify-center min-w-[120px] ${BAND_STYLE[data.score.band]}`}>
          <div className="text-4xl font-mono font-semibold">{data.score.value}</div>
          <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] mt-1">{data.score.band} fit</div>
        </div>
        <div className="flex items-center">
          <p className="text-sm text-ink-muted leading-relaxed">{data.score.summary}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
        <RegimeCard regime={data.regime} />
        {mapPoints.length > 0 && (
          <MaterialPositionMap
            points={mapPoints} highlight={data.regime.material}
            highlightAxes={data.regime.axes} confidence={data.regime.confidence}
          />
        )}
      </div>

      {/* Flags */}
      {data.flags.length > 0 && (
        <div className="space-y-2">
          {data.flags.map((f, i) => (
            <p key={i} className="rounded-lg border border-moving bg-surface px-3 py-2 text-sm text-ink-muted leading-relaxed">
              {f}
            </p>
          ))}
        </div>
      )}

      {/* Mechanism-by-mechanism vs the regime baseline */}
      <div className="space-y-1">
        <div className="text-ink-muted font-mono text-xs font-medium uppercase tracking-[0.08em] mb-1">
          Mechanisms vs. the {data.regime.label.toLowerCase()} baseline
        </div>
        {data.requirements.map(r => <RequirementRow key={r.key} r={r} />)}
      </div>

      {/* Envelope-to-envelope diff against the strong model bill for this regime */}
      <DimensionDiff draft={data.compliance_details} baseline={data.baseline_details} />

      {/* Grounding: the draft against enacted laws in the same regime + what landed */}
      {data.corpus && <CrossCheck corpus={data.corpus} />}
    </div>
  );
}

export default function EvaluatePage() {
  const { isPro, isAdmin, getToken, loading: authLoading } = useAuth();
  const gatePro = useProGate();
  const canEvaluate = isPro || isAdmin;
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [result, setResult] = useState<EvaluateResponse | null>(null);
  const [mapPoints, setMapPoints] = useState<MaterialMapPoint[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The material map is static reference data — fetch once, reuse across evaluations.
  useEffect(() => { fetchMaterialMap().then(setMapPoints).catch(() => {}); }, []);

  async function run() {
    if (text.trim().length < 200 || busy) return;
    // The Pro gate routes anonymous → sign-in and Free → checkout; a subscriber falls through.
    if (!canEvaluate) { gatePro(() => {}, 'evaluate_bill'); return; }
    setBusy(true); setError(null); setResult(null);
    try {
      const token = await getToken();
      setResult(await evaluateBill(
        { text: text.trim(), title: title.trim() || undefined, jurisdiction: jurisdiction.trim() || undefined },
        token,
      ));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  }

  function loadSample() {
    setTitle(SAMPLE_TITLE); setJurisdiction('CA'); setText(SAMPLE_TEXT);
  }

  // Graduated from the admin-only prototype: Pro members use it, everyone else sees what it is and
  // the way in (require_pro guards the endpoint server-side regardless).
  if (authLoading) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-10">
        <p className="mt-20 text-center text-ink-subtle text-sm italic">Checking access…</p>
      </div>
    );
  }
  if (!canEvaluate) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="mt-16 text-center space-y-3">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">Evaluate a Bill</p>
          <h1 className="font-serif text-2xl text-ink">Bill strength evaluation</h1>
          <p className="text-ink-muted text-body max-w-xl mx-auto">
            Paste a draft or enacted measure to score it against the intervention regime its target
            material needs, on the same dimensions as every tracked bill. Pro feature.
          </p>
          <button
            onClick={() => gatePro(() => {}, 'evaluate_bill')}
            className="inline-block rounded-lg bg-action px-4 py-2 text-sm font-semibold text-bg hover:opacity-90"
          >
            Unlock with Pro →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">Evaluate a Bill</p>
        <h1 className="font-serif text-2xl text-ink mt-1">Bill strength evaluation</h1>
        <p className="text-ink-muted text-body mt-2 leading-relaxed">
          Paste a draft or enacted measure. It is read into the same compliance dimensions as every tracked
          bill, matched to the <span className="text-ink">intervention regime</span> its target
          material needs, and scored on whether it carries that regime&apos;s mechanisms. High-value materials
          need a lean fee fix; dispersed, low-value ones need engineered critical mass. Strength is a{' '}
          <em>fit</em>, not a checklist.{' '}
          <a href="/methodology/" className="text-action hover:underline">How the scoring works →</a>
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex gap-3">
          <input
            value={title} onChange={e => setTitle(e.target.value)} placeholder="Bill title (optional)"
            className="flex-1 rounded-lg border border-rule bg-bg px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
          />
          <input
            value={jurisdiction} onChange={e => setJurisdiction(e.target.value)} placeholder="Jurisdiction (e.g. CA)"
            className="w-40 rounded-lg border border-rule bg-bg px-3 py-2 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
          />
        </div>
        <textarea
          value={text} onChange={e => setText(e.target.value)}
          placeholder="Paste the bill's operative text — covered products, collection targets, fees, PRO structure, obligations…"
          rows={8}
          className="w-full rounded-lg border border-rule bg-bg px-4 py-3 text-body text-ink placeholder-ink-subtle focus:outline-none focus:border-action resize-none"
        />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs text-ink-subtle">Pro feature</span>
            <button onClick={loadSample} className="text-xs text-action hover:underline">Load a sample</button>
          </div>
          <button
            onClick={run}
            disabled={busy || text.trim().length < 200}
            className="rounded-md bg-action px-5 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {busy ? 'Analyzing…' : 'Evaluate'}
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-error">{error}</p>}
      {busy && <div className="h-40 w-full animate-pulse rounded-lg bg-surface" />}
      {result && <Result data={result} mapPoints={mapPoints} />}
    </div>
  );
}
