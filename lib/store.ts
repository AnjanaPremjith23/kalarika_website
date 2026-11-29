'use client';
// Demo storage in the visitor's browser. Every read/write goes through here,
// so swapping to a real database (for example Supabase) only touches this file and lib/api.ts.
import { useEffect, useState } from 'react';

const KEY = 'kalarika:';

export function load<T>(name: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(KEY + name);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function save<T>(name: string, value: T) {
  try { window.localStorage.setItem(KEY + name, JSON.stringify(value)); } catch { /* storage blocked: demo still works for this page */ }
  window.dispatchEvent(new Event('kalarika-store'));
}
export function remove(name: string) {
  try { window.localStorage.removeItem(KEY + name); } catch { /* ignore */ }
  window.dispatchEvent(new Event('kalarika-store'));
}

/** React state that is persisted in the browser and shared between pages. */
export function useStored<T>(name: string, fallback: T): [T, (v: T) => void, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setValue(load(name, fallback));
    setReady(true);
    const on = () => setValue(load(name, fallback));
    window.addEventListener('kalarika-store', on);
    return () => window.removeEventListener('kalarika-store', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);
  return [value, (v: T) => { setValue(v); save(name, v); }, ready];
}

export type Session = { role: 'couple' | 'artisan'; name: string } | null;
export const useSession = () => useStored<Session>('session', null);
