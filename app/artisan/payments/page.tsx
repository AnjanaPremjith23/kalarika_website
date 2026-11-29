'use client';
import Shell, { useOrders } from '../Shell';
import { artisan, rupees } from '@/lib/demo';
export default function ArtisanPayments() {
  const { list } = useOrders();
  const withPay = list.filter((o) => o.total > 0);
  const got = withPay.reduce((s, o) => s + o.paid, 0);
  const due = withPay.reduce((s, o) => s + o.total - o.paid, 0);
  return (
    <Shell>
      <div className="grid g2">
        <div className="card stack gap-4"><span className="b1 muted">Money you have received</span><span className="h1">{rupees(got)}</span></div>
        <div className="card stack gap-4"><span className="b1 muted">Money still to come</span><span className="h1 ink">{rupees(due)}</span></div>
      </div>
      <p className="b1">Payments go to your bank account: <b>{artisan.bank}</b></p>
      <div className="stack gap-12">
        {withPay.map((o) => (
          <div key={o.id} className="card line row gap-20 wrap-row" style={{ background: 'var(--white)', padding: '20px 28px' }}>
            <div className="stack grow" style={{ minWidth: 180 }}><strong className="h5">{o.name}</strong><span className="meta">{o.code}</span></div>
            <span className="b1">{rupees(o.paid)} of {rupees(o.total)}</span>
            <span className={'chip ' + (o.paid >= o.total ? 'done' : 'due')}>{o.paid >= o.total ? 'Fully paid' : `${rupees(o.total - o.paid)} to come`}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
}
