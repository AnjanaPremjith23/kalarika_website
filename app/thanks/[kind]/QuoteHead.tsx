'use client';
import { useEffect, useState } from 'react';
import { load } from '@/lib/store';

type Q = { names?: string; contactBy?: string };
function last(): Q { const all = load<Q[]>('submissions:quote', []); return all[all.length - 1] ?? {}; }

/** Quote sent: greets the couple by the names they typed, as in Figma ("Thank you, Vidhi and Darshan!"). */
export function QuoteTitle() {
  const [n, setN] = useState('');
  useEffect(() => { setN(last().names ?? ''); }, []);
  return <h1 className="h1 maroon">{n ? `Thank you, ${n}!` : 'Thank you!'}</h1>;
}
export function QuoteCallStep() {
  const [m, setM] = useState('');
  useEffect(() => { setM(last().contactBy ?? ''); }, []);
  return <>{m ? `Within 24 hours, on ${m} as you asked.` : 'Within 24 hours, the way you asked.'}</>;
}
