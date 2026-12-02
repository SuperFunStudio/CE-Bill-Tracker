import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Night Band: tokens.css + the pre-paint script key dark mode on <html data-theme="dark">.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        // DESIGN.md §4 — Source Serif 4 / Source Sans 3 / Source Code Pro via the tokens in tokens.css.
        sans: ['var(--atlas-font-sans)'],
        serif: ['var(--atlas-font-serif)'],
        mono: ['var(--atlas-font-mono)'],
      },
      colors: {
        // DESIGN.md §10 — the design-guide tokens. Use these for all new and migrated work; the
        // legacy names below are removed as components move over. They are plain hex variables, so
        // opacity modifiers (bg-ink/50) do not work on them: use the tint tokens instead.
        bg:             'var(--atlas-bg)',
        surface:        'var(--atlas-surface)',
        raised:         'var(--atlas-raised)',
        rule:           'var(--atlas-rule)',
        control:        'var(--atlas-border-control)',
        ink:            'var(--atlas-ink)',
        'ink-muted':    'var(--atlas-ink-muted)',
        'ink-subtle':   'var(--atlas-ink-subtle)',
        action:         'var(--atlas-action)',
        'action-hover': 'var(--atlas-action-hover)',
        'action-press': 'var(--atlas-action-press)',
        'action-tint':  'var(--atlas-action-tint)',
        'on-action':    'var(--atlas-on-action)',
        enacted:        'var(--atlas-status-enacted)',
        moving:         'var(--atlas-status-moving)',
        deadline:       'var(--atlas-status-deadline)',
        failed:         'var(--atlas-status-failed)',
        technical:      'var(--atlas-cycle-technical)',
        biological:     'var(--atlas-cycle-biological)',
        'cycle-label':  'var(--atlas-cycle-label)',
        rose:           'var(--atlas-rose)',
        'rose-ink':     'var(--atlas-rose-ink)',
        'rose-1':       'var(--atlas-rose-1)',
        'rose-2':       'var(--atlas-rose-2)',
        'rose-3':       'var(--atlas-rose-3)',
        'rose-4':       'var(--atlas-rose-4)',
        'rose-5':       'var(--atlas-rose-5)',
        nodata:         'var(--atlas-nodata)',
        'bg-primary':     'var(--bg-primary)',
        'bg-secondary':   'var(--bg-secondary)',
        'bg-tertiary':    'var(--bg-tertiary)',
        'border-default': 'var(--border-default)',
        'text-primary':   'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted':     'var(--text-muted)',
        // Brand accent (blue in light mode, pink in dark — see globals.css).
        // Defined with the <alpha-value> placeholder so opacity modifiers work.
        'green-accent':   'rgb(var(--green-accent) / <alpha-value>)',
        'green-light':    'rgb(var(--green-light) / <alpha-value>)',
        'green-dark':     'rgb(var(--green-dark) / <alpha-value>)',
        'green-hero':     'rgb(var(--green-hero) / <alpha-value>)',
        // Atlas Circular brand palette (map-inspired categorical accents — see globals.css).
        'atlas-green':  'rgb(var(--atlas-green) / <alpha-value>)',
        'atlas-teal':   'rgb(var(--atlas-teal) / <alpha-value>)',
        'atlas-blue':   'rgb(var(--atlas-blue) / <alpha-value>)',
        'atlas-pink':   'rgb(var(--atlas-pink) / <alpha-value>)',
        'atlas-yellow': 'rgb(var(--atlas-yellow) / <alpha-value>)',
        'atlas-orange': 'rgb(var(--atlas-orange) / <alpha-value>)',
        'atlas-coral':  'rgb(var(--atlas-coral) / <alpha-value>)',
        // Legacy urgency/risk scales on the status tokens (DESIGN.md §3.1): AA in both themes.
        'urgency-high':   'var(--atlas-status-deadline)',
        'urgency-medium': 'var(--atlas-status-moving)',
        'urgency-low':    'var(--atlas-status-failed)',
        'risk-high':      'var(--atlas-status-deadline)',
        'risk-medium':    'var(--atlas-status-moving)',
        'risk-low':       'var(--atlas-status-enacted)',
        // Canonical legislative-stage palette (see theme.css). Use these instead
        // of ad-hoc sky/amber/green so a status reads as one color everywhere.
        'status-introduced': 'var(--status-introduced)',
        'status-committee':  'var(--status-committee)',
        'status-advancing':  'var(--status-advancing)',
        'status-enacted':    'var(--status-enacted)',
        'status-weakens':    'var(--status-weakens)',
        'status-dormant':    'var(--status-dormant)',
      },
      borderRadius: {
        card:  'var(--radius-card)',
        panel: 'var(--radius-panel)',
      },
      boxShadow: {
        pop:   'var(--atlas-shadow-pop)',
        card:  'var(--shadow-card)',
        panel: 'var(--shadow-panel)',
      },
    },
  },
  plugins: [],
};
export default config;
