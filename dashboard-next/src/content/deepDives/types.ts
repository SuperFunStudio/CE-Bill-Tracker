// A product deep dive: one product's rules side by side, by material and market. Stored as plain
// blocks so the research doc it starts from converts without a markdown parser in the bundle.

export interface Run {
  t: string;
  /** Bold. */
  b?: 1;
  href?: string;
}

/** One paragraph's inline runs. */
export type Para = Run[];

export type Block =
  | { k: 'h'; level: number; text: string }
  | { k: 'p'; runs: Para }
  | { k: 'list'; ordered: boolean; items: Para[][] }
  | { k: 'table'; rows: { header: boolean; cells: Para[][] }[] }
  | { k: 'figure'; figure: 'timeline' | 'fees' | 'bag-timeline' | 'bag-coverage' | 'bag-thickness' | 'transit-timeline'; caption: string };

export interface DeepDiveMeta {
  slug: string;
  title: string;
  /** Short name for lists and the dashboard ("Single-use cups"). */
  short: string;
  description: string;
  /** YYYY-MM-DD. */
  published: string;
  /** Page language; omitted = English. Drives the frame's words (content/deepDives/i18n.ts). */
  lang?: DeepDiveLang;
  /** A cross-cutting policy briefing rather than a single-product dive: different kicker, no fee-rates notice. */
  kind?: 'briefing';
  /** The same document in another language, linked under the title. */
  alternate?: { slug: string; label: string };
}

export type DeepDiveLang = 'en' | 'es';

export interface DeepDive extends DeepDiveMeta {
  blocks: Block[];
}
