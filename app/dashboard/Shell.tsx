'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Guard from '@/components/Guard';
import { couple, instalments } from '@/lib/demo';
import { remove, useStored } from '@/lib/store';

export function usePayments() {
  const [paid, setPaid] = useStored<number[]>('paid', [1]);
  const total = instalments.reduce((s, i) => s + i.amount, 0);
  const paidSum = instalments.filter((i) => paid.includes(i.id)).reduce((s, i) => s + i.amount, 0);
  const next = instalments.find((i) => !paid.includes(i.id));
  return { paid, setPaid, total, paidSum, next };
}

const tabs = [['Overview', '/dashboard/'], ['Timeline', '/dashboard/timeline/'], ['Payments', '/dashboard/payments/'], ['Updates (3)', '/dashboard/updates/'], ['Moodboard', '/dashboard/moodboard/']];

export default function Shell({ children, tabs: showTabs = true }: { children: React.ReactNode; tabs?: boolean }) {
  const path = usePathname();
  const router = useRouter();
  return (
    <Guard role="couple">
      <section className="section">
        <div className="wrap stack gap-32">
          {showTabs && (
            <>
              <div className="row between wrap-row gap-24">
                <div className="stack gap-8"><h1 className="h1">Welcome back, {couple.names}</h1><p className="intro">{couple.packageName} · <button className="link" style={{ background: 'none', border: 0, padding: 0, fontSize: 15 }} onClick={() => { remove('session'); router.push('/'); }}>Log out</button></p></div>
                <div className="card soft row gap-16" style={{ padding: '18px 28px' }}><span className="h1">{couple.daysToGo}</span><div className="stack"><strong className="h5 maroon">days to go</strong><span className="meta">Wedding on {couple.weddingDate}</span></div></div>
              </div>
              <nav className="tabs" aria-label="Dashboard">{tabs.map(([l, h]) => <Link key={h} href={h} className={path === h ? 'on' : ''}>{l}</Link>)}</nav>
            </>
          )}
          {children}
        </div>
      </section>
    </Guard>
  );
}
