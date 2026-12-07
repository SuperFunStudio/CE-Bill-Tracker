'use client';
import { useEffect, useState } from 'react';
import { subscribe } from '@/lib/api';
import { track } from '@/lib/analytics';
import { formatInstrumentType } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon } from '@/components/ui/icons';
import { useScope } from '@/components/scope/ScopeContext';
import { MultiSelect } from '@/components/bills/BillFilters';
import { jurisdictionsFor } from '@/lib/jurisdictions';
import { REGION_CODES, regionLabel } from '@/components/insights/RegionFilter';
import {
  HORIZONS, ROLES, STREAMS, STREAM_KEYS, isHorizon, isRole, streamMaterials,
  type Horizon, type Role, type Stream,
} from '@/lib/producerProfile';

// Policy "topics" a reader can follow — the tracked circular-economy instruments
// (see app/classification instrument_type enum). Order mirrors the About copy.
const TOPICS = ['epr', 'right_to_repair', 'deposit_return', 'recycled_content', 'labeling'] as const;

// Same slug→label transform used across the bills filters / scope onboarding.
const formatMaterial = (slug: string) =>
  slug.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// The two anchor regions lead the jurisdiction list: US (which drills down to states) and the EU
// bloc (whole-region EU-wide directives — its member states are followable as their own regions in
// the same list). Everything else is national law we ingest as a single followable region.
const ANCHOR_REGIONS = ['US', 'EU'];
// Every other tracked jurisdiction, followed whole-region. Derived from REGION_CODES (the single
// source of truth for "which jurisdictions exist"), so new adapters appear here automatically.
const OTHER_REGIONS = REGION_CODES.filter(c => c !== 'US' && c !== 'EU');
// The full universe this form can build a subscription scope for.
const ALL_REGION_CODES = ['US', 'EU', ...OTHER_REGIONS];

type RegionSel = { included: boolean; all: boolean; codes: string[] };

// Sub-jurisdiction entries (code, name) for a region, excluding the whole-region sentinel (US/EU).
function subJurisdictions(region: string): [string, string][] {
  return Object.entries(jurisdictionsFor(region))
    .filter(([code]) => code !== region)
    .sort((a, b) => a[1].localeCompare(b[1]));
}

/** One optional single-choice question (business shape, horizon), styled like the dropdowns beside it. */
function SingleSelect({
  id, label, value, onChange, options, placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full appearance-none cursor-pointer rounded-none border-0 border-b border-ink bg-transparent pl-0 pr-5 py-1 text-sm focus:outline-none focus:border-action ${
            value ? 'text-ink' : 'text-ink-subtle'
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-subtle text-sm" />
      </div>
    </div>
  );
}

export interface SubscribeFormPrefill {
  /** US state codes to preselect (e.g. the Packaging Studio's chosen markets). */
  usStates?: string[];
  /** material_category slugs to preselect (e.g. the materials in a studio spec). */
  materials?: string[];
  /** Whole regions to preselect ("FR", "UK"), e.g. the market of a fee bill. */
  regions?: string[];
}

export function SubscribeForm({ prefill }: { prefill?: SubscribeFormPrefill } = {}) {
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topics, setTopics] = useState<string[]>([]);
  // The Producer Check questions (lib/producerProfile), asked here in the same words as the stepper:
  // what you make (streams), where you sell (Regions, below), and how you're set up and why you're
  // asking (role, horizon). Streams expand into the material categories the alert matcher filters on.
  const [streams, setStreams] = useState<Stream[]>([]);
  const [role, setRole] = useState<Role | null>(null);
  const [horizon, setHorizon] = useState<Horizon | null>(null);
  // Material categories that came in from a host page or the saved scope without a matching stream
  // (the Packaging Studio's spec materials, an Explore material filter). Kept and shown, never dropped.
  const [extraMaterials, setExtraMaterials] = useState<string[]>([]);
  const impliedMaterials = streamMaterials(streams);
  const materials = [...impliedMaterials, ...extraMaterials.filter(m => !impliedMaterials.includes(m))];
  const [regionSel, setRegionSel] = useState<Record<string, RegionSel>>(() =>
    Object.fromEntries(
      // Nothing preselected = every region (empty region_scope). Preselecting the US undersold global
      // coverage (revision plan §12 C); a saved scope still prefills below.
      ALL_REGION_CODES.map(code => [code, { included: false, all: true, codes: [] }]),
    ),
  );
  // 'pending' is the normal end state for an emailed sign-up: the row exists but is inactive until
  // the confirmation link is clicked. 'done' is reserved for the (currently Slack-only) case where
  // there's no address to confirm.
  const [status, setStatus] = useState<'idle' | 'submitting' | 'pending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  // Prefill jurisdictions + materials from the reader's saved personalization scope (US states), so
  // "make this mine" → "alert me about exactly this" is one step. Both remain editable below.
  const { ready, scope, saveAndClose } = useScope();
  const [prefilled, setPrefilled] = useState(false);
  useEffect(() => {
    if (prefilled) return;
    // Explicit prefill from the host page (e.g. the Packaging Studio spec) wins over the saved scope.
    if (prefill && ((prefill.usStates?.length ?? 0) > 0 || (prefill.materials?.length ?? 0) > 0
      || (prefill.regions?.length ?? 0) > 0)) {
      for (const r of prefill.regions ?? []) {
        setRegionSel(prev => (prev[r] ? { ...prev, [r]: { included: true, all: true, codes: [] } } : prev));
      }
      if (prefill.usStates?.length) {
        setRegionSel(prev => ({ ...prev, US: { included: true, all: false, codes: prefill.usStates! } }));
      }
      if (prefill.materials?.length) setExtraMaterials(prefill.materials);
      setPrefilled(true);
      return;
    }
    if (ready && (scope.regions.length > 0 || scope.states.length > 0 || scope.materials.length > 0
      || scope.streams.length > 0 || scope.role || scope.horizon)) {
      // Every region the reader follows, not just the US. A scope of "Japan" used to prefill nothing
      // here, so the one reader who had already told us exactly what they cared about got the blank
      // form. US is special only in carrying sub-codes: its states narrow it, every other region is
      // followed whole.
      if (scope.regions.length > 0 || scope.states.length > 0) {
        setRegionSel(prev => {
          // Rebuild rather than patch: a stated scope replaces whatever is selected.
          const next: Record<string, RegionSel> = Object.fromEntries(
            Object.keys(prev).map(code => [code, { included: false, all: true, codes: [] }]),
          );
          for (const r of scope.regions) {
            if (!next[r]) continue;   // a region the subscribe form doesn't offer — skip, don't crash
            next[r] = { included: true, all: true, codes: [] };
          }
          if (scope.states.length > 0) {
            next.US = { included: true, all: false, codes: scope.states };
          }
          return next;
        });
      }
      setStreams(scope.streams);
      const implied = streamMaterials(scope.streams);
      setExtraMaterials(scope.materials.filter(m => !implied.includes(m)));
      setRole(scope.role);
      setHorizon(scope.horizon);
      setPrefilled(true);
    }
  }, [ready, prefilled, scope, prefill]);

  const patchRegion = (r: string, patch: Partial<RegionSel>) =>
    setRegionSel(prev => ({ ...prev, [r]: { ...prev[r], ...patch } }));
  const toggleCode = (r: string, code: string) =>
    setRegionSel(prev => {
      const codes = prev[r].codes;
      return {
        ...prev,
        [r]: { ...prev[r], codes: codes.includes(code) ? codes.filter(c => c !== code) : [...codes, code] },
      };
    });

  // Every tracked jurisdiction in ONE dropdown — US and the EU bloc lead, then the national regions —
  // so Topics / Materials / Jurisdictions fit on a single row. The dropdown works off a flat code
  // list; bridge it to the Record state. Picking the US reveals the state drill-down below the row
  // (US states are the only sub-jurisdiction level we ingest).
  const jurisdictionOptions = [
    ...ANCHOR_REGIONS.map(code => ({ value: code, label: regionLabel(code) })),
    ...OTHER_REGIONS.map(code => ({ value: code, label: regionLabel(code) })),
  ];
  const selectedJurisdictions = ALL_REGION_CODES.filter(c => regionSel[c]?.included);
  const setSelectedJurisdictions = (vals: string[]) =>
    setRegionSel(prev => {
      const next = { ...prev };
      for (const c of ALL_REGION_CODES) next[c] = { ...next[c], included: vals.includes(c) };
      return next;
    });
  const usSel = regionSel['US'];

  function buildRegionScope(): Record<string, string[]> {
    const scopeOut: Record<string, string[]> = {};
    for (const code of ALL_REGION_CODES) {
      const s = regionSel[code];
      if (!s?.included) continue;
      scopeOut[code] = s.all || s.codes.length === 0 ? ['*'] : s.codes;
    }
    return scopeOut;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      const region_scope = buildRegionScope();
      const result = await subscribe({
        email: email.trim(),
        organization: organization.trim() || undefined,
        // Empty region_scope means "every region" — friendliest default for a free digest.
        region_scope,
        instrument_types: topics.length === 0 ? ['ALL'] : topics,
        material_categories: materials.length === 0 ? ['ALL'] : materials,
      });
      // The Producer Check answers have no column on the subscription row; they live on the reader's
      // Scope (account prefs, or /anon-scope for a signed-out visitor), the same record the stepper
      // writes, so the site shows them their own streams and markets first. Only written when one of
      // the questions was answered, and merged, so a blank question never wipes a saved answer.
      if (streams.length > 0 || role || horizon) {
        const formRegions = ALL_REGION_CODES.filter(c => regionSel[c]?.included);
        const formStates = usSel?.included && !usSel.all ? usSel.codes : [];
        saveAndClose({
          ...scope,
          regions: formRegions.length > 0 ? formRegions : scope.regions,
          states: formRegions.length > 0 ? formStates : scope.states,
          streams: streams.length > 0 ? streams : scope.streams,
          materials: materials.length > 0 ? materials : scope.materials,
          role: role ?? scope.role,
          horizon: horizon ?? scope.horizon,
        });
      }
      track('subscribe', {
        topics_count: topics.length,
        materials_count: materials.length,
        streams_count: streams.length,
        // Closed enums from lib/producerProfile, never free text (lib/analytics PII rule).
        role: role ?? 'unanswered',
        horizon: horizon ?? 'unanswered',
        regions_count: Object.keys(region_scope).length,
        has_organization: organization.trim().length > 0,
        // The funnel now has two steps, and only the second one produces a subscriber. Reporting
        // both under one event would make the confirmation drop-off invisible.
        pending_confirmation: result.pending_confirmation,
      });
      setStatus(result.pending_confirmation ? 'pending' : 'done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  // Double opt-in: the sign-up is NOT live yet, so the copy asks for the second step rather than
  // congratulating them on a subscription they don't have. Naming the address is load-bearing here —
  // a typo is the most common reason the confirmation never arrives.
  if (status === 'pending') {
    return (
      <div className="border border-rule bg-surface rounded-lg p-6 text-center space-y-2">
        <p className="text-lg font-semibold text-ink">Check your inbox to confirm.</p>
        <p className="text-ink-muted text-body">
          Confirmation link sent to <span className="text-ink">{email}</span>. Updates start
          once you confirm; nothing else is sent before then.
        </p>
        <p className="text-ink-subtle text-xs">
          If nothing arrives in a few minutes, check spam or{' '}
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="underline hover:text-ink-muted"
          >
            try again
          </button>
          .
        </p>
      </div>
    );
  }

  if (status === 'done') {
    return (
      <div className="border border-rule bg-surface rounded-lg p-6 text-center space-y-2">
        <CheckIcon className="text-3xl mx-auto text-ink-muted" />
        <p className="text-lg font-semibold text-ink">Subscribed.</p>
        <p className="text-ink-muted text-body">
          Updates go to <span className="text-ink">{email}</span> as matching legislation
          moves. Free; unsubscribe anytime.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* The three follow-facets share one row on desktop (stacked on mobile) — each is an
          empty-means-everything dropdown, so the whole subscription reads in a glance instead of
          three stacked blocks. */}
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
        <MultiSelect
          label="Regions"
          values={selectedJurisdictions}
          onChange={setSelectedJurisdictions}
          options={jurisdictionOptions}
          placeholder="All regions"
        />
        <MultiSelect
          label="What you make"
          values={streams}
          onChange={vals => setStreams(vals as Stream[])}
          options={STREAM_KEYS.map(s => ({ value: s, label: STREAMS[s].label }))}
          placeholder="All products"
        />
        <MultiSelect
          label="Topics"
          values={topics}
          onChange={setTopics}
          options={TOPICS.map(t => ({ value: t, label: formatInstrumentType(t) }))}
          placeholder="All topics"
        />
      </div>
      {extraMaterials.length > 0 && (
        <p className="text-ink-muted text-xs">
          Also following: {extraMaterials.map(formatMaterial).join(', ')}.{' '}
          <button
            type="button"
            onClick={() => setExtraMaterials([])}
            className="text-action hover:underline"
          >
            Clear
          </button>
        </p>
      )}

      {/* The rest of the Producer Check: optional, one choice each. They don't narrow the emails;
          they tell us which part of a law applies to you and which updates to lead with. */}
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
        <SingleSelect
          id="subscribe-role"
          label="Your business"
          value={role ?? ''}
          onChange={v => setRole(isRole(v) ? v : null)}
          options={Object.entries(ROLES)}
          placeholder="Optional"
        />
        <SingleSelect
          id="subscribe-horizon"
          label="What you need it for"
          value={horizon ?? ''}
          onChange={v => setHorizon(isHorizon(v) ? v : null)}
          options={Object.entries(HORIZONS)}
          placeholder="Optional"
        />
      </div>
      <p className="text-ink-subtle text-xs">
        Leave a field empty to follow all of it. Your answers also set which laws the site shows you first.
        {regionSel['EU']?.included && ' The EU entry covers EU-wide measures only. Select member states separately.'}
      </p>

      {/* US state drill-down — the one sub-jurisdiction level we ingest, so it opens under the row
          rather than living inside the dropdown. */}
      {usSel?.included && (
        <div className="rounded-md border border-rule p-3">
          <label className="flex items-center gap-2 text-sm text-ink-muted cursor-pointer">
            <input
              type="checkbox"
              checked={usSel.all}
              onChange={e => patchRegion('US', { all: e.target.checked })}
              className="accent-green-accent"
            />
            All U.S. states &amp; D.C.
          </label>
          {!usSel.all && (
            <div className="mt-2">
              <div className="max-h-40 overflow-y-auto rounded-md border border-rule bg-raised p-2 grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-1">
                {subJurisdictions('US').map(([jc, name]) => (
                  <label key={jc} className="flex items-center gap-2 text-sm text-ink-muted cursor-pointer py-0.5">
                    <input
                      type="checkbox"
                      checked={usSel.codes.includes(jc)}
                      onChange={() => toggleCode('US', jc)}
                      className="accent-green-accent shrink-0"
                    />
                    <span className="truncate" title={name}>{name}</span>
                  </label>
                ))}
              </div>
              <p className="text-ink-subtle text-xs mt-1">
                {usSel.codes.length > 0 ? `${usSel.codes.length} selected` : 'Select one or more states.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Email + organization share a row too — two short fields, one line. */}
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="subscribe-email"
            className="font-serif text-ink-subtle font-mono text-xs font-medium uppercase tracking-[0.08em]"
          >
            Email
          </label>
          <input
            id="subscribe-email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="rounded-none border-0 border-b border-ink bg-transparent px-0 py-1 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="subscribe-org"
            className="font-serif text-ink-subtle font-mono text-xs font-medium uppercase tracking-[0.08em]"
          >
            Organization <span className="normal-case tracking-normal text-ink-subtle">(optional)</span>
          </label>
          <input
            id="subscribe-org"
            type="text"
            value={organization}
            onChange={e => setOrganization(e.target.value)}
            placeholder="Company, agency, or association"
            className="rounded-none border-0 border-b border-ink bg-transparent px-0 py-1 text-sm text-ink placeholder-ink-subtle focus:outline-none focus:border-action"
          />
        </div>
      </div>

      {status === 'error' && <p className="text-urgency-high text-body">{error}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2 rounded-lg border border-action bg-action-tint px-5 py-2.5 font-serif text-action font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {status === 'submitting' ? 'Signing you up…' : 'Get free updates'}
      </button>

      {/* The consent statement. Not decoration: an ESP's compliance review asks for the opt-in page
          and expects to see what the subscriber agreed to receive, that leaving is free, and where
          the privacy policy is. Keeping it at the point of submission — rather than only in the
          emails — is what makes this a documented opt-in rather than an address capture. */}
      <p className="text-ink-subtle text-xs leading-relaxed">
        We&apos;ll email you a link to confirm the address — updates only start once you click it.
        By confirming you agree to receive email updates about legislation matching your selections.
        Every email includes an unsubscribe link and you can leave at any time. See our{' '}
        <a href="/privacy" className="underline hover:text-ink-muted">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
