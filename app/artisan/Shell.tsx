'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Guard from '@/components/Guard';
import LangPill from '@/components/LangPill';
import { artisan, orders as seed, Order } from '@/lib/demo';
import { remove, useStored } from '@/lib/store';

/** Orders with any changes the artisan made (accepting or declining a new order) applied. */
export function useOrders() {
  const [accepted, setAccepted] = useStored<string[]>('accepted-orders', []);
  const [declined, setDeclined] = useStored<string[]>('declined-orders', []);
  const list: Order[] = seed
    .filter((o) => !declined.includes(o.id))
    .map((o) => (o.status === 'new' && accepted.includes(o.id) ? { ...o, status: 'making', stage: 1, date: '20 March 2026', deliver: 'Deliver by 20 Mar 2026', total: 60000 } : o));
  const accept = (id: string) => setAccepted([...accepted, id]);
  const decline = (id: string) => setDeclined([...declined, id]);
  return { list, accept, decline };
}

/** Page header from the Figma artisan screens: title, line under it and the language switch. */
export function ArtisanHead({ title, sub, back }: { title: string; sub?: string; back?: boolean }) {
  const router = useRouter();
  return (
    <div className="ad-head">
      <div className="ad-title">
        {back && <Link className="ad-back" href="/artisan/home/">← Back to home</Link>}
        <h1 className="h1">{title}</h1>
        {sub && <p className="intro">{sub}</p>}
      </div>
      <div className="ad-title" style={{ alignItems: 'flex-end' }}>
        <LangPill />
        <button className="ad-out" onClick={() => { remove('session'); router.push('/'); }}>Log out</button>
      </div>
    </div>
  );
}

export function ArtisanHelp({ title, text }: { title: string; text: string }) {
  return (
    <div className="ad-help">
      <div><h3>{title}</h3><p>{text}</p></div>
      <div className="ad-btns">
        <a className="btn out" href={`tel:${artisan.phone.replace(/\s/g, '')}`}>Call {artisan.coordinator.split(' ')[0]}</a>
        <a className="btn" href="https://wa.me/918889444460" target="_blank" rel="noreferrer">Chat on Whatsapp <img src="/figma/whatsapp-gold.svg" alt="" width={18} height={18} /></a>
      </div>
    </div>
  );
}

export default function Shell({ children }: { children: React.ReactNode; tabs?: boolean }) {
  return (
    <Guard role="artisan">
      <section className="ad">{children}</section>
    </Guard>
  );
}
