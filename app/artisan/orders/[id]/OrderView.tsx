'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Shell, { useOrders } from '../../Shell';
import { HelpBanner } from '@/components/ui';
import { rupees } from '@/lib/demo';

const steps = ['Order accepted', 'Making', 'Quality check', 'Sent for delivery', 'Delivered'];

export default function OrderView({ id }: { id: string }) {
  const router = useRouter();
  const { list, accept } = useOrders();
  const o = list.find((x) => x.id === id);
  if (!o) return <Shell tabs={false}><h1 className="h1">Order not found</h1><Link className="btn" href="/artisan/home/">Back to my orders</Link></Shell>;
  return (
    <Shell tabs={false}>
      <div className="stack gap-12"><Link className="link" href="/artisan/home/">← Back to my orders</Link><h1 className="h1">{o.name}</h1><span className="meta">{o.code}</span></div>
      <div className="side">
        <div className="stack gap-24">
          <div className="card line stack gap-16" style={{ background: 'var(--white)' }}>
            <h2 className="h4">What to make</h2>
            {o.items.map((i) => <div key={i.what} className="row gap-16"><span className="num ghost">•</span><div className="stack"><strong className="h5">{i.what}</strong>{i.note && <span className="b2">{i.note}</span>}</div></div>)}
            <div className="row between"><span className="muted">Delivery date</span><b>{o.date}</b></div>
          </div>
          {o.status !== 'new' && (
            <div className="card line stack gap-16" style={{ background: 'var(--white)' }}>
              <h2 className="h4">Progress</h2>
              {steps.map((s, i) => <div key={s} className="row gap-16"><span className={'num' + (i <= o.stage ? '' : ' ghost')}>{i < o.stage || o.status === 'done' ? '✓' : i + 1}</span><span className={i === o.stage && o.status !== 'done' ? 'h5 maroon' : 'b1'}>{s}{i === o.stage && o.status !== 'done' ? ' (now)' : ''}</span></div>)}
            </div>
          )}
        </div>
        <div className="stack gap-24">
          {o.status === 'new' ? (
            <div className="card strong stack gap-16">
              <h2 className="h4">Can you take this order?</h2>
              <p className="b1">Riya will call you to agree the design, price and delivery date before work starts.</p>
              <button className="btn block" onClick={() => { accept(o.id); router.push('/artisan/accepted/'); }}>Yes, accept order</button>
              <a className="btn out block" href="tel:+918889444450">Call Riya first</a>
            </div>
          ) : (
            <div className="card stack gap-12">
              <span className="b1 muted">Payment for this order</span><span className="h2">{rupees(o.paid)}</span><span className="b2">paid of {rupees(o.total)}</span>
              <div className="bar"><i style={{ width: `${o.total ? (o.paid / o.total) * 100 : 0}%` }} /></div>
              <Link className="link" href="/artisan/payments/">See all payments →</Link>
            </div>
          )}
          <HelpBanner title="Questions about this order?" text="Call your coordinator." cta="Call Riya" />
        </div>
      </div>
    </Shell>
  );
}
