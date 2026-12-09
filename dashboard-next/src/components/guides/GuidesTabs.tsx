'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CompassIcon, PackageIcon } from '@/components/ui/icons';
import { useAuth } from '@/components/auth/AuthContext';
import { isArchivedPath } from '@/lib/doors';

// The two Guides live at their own routes (each keeps its own state — the Design Guide's bill modal,
// the Packaging Studio's hash-encoded spec), so the tabs are Links, not client-toggled panels. That
// keeps every existing deep link (/studio#<spec>, ?bill=…) working while presenting one tabbed surface.
const TABS = [
  { href: '/design-guide', label: 'Design Guide', Icon: CompassIcon, beta: false },
  // Beta: the calculator is sound but the layout is still being reworked — flag it as in-progress
  // rather than present it as finished. Drop `beta` once the Studio redesign lands.
  { href: '/studio', label: 'Packaging Studio', Icon: PackageIcon, beta: true },
] as const;

export function GuidesTabs() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  // Doors layout: the Studio is archived (admin-only), and one tab alone isn't a tab bar.
  const tabs = TABS.filter(t => isAdmin || !isArchivedPath(t.href));
  if (tabs.length < 2) return null;
  return (
    <nav aria-label="Guides" className="flex flex-wrap items-center gap-1.5 border-b border-rule pb-px">
      {tabs.map(({ href, label, Icon, beta }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex min-h-[44px] items-center gap-1.5 border-b-2 px-3.5 font-sans text-[0.9375rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action ${
              active
                ? 'border-action text-ink'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            <Icon className="text-[1rem] shrink-0 opacity-70" />
            <span>{label}</span>
            {beta && (
              <span className="rounded border border-rule px-1.5 py-px font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Beta
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
