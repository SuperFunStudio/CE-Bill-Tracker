'use client';

import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { BillTimelinePoint, BillParams } from '@/lib/types';
import { track } from '@/lib/analytics';
import { formatInstrumentType } from '@/lib/utils';
import { chartAxis, chartGrid, chartTooltip, countAxis, useChartTheme } from '@/lib/charts/theme';
import { BillDrilldownPanel } from './BillDrilldownPanel';
import { ChartDataTable } from '@/components/ui/ChartDataTable';

/**
 * "Shots on goal" timeline — the ONE momentum chart. Enacted is the headline series; the upstream
 * statuses are off by default and can be toggled on to show how many bills it takes moving through
 * the pipeline to land each enacted law.
 *
 * Buckets come from /bills/timeline, keyed by year of status_date (date of the most recent
 * status transition). So a bill counts under its CURRENT status in the year it last moved.
 *
 * DEFAULTS TO PER-YEAR, NOT CUMULATIVE, and that is deliberate. A running total of "laws on the
 * books" is the least defensible reading this corpus supports, for two reasons that both push the
 * same direction — up (counts audited against prod, ce_relevant rows only):
 *   1. 143 enacted rows are AMENDING acts ("…(Amendment) Regulations 2010", "Regulation 733/2014
 *      amending Regulation 1418/2007") — EU 56, UK 52, US 13, AU 12, FR 6. A cumulative line counts
 *      each one as a new law on top of the law it edits. bills.is_amending now marks them.
 *   2. Superseded law never leaves. Only 2 rows corpus-wide carry status='repealed'. A monotonic
 *      line is the wrong shape for a body of law that gets recast.
 * Per-year counts degrade gracefully under both; a cumulative total compounds them and can never
 * correct downward. Cumulative is still available as a toggle, just not the opening claim.
 *
 * This chart also absorbed the old separate "laws in force over time" section, which read the same
 * enacted rows off /bills/laws-in-force keyed on effective_date instead of status_date. Two charts
 * both kickered "laws on the books" disagreed by 6 at 2020 (656 vs 662) with nothing on the page
 * explaining why. Its one advantage — covering foreign regulation that has no legislative pipeline
 * — is moot now that foreign rows carry a backfilled status_date.
 */

interface StatusConfig {
  key: string;
  label: string;
  /** Status color role (DESIGN.md §3.1: four status colors). Stages sharing a role differ by dash. */
  tone: 'enacted' | 'moving' | 'failed';
  /** SVG dash pattern; undefined = solid. */
  dash?: string;
  /** "score" = the goal (enacted); "shot" = upstream pipeline activity. */
  kind: 'score' | 'shot';
}

// Order matters: legend/toggle order and stacking read top→bottom of the funnel.
const STATUS_CONFIG: StatusConfig[] = [
  { key: 'enacted', label: 'Enacted (law)', tone: 'enacted', kind: 'score' },
  { key: 'introduced', label: 'Introduced', tone: 'moving', dash: '2 3', kind: 'shot' },
  { key: 'in_committee', label: 'In committee', tone: 'moving', dash: '6 3', kind: 'shot' },
  { key: 'passed_chamber', label: 'Passed a chamber', tone: 'moving', dash: '10 3 2 3', kind: 'shot' },
  { key: 'passed', label: 'Passed both chambers', tone: 'moving', kind: 'shot' },
  { key: 'vetoed', label: 'Vetoed', tone: 'failed', dash: '6 3', kind: 'shot' },
  { key: 'failed', label: 'Failed / died', tone: 'failed', kind: 'shot' },
];

type Mode = 'cumulative' | 'annual';

export function BillTimelineChart({
  points,
  instrument,
}: {
  points: BillTimelinePoint[];
  instrument?: string;
}) {
  const [mode, setMode] = useState<Mode>('annual');
  // Enacted is the headline; upstream series start hidden so the page opens clean.
  const [visible, setVisible] = useState<Set<string>>(() => new Set(['enacted']));
  const [drillYear, setDrillYear] = useState<number | null>(null);

  const colors = useChartTheme();

  const toneColor = (t: StatusConfig['tone']) =>

    t === 'enacted' ? colors.status.enacted : t === 'moving' ? colors.status.committee : colors.status.dormant;

  // Clicking the chart drills the whole year (the timeline is multi-series, so a single point isn't
  // one status); the panel lists every bill active that year with its own status + source link.
  function openDrill(e: { activeLabel?: string | number } | null) {
    const year = e?.activeLabel != null ? Number(e.activeLabel) : NaN;
    if (!Number.isFinite(year)) return;
    setDrillYear(year);
    track('insights_timeline_drilldown', { year, instrument: instrument ?? 'all' });
  }

  const drillParams: BillParams | null =
    drillYear == null ? null : { ce_relevant: true, instrument_type: instrument, year: drillYear };

  // Build one row per year (gap-filled), with each status as a column, optionally cumulated.
  const { rows, statusesPresent } = useMemo(() => {
    if (points.length === 0) return { rows: [], statusesPresent: new Set<string>() };
    const present = new Set(points.map((p) => p.status));
    const byYear = new Map<number, Record<string, number>>();
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of points) {
      minY = Math.min(minY, p.year);
      maxY = Math.max(maxY, p.year);
      const row = byYear.get(p.year) ?? {};
      row[p.status] = (row[p.status] ?? 0) + p.count;
      byYear.set(p.year, row);
    }
    const running: Record<string, number> = {};
    const out: Array<Record<string, number>> = [];
    for (let y = minY; y <= maxY; y++) {
      const annual = byYear.get(y) ?? {};
      const row: Record<string, number> = { year: y };
      for (const cfg of STATUS_CONFIG) {
        const v = annual[cfg.key] ?? 0;
        running[cfg.key] = (running[cfg.key] ?? 0) + v;
        row[cfg.key] = mode === 'cumulative' ? running[cfg.key] : v;
      }
      out.push(row);
    }
    return { rows: out, statusesPresent: present };
  }, [points, mode]);

  // First year any upstream (non-enacted) status has data. Before this, the only series with data is
  // enacted (reconstructed historically), so upstream lines start mid-axis — without a marker the
  // funnel looks like "more laws than introductions" in early years. Data-driven, so it self-updates.
  const trackingStartYear = useMemo(() => {
    let y = Infinity;
    for (const p of points) if (p.status !== 'enacted') y = Math.min(y, p.year);
    return Number.isFinite(y) ? y : null;
  }, [points]);

  const series = STATUS_CONFIG.filter((c) => statusesPresent.has(c.key));

  // Show the marker only when an upstream series is visible and there are earlier (enacted-only) years.
  const showTrackingStart =
    trackingStartYear != null &&
    rows.length > 0 &&
    (rows[0].year as number) < trackingStartYear &&
    [...visible].some((k) => k !== 'enacted');

  // Right-censoring band over the two most recent years. Enacted counts there are NOT final: a bill
  // introduced this session is still in committee, and converts to enacted later. Without this the
  // trailing dip reads as "circular-economy lawmaking is slowing down" when it mostly means "these
  // bills haven't finished moving" — the current year alone still has 143 in-committee and 123
  // introduced bills outstanding. Only meaningful per-year; a cumulative line hides the effect.
  const openYears = useMemo(() => {
    if (rows.length < 3 || mode !== 'annual') return null;
    const maxY = rows[rows.length - 1].year as number;
    return { from: maxY - 1, to: maxY };
  }, [rows, mode]);

  function toggle(key: string) {
    setVisible((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else {
        next.add(key);
        track('insights_timeline_status_toggle', { status: key, mode });
      }
      return next;
    });
  }

  if (rows.length === 0) {
    return <p className="text-ink-subtle text-sm">No timeline data available yet.</p>;
  }

  return (
    <div className="space-y-4">
      {/* Cumulative vs annual */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="inline-flex rounded-md border border-rule overflow-hidden text-sm">
          {(['annual', 'cumulative'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                track('insights_timeline_mode', { mode: m });
              }}
              className={`px-3 py-1.5 transition-colors ${
                mode === m
                  ? 'bg-action text-on-action'
                  : 'bg-raised text-ink-muted hover:bg-surface'
              }`}
            >
              {m === 'cumulative' ? 'Cumulative' : 'Per year'}
            </button>
          ))}
        </div>
        <p className="text-ink-subtle text-xs">
          {mode === 'cumulative'
            ? 'Running totals — counts amendments as new laws and never removes repealed ones'
            : 'New bills reaching each status that year'}
        </p>
      </div>

      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={rows}
            margin={{ top: 8, right: 12, bottom: 4, left: -8 }}
            onClick={openDrill}
            className="cursor-pointer"
          >
            <CartesianGrid {...chartGrid(colors)} />
            <XAxis dataKey="year" {...chartAxis(colors)} />
            <YAxis {...chartAxis(colors)} {...countAxis} />
            <Tooltip {...chartTooltip} />
            {openYears && (
              <ReferenceArea
                x1={openYears.from}
                x2={openYears.to}
                fill={colors.muted}
                fillOpacity={0.09}
                label={{
                  value: 'still resolving',
                  position: 'insideTop',
                  fontSize: 12,
                  fill: colors.muted,
                }}
              />
            )}
            {showTrackingStart && (
              <ReferenceLine
                x={trackingStartYear!}
                stroke={colors.muted}
                strokeDasharray="4 3"
                label={{
                  value: 'continuous tracking begins',
                  position: 'insideTopLeft',
                  fontSize: 12,
                  fill: colors.muted,
                }}
              />
            )}
            {series
              .filter((c) => visible.has(c.key))
              .map((c) => (
                <Line
                  key={c.key}
                  type="monotone"
                  dataKey={c.key}
                  name={c.label}
                  stroke={toneColor(c.tone)}
                  strokeDasharray={c.dash}
                  strokeWidth={c.kind === 'score' ? 2.5 : 1.75}
                  dot={false}
                  activeDot={{ r: 4 }}
                  isAnimationActive={false}
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <ChartDataTable
        caption={`Bills by year and status (${mode === 'annual' ? 'per year' : 'cumulative'})`}
        columns={[{ key: 'year', label: 'Year' }, ...series.map(c => ({ key: c.key, label: c.label, numeric: true }))]}
        rows={rows}
      />

      {/* Status toggles */}
      <div className="flex flex-wrap gap-2">
        {series.map((c) => {
          const on = visible.has(c.key);
          return (
            <button
              key={c.key}
              onClick={() => toggle(c.key)}
              aria-pressed={on}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3 text-sm transition-colors ${
                on
                  ? 'border-control bg-raised text-ink'
                  : 'border-rule bg-bg text-ink-subtle hover:text-ink'
              }`}
            >
              {/* The legend sample is the series' own line: same color role, same dash. */}
              <svg width="22" height="8" aria-hidden className={on ? '' : 'opacity-50'}>
                <line x1="1" y1="4" x2="21" y2="4" stroke={toneColor(c.tone)} strokeWidth={c.kind === 'score' ? 2.5 : 1.75} strokeDasharray={c.dash} />
              </svg>
              {c.label}
            </button>
          );
        })}
      </div>

      <p className="text-ink-subtle text-xs leading-relaxed">
        Each bill counts once, in the year of its latest status change.{' '}
        <span className="text-ink-muted">Select a year to see its bills, each linked to its source.</span>
      </p>
      <details className="text-ink-subtle text-xs leading-relaxed">
        <summary className="cursor-pointer text-ink-muted hover:text-ink">How to read this chart</summary>
        <p className="mt-1">
        Bills are bucketed by the year of their most recent status change, so each bill counts once,
        under its current status.{' '}
        <span className="text-ink-muted">Read the two halves of this axis separately.</span>{' '}
        Before ~2019 the corpus is enacted law reconstructed from the historical record, and it is
        overwhelmingly non-US regulation (EU, Japan, UK, Poland, France), which has no
        introduced-through-enacted pipeline to record. Continuous bill tracking — and with it every
        upstream status — begins around 2019 and is US-weighted. So the jump in total bills at 2020 is
        mostly a change in what we track, not a change in what legislatures did; the{' '}
        <span className="text-ink-muted">Enacted</span> series is the one measure that spans both
        halves on the same basis.{' '}
        {mode === 'annual' && (
          <>The shaded years are still resolving — bills filed there haven&apos;t finished moving, so
          their enacted counts will rise.{' '}</>
        )}
        These are counts of <span className="text-ink-muted">distinct laws</span>: 114 enacted
        rows are amending acts that edit a law already counted here (&ldquo;(Amendment) Regulations
        2010&rdquo;), and they are left out rather than counted twice — which matters most for the UK
        and EU, who legislate by amendment far more than jurisdictions that re-enact. Most pre-2020
        dates are year-only: the year is derived from the law&apos;s title or identifier, so a measure
        sits in the right year but carries no month or day.
        </p>
      </details>

      <BillDrilldownPanel
        open={drillYear != null}
        onClose={() => setDrillYear(null)}
        title={drillYear != null ? `Bills active in ${drillYear}` : ''}
        subtitle={instrument ? formatInstrumentType(instrument) : 'All instruments'}
        params={drillParams}
        source="timeline"
      />
    </div>
  );
}
