'use client';
import Link from 'next/link';
import Shell, { usePayments } from '../Shell';
import { instalments, rupees } from '@/lib/demo';
export default function Payments() {
  const { paid, paidSum, total, next } = usePayments();
  return (
    <Shell>
      <div className="grid g3">
        {[['Total', total], ['Paid', paidSum], ['Left to pay', total - paidSum]].map(([k, v]) => <div key={k} className="card stack gap-4"><span className="b1 muted">{k}</span><span className={'h2' + (k === 'Paid' ? '' : ' ink')}>{rupees(v as number)}</span></div>)}
      </div>
      <div className="stack gap-8"><div className="bar"><i style={{ width: `${(paidSum / total) * 100}%` }} /></div><strong className="maroon">{Math.round((paidSum / total) * 100)}% paid</strong></div>
      <div className="stack gap-8"><h2 className="h3 ink">Your payment plan</h2><p className="b1 muted">Five payments, spread across the planning. We remind you a week before each one.</p></div>
      <div className="stack gap-12">
        {instalments.map((p) => {
          const isPaid = paid.includes(p.id); const isNext = next?.id === p.id;
          return (
            <div key={p.id} className={'card row gap-20 wrap-row' + (isNext ? ' strong' : ' line')} style={{ background: isNext ? 'var(--p2-l20)' : 'var(--white)', padding: '20px 28px' }}>
              <span className={'num' + (isPaid ? '' : ' ghost')} style={isPaid ? {} : { color: 'var(--p1)' }}>{isPaid ? '✓' : p.id}</span>
              <div className="stack grow" style={{ minWidth: 160 }}><strong className="h5">{p.title}</strong><span className="b2">{isPaid ? `Paid on ${p.paidOn ?? 'today'}` : `Due ${p.due}`}</span></div>
              <strong className="h4" style={{ minWidth: 130 }}>{rupees(p.amount)}</strong>
              <span className={'chip ' + (isPaid ? 'done' : isNext ? 'due' : 'next')} style={{ minWidth: 90, justifyContent: 'center' }}>{isPaid ? 'Paid' : isNext ? 'Due now' : 'Later'}</span>
              <div style={{ minWidth: 150, textAlign: 'right' }}>{isPaid ? <button className="link" style={{ background: 'none', border: 0 }} onClick={() => window.print()}>Download receipt</button> : isNext ? <Link className="btn sm" href="/dashboard/pay/">Make payment</Link> : null}</div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
