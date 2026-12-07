'use client';
// The reader's door (lib/doors), kept apart from the door data so server code can import that.
import { useSyncExternalStore } from 'react';
import type { DoorId } from './doors';

// ── The reader's door ─────────────────────────────────────────────────────────────────────────────
// Kept on this device only for the dev test. If the doors stick, it becomes a scope column
// (anon_scope + account settings) like streams and horizon.
const KEY = 'atlas-door';
const EVENT = 'atlas-door-change';

function read(): DoorId | null {
  if (typeof window === 'undefined') return null;
  const v = window.localStorage.getItem(KEY);
  return v === 'ops' || v === 'policy' || v === 'design' ? v : null;
}

export function setDoor(id: DoorId | null) {
  if (typeof window === 'undefined') return;
  if (id) window.localStorage.setItem(KEY, id);
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}

/** The door this reader chose, or null. Server render (and the static HTML) always sees null. */
export function useDoor(): DoorId | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
