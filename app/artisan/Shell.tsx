'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Guard from '@/components/Guard';
import { artisan, orders as seed, Order } from '@/lib/demo';
import { remove, useStored } from '@/lib/store';

/** Orders with any changes the artisan made (accepting a new order) applied. */
export function useOrders() {
  const [accepted, setAccepted] = useStored<string[]>('accepted-orders', []);
  const list: Order[] = seed.map((o) => (o.status === 'new' && accepted.includes(o.id) ? { ...o, status: 'making', stage: 1, date: '20 March 2026', deliver: 'Deliver by 20 Mar 2026', total: 60000 } : o));
  const accept = (id: string) => setAccepted([...accepted, id]);
  return { list, accept };
}

const tabs = [['My orders', '/artisan/home/'], ['My payments', '/artisan/payments/']];

export default function Shell({ children, tabs: showTabs = true }: { children: React.ReactNode; tabs?: boolean }) {
  const path = usePathname();
  const router = useRouter();
  return (
    <Guard role="artisan">
      <section className="section">
        <div className="wrap stack gap-32">
          {showTabs && (
            <>
              <div className="row between wrap-row gap-16">
                <div className="stack gap-8"><h1 className="h1">Namaste, {artisan.name.split(' ')[0]} ji</h1><p className="intro">Your orders, delivery dates and payments.</p></div>
                <button className="btn out sm" onClick={() => { remove('session'); router.push('/'); }}>Log out</button>
              </div>
              <nav className="tabs" aria-label="Artisan">{tabs.map(([l, h]) => <Link key={h} href={h} className={path === h ? 'on' : ''}>{l}</Link>)}</nav>
            </>
          )}
          {children}
        </div>
      </section>
    </Guard>
  );
}
