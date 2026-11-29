'use client';
import Link from 'next/link';
import Shell, { usePayments } from '../Shell';
import { Tick } from '@/components/ui';
import { couple, Instalment, rupees } from '@/lib/demo';
import { useStored } from '@/lib/store';
export default function Paid() {
  const [last] = useStored<(Instalment & { method: string; paidSoFar: number }) | null>('last-payment', null);
  const { total, next } = usePayments();
  return (
    <Shell tabs={false}>
      <div className="stack gap-24 center" style={{ alignItems: 'center' }}>
        <Tick /><h1 className="h1">Payment received, thank you!</h1><p className="intro">We have emailed the receipt to {couple.email}.</p>
        {last && (
          <div className="card stack gap-12" style={{ width: 'min(600px, 100%)', textAlign: 'left' }}>
            {[['Amount', rupees(last.amount)], ['Paid by', { upi: 'UPI', card: 'Card', net: 'Net banking' }[last.method] ?? last.method], ['Receipt number', 'KAL-2026-' + String(1000 + last.id)], ['Paid so far', `${rupees(last.paidSoFar)} of ${rupees(total)}`], ['Next payment', next ? `${rupees(next.amount)} on ${next.due}` : 'None, all paid']].map(([k, v]) => <div key={k} className="row between"><span className="muted">{k}</span><b>{v}</b></div>)}
          </div>
        )}
        <div className="row gap-16 wrap-row" style={{ justifyContent: 'center' }}><button className="btn out" onClick={() => window.print()}>Download receipt</button><Link className="btn" href="/dashboard/">Back to my dashboard</Link></div>
      </div>
    </Shell>
  );
}
