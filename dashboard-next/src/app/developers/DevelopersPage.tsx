'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GazetteHeader } from '@/components/ui/GazetteHeader';
import { RequestAccessModal } from '@/components/access/RequestAccessModal';
import { fetchBillTextCoverage, fetchFeeSummary } from '@/lib/api';
import { track } from '@/lib/analytics';
import { formatCount } from '@/lib/format';

// Developer docs — the public API surface, drafted for the "Developers — build on the data" buyer.
// Read endpoints are open + rate-limited today (no key); write/LLM endpoints (evaluate, ask) are Pro.
// Higher volume and bulk/webhook access are lead-captured via the request modal. Reuse is CC BY 4.0 (/data-license).

// Same env var the rest of the app reads, so the pending api.atlascircular.com cutover is one
// environment change rather than a string edit here that would drift from what the client calls.
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://signalscout-api-36712717703.us-central1.run.app';

// Real ids, verified against prod. A placeholder id here used to 404 (and, before that fix, 500) —
// the first request a developer copies out of our own docs has to succeed.
const EXAMPLE_BILL_ID = 72452; // OR SB-582, Recycling Modernization Act — a densely extracted record.

interface Endpoint {
  method: 'GET' | 'POST';
  path: string;
  desc: string;
  auth?: 'pro'; // undefined = open (rate-limited)
}

const GROUPS: { title: string; blurb: string; endpoints: Endpoint[] }[] = [
  {
    title: 'Bills',
    blurb: 'The core dataset — circular-economy bills across all 50 US states, the EU, and 35+ national jurisdictions, kept current with extracted compliance detail. compliance_details is served in full on the per-bill record, free and unauthenticated; the bulk list omits it.',
    endpoints: [
      { method: 'GET', path: '/bills', desc: 'List / filter bills. Params: ce_relevant, state, region, regions (CSV), tier (bloc | national | state | city), city_states, under, legal_form (CSV), status, instrument_type, material_category, policy_stance, urgency, effective_from, effective_to, limit, offset. under=<code> returns a jurisdiction and everything beneath it (under=DE is German national, state and city law); city_states=true adds cities coded as states or countries (Vienna, Berlin, Seoul, Washington DC) to tier=city; legal_form=policy returns strategies and plans.' },
      { method: 'GET', path: '/jurisdictions', desc: 'The jurisdiction tree: code, name, level, tier, parent_code, bill_count and city_state for every country, state and city. Params: q (name, code or alias, e.g. q=wien), under, level, has_bills, city_states. Use the codes in /bills state= and under=.' },
      { method: 'GET', path: '/bills/{id}', desc: 'One bill in full, including the extracted compliance_details (the 8 dimension envelopes).' },
      { method: 'GET', path: '/bills/search?q=', desc: 'Full-text search over persisted bill text; returns highlighted snippets.' },
      { method: 'GET', path: '/bills/outcomes', desc: 'Documented real-world outcomes attributable to enacted laws (each source-cited).' },
      { method: 'GET', path: '/bills/deadlines/upcoming', desc: 'Upcoming compliance deadlines extracted from enacted laws.' },
    ],
  },
  {
    title: 'Analytics',
    blurb: 'Pre-computed aggregates — the same series behind the Insights dashboards, ready to chart.',
    endpoints: [
      { method: 'GET', path: '/bills/timeline', desc: 'Bill counts per year by status (introduced → enacted). Counts distinct laws: acts that only amend another law are excluded unless include_amending=true. Params: instrument_type, material_category, regions, include_amending.' },
      { method: 'GET', path: '/bills/laws-in-force', desc: 'Enacted law totals per region, by year in force. Excludes amending acts unless include_amending=true.' },
      { method: 'GET', path: '/bills/stance-momentum', desc: 'Per-year counts by policy stance (advances / weakens / neutral).' },
      { method: 'GET', path: '/bills/instrument-material-matrix', desc: 'Coverage heatmap: bill counts per (policy instrument × material).' },
      { method: 'GET', path: '/bills/collection-target-basis', desc: 'How collection targets are measured (weight vs value-recovered vs …), per region.' },
      // /insights/state-gap and /insights/champions were listed here as open endpoints. They are now
      // admin-only (app/api/insights.py): both rest on OpenStates sponsor and vote data backfilled
      // for US states alone, so the analysis isn't finished enough to sell. Documenting an endpoint
      // that answers a developer with 403 is worse than not documenting it — they come back when the
      // coverage is real.
    ],
  },
  {
    title: 'Compliance and regulatory',
    blurb: 'The obligations behind the laws — fees, pathways, federal action, and litigation. Fee data comes in two layers: the amounts a law itself STATES (fee-amounts, cited to the enacting text) and curated per-material rate tables set by agency/PRO rulemaking (fee-schedule).',
    endpoints: [
      { method: 'GET', path: '/compliance/fee-amounts', desc: 'Producer fees a law states — per-tonne / per-unit / flat / %-revenue, each cited to a verbatim excerpt. US-only free; the full 40+ jurisdictions need an API plan.' },
      { method: 'GET', path: '/compliance/fee-amounts/summary', desc: 'Open aggregate: fee coverage counts by jurisdiction, kind, basis, and currency.' },
      { method: 'GET', path: '/compliance/eco-modulation', desc: 'Eco-modulation criteria (design attributes that raise/lower fees) per law, cited. US-only free; full set with an API plan.' },
      { method: 'GET', path: '/compliance/fee-schedule', desc: 'Curated per-material producer-fee rate tables + eco-modulation math (CA SB 54, UK pEPR, Japan) — the runnable rates set by agency/PRO rulemaking, not the statute.' },
      { method: 'GET', path: '/compliance/pathways', desc: 'The primary next-action per enacted law (join this PRO / file this plan).' },
      { method: 'GET', path: '/federal-actions', desc: 'Tracked federal regulatory actions (US).' },
      { method: 'GET', path: '/litigation-cases', desc: 'Circular-economy litigation cases; drill into a case for events.' },
    ],
  },
  {
    title: 'Analysis (AI)',
    blurb: 'Structured judgment over the corpus. These accept a request body and need a free account (Bearer token).',
    endpoints: [
      { method: 'POST', path: '/research/ask', desc: 'Ask a natural-language question over the corpus; returns a cited answer + optional SQL-backed chart.', auth: 'pro' },
      { method: 'POST', path: '/evaluate/bill', desc: 'Score a draft or enacted bill against the regime baseline for its material — where it is strong, where it is thin.', auth: 'pro' },
    ],
  },
];

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-rule bg-surface p-4 text-xs text-ink font-mono leading-relaxed">
      {children}
    </pre>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-xl text-ink border-b border-rule pb-1">{title}</h2>
      {children}
    </section>
  );
}

/** What the corpus actually holds, read live from the two open aggregate endpoints rather than
 *  hardcoded — a stale number on a docs page is worse than no number. Renders nothing until both
 *  land, so a fetch failure degrades to the prose above instead of showing zeroes. */
function CorpusStats() {
  const [stats, setStats] = useState<{ label: string; value: string }[] | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all([fetchBillTextCoverage(), fetchFeeSummary()])
      .then(([coverage, fees]) => {
        if (!live) return;
        setStats([
          { label: 'bills tracked', value: formatCount(coverage.total_bills) },
          { label: 'cited fee rates', value: formatCount(fees.total_rate_entries) },
          { label: 'jurisdictions with fee data', value: String(fees.by_region.length) },
          { label: 'currencies', value: String(fees.by_currency.length) },
        ]);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  if (!stats) return null;
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-lg border border-rule bg-rule">
      {stats.map(s => (
        <div key={s.label} className="bg-surface px-3 py-3 text-center">
          <dt className="font-serif text-xl text-ink">{s.value}</dt>
          <dd className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle mt-0.5 leading-tight">
            {s.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function DevelopersPage() {
  const [modal, setModal] = useState(false);

  function requestAccess() {
    track('cta_click', { plan: 'api', entry_source: 'developers' });
    setModal(true);
  }

  return (
    <div className="page measure py-6 space-y-8">
      <GazetteHeader
        title="Developers"
        subtitle="Circular-economy legislation as structured data"
      />

      <p className="text-ink-muted leading-relaxed">
        Every bill, status, deadline, fee, and AI classification behind Atlas Circular is available
        over a plain REST/JSON API. <strong className="text-ink">Read endpoints are open and
        rate-limited</strong> — no key needed to start. The data is licensed under{' '}
        <Link href="/data-license" className="text-action hover:underline">CC BY 4.0</Link>: use it
        commercially, with credit. For production volume, bulk exports, or webhooks, <button onClick={requestAccess} className="text-action hover:underline">request
        API access</button> — see <Link href="/work-with-us" className="text-action hover:underline">Work with us</Link>.
      </p>

      <CorpusStats />

      <p className="text-ink-muted text-sm leading-relaxed">
        Extracted figures are <strong className="text-ink">grounded</strong>: every fee rate,
        target, and deadline carries a <code className="text-ink-muted">source_excerpt</code> quoting
        the enacting text verbatim, so you can render the citation next to the number instead of asking
        your users to trust a model. Rows we could not tie back to statutory language are flagged rather
        than dropped.
      </p>

      <Section title="Base URL">
        <CodeBlock>{API_BASE}</CodeBlock>
        <p className="text-ink-muted text-sm leading-relaxed">
          Responses are JSON. All endpoints are versionless today; breaking changes will be announced to
          access-holders before they ship.
        </p>
      </Section>

      <Section title="Quickstart">
        <p className="text-ink-muted text-sm">The 25 most recent enacted EPR laws, newest first:</p>
        <CodeBlock>{`curl "${API_BASE}/bills?ce_relevant=true&status=enacted&limit=25"`}</CodeBlock>
        <p className="text-ink-muted text-sm">
          One bill in full — Oregon’s Recycling Modernization Act, with its extracted compliance detail:
        </p>
        <CodeBlock>{`curl "${API_BASE}/bills/${EXAMPLE_BILL_ID}"`}</CodeBlock>
        <p className="text-ink-muted text-sm">
          City law and strategies, worldwide. Find a code with <code className="text-ink-muted">/jurisdictions</code>,
          then ask for everything under it:
        </p>
        <CodeBlock>{`curl "${API_BASE}/jurisdictions?q=vienna"
curl "${API_BASE}/bills?regions=all&tier=city&city_states=true&ce_relevant=true"
curl "${API_BASE}/bills?under=US-CA&tier=city&ce_relevant=true"
curl "${API_BASE}/bills?regions=all&tier=city&city_states=true&legal_form=policy"`}</CodeBlock>
        <p className="text-ink-muted text-sm leading-relaxed rounded-lg border border-rule bg-surface p-3">
          <strong className="text-ink">Note:</strong> list results omit{' '}
          <code className="text-ink-muted">compliance_details</code> by design — the extraction is
          per-bill, and shipping it on every row of a bulk list would make the corpus-wide dataset a
          single call. Fetch it from <code className="text-ink-muted">/bills/{'{id}'}</code>, which is
          free and needs no key. If the field looks missing, you’re reading a list response.
        </p>
      </Section>

      <Section title="Authentication & limits">
        <ul className="space-y-2 text-ink-muted text-sm leading-relaxed list-disc pl-5">
          <li><strong className="text-ink">Read endpoints</strong> need no auth — they are rate-limited per IP. Fine for prototyping, dashboards, and research.</li>
          <li><strong className="text-ink">Analysis endpoints</strong> (<code className="text-ink-muted">POST /evaluate/bill</code>, <code className="text-ink-muted">POST /research/ask</code>) run large-model inference and need a free account. Pass a Bearer token: <code className="text-ink-muted">Authorization: Bearer &lt;token&gt;</code>.</li>
          <li><strong className="text-ink">Production use</strong> — higher rate limits, a stable SLA, and bulk/webhook delivery come with an API plan. Usage-based pricing.</li>
          <li><strong className="text-ink">License</strong> — our classifications and extracted data are <Link href="/data-license" className="text-action hover:underline">CC BY 4.0</Link>. Credit &ldquo;Source: Atlas Circular (atlascircular.com), CC BY 4.0&rdquo;. Quoted source text stays under its publisher&apos;s terms.</li>
        </ul>
      </Section>

      <Section title="Endpoints">
        <div className="space-y-6">
          {GROUPS.map(g => (
            <div key={g.title} className="space-y-2">
              <h3 className="font-serif text-base text-ink">{g.title}</h3>
              <p className="text-ink-subtle text-sm leading-relaxed">{g.blurb}</p>
              <div className="divide-y divide-rule rounded-lg border border-rule">
                {g.endpoints.map(e => (
                  <div key={e.path} className="grid grid-cols-[3rem_1fr] gap-3 px-3 py-2.5">
                    <span className={`text-xs font-mono font-semibold self-start mt-0.5 ${e.method === 'POST' ? 'text-moving' : 'text-ink-muted'}`}>
                      {e.method}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <code className="text-xs text-ink font-mono">{e.path}</code>
                        {e.auth === 'pro' && (
                          <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] rounded bg-surface text-moving px-2 py-0.5">Account</span>
                        )}
                      </div>
                      <p className="text-xs text-ink-muted mt-0.5 leading-snug">{e.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Example response">
        <p className="text-ink-muted text-sm">
          <code className="text-ink-muted">GET /bills/{EXAMPLE_BILL_ID}</code> returns the bill plus its
          extracted compliance envelopes — abridged here, but every field below is verbatim from the live
          response:
        </p>
        <CodeBlock>{`{
  "id": ${EXAMPLE_BILL_ID},
  "region": "US",
  "state": "OR",
  "bill_number": "SB-582",
  "title": "Relating to modernizing Oregon's recycling system.",
  "status": "enacted",
  "instrument_type": "epr",
  "compliance_details": {
    "extraction_version": 5,
    "collection_targets": {
      "status": "present",
      "targets": [
        { "material": "Plastic", "percent": 25, "by_year": "2028", "basis": "material_specific" },
        { "material": "Plastic", "percent": 50, "by_year": "2040", "basis": "material_specific" },
        { "material": "Plastic", "percent": 70, "by_year": "2050", "basis": "material_specific" }
      ],
      "source_excerpt": "It is the goal of the State of Oregon that the statewide recycling rate
                         for plastic be: (A) At least 25 percent by calendar year 2028…"
    },
    "pro_structure": { "status": "present", "model": "competitive_pros", "source_excerpt": "…" },
    "eco_modulation": {
      "status": "present",
      "criteria": ["Post-consumer recycled content", "Product-to-package ratio", "Recyclability"],
      "source_excerpt": "…"
    }
    // …fee_amounts, penalties, recycled_content, bans_restrictions, labeling
  }
}`}</CodeBlock>
        <p className="text-ink-subtle text-xs leading-relaxed">
          Each envelope carries a <code className="text-ink-muted">status</code> of{' '}
          <code className="text-ink-muted">present</code>,{' '}
          <code className="text-ink-muted">absent</code>, or{' '}
          <code className="text-ink-muted">not_applicable</code> — so a dimension a law genuinely
          does not address is distinguishable from one we have not extracted.
        </p>
      </Section>

      <section className="border-t border-rule pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="font-serif text-lg text-ink mb-1">Production access</h3>
          <p className="text-ink-muted text-sm leading-relaxed">
            Tell us your use case and volume — we’ll set you up with an API plan, higher limits, and
            bulk delivery. See <Link href="/work-with-us" className="text-action hover:underline">Work with us</Link>.
          </p>
        </div>
        <button
          onClick={requestAccess}
          className="shrink-0 rounded-lg border border-action bg-action-tint px-5 py-2.5 font-serif text-action font-medium hover:opacity-90 transition-opacity"
        >
          Request API access →
        </button>
      </section>

      {modal && (
        <RequestAccessModal plan="api" planLabel="API" source="developers" onClose={() => setModal(false)} />
      )}
    </div>
  );
}
