'use client';
import { useEffect, useId, useRef } from 'react';
import { LawPreview } from '@/components/law/LawPreview';
import type { BillSummary } from '@/lib/types';

interface BillModalProps {
  bill: BillSummary | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, summary, [tabindex]:not([tabindex="-1"])';

/**
 * The Explore preview dialog (atlas-law-page-spec v0.2 §4): a side panel on desktop, full screen on
 * mobile. Escape closes it, focus stays inside while it is open, and closing returns focus to whatever
 * opened it (the table row).
 */
export function BillModal({ bill, onClose }: BillModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Remember the opener, move focus into the dialog, and give it back on close.
  useEffect(() => {
    if (!bill) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('[aria-label="Close preview"]')?.focus();
    }, 0);
    return () => {
      window.clearTimeout(t);
      openerRef.current?.focus?.();
    };
  }, [bill]);

  // Escape closes; Tab cycles within the dialog.
  useEffect(() => {
    if (!bill) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(el => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [bill, onClose]);

  // Lock page scroll while open.
  useEffect(() => {
    document.body.style.overflow = bill ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bill]);

  if (!bill) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      {/* Dim overlay */}
      <div className="absolute inset-0 bg-black/60" aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 h-[100dvh] w-full overflow-y-auto overscroll-contain bg-raised shadow-xl md:w-[min(44rem,92vw)] md:border-l md:border-rule"
        onClick={e => e.stopPropagation()}
      >
        <LawPreview bill={bill} onClose={onClose} titleId={titleId} />
      </div>
    </div>
  );
}
