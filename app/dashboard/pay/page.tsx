'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Choice } from '@/components/ui';
import Shell, { usePayments } from '../Shell';
import { couple, rupees } from '@/lib/demo';
import { save } from '@/lib/store';
export default function Pay() {
  const router = useRouter();
  const { paid, setPaid, total, paidSum, next } = usePayments();
  const [method, setMethod] = useState('upi');
  const [upi, setUpi] = useState('');
  const [busy, setBusy] = useState(false);
  if (!next) return <Shell tabs={false}><h1 className="h1">Nothing to pay</h1><Link className="btn" href="/dashboard/">Back to my dashboard</Link></Shell>;
  async function pay(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    save('last-payment', { ...next, method, paidSoFar: paidSum + next!.amount });
    setPaid([...paid, next!.id]);
    router.push('/dashboard/paid/');
  }
  return (
    <Shell tabs={false}>
      <div className="stack gap-12"><Link className="link" href="/dashboard/payments/">← Back to payments</Link><h1 className="h1">Make a payment</h1></div>
      <div className="side">
        <form className="card line stack gap-16" style={{ background: 'var(--white)' }} onSubmit={pay}>
          <h2 className="h3">How would you like to pay?</h2>
          <Choice box on={method === 'upi'} label="UPI" hint="Google Pay, PhonePe, Paytm or any UPI app" onClick={() => setMethod('upi')} />
          <Choice box on={method === 'card'} label="Debit or credit card" hint="Visa, Mastercard, RuPay" onClick={() => setMethod('card')} />
          <Choice box on={method === 'net'} label="Net banking" hint="All major Indian banks" onClick={() => setMethod('net')} />
          {method === 'upi' && <label className="field"><span>Your UPI ID</span><input className="input" value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@bank" /><span className="hint">You will get a request in your UPI app to approve.</span></label>}
          {method !== 'upi' && <p className="b2">You will be taken to your bank’s secure page to finish.</p>}
          <button className="btn block" disabled={busy}>{busy ? 'Processing…' : `Pay ${rupees(next.amount)} securely`}</button>
          <span className="meta">Demo: no real money is taken. A receipt is emailed as soon as a real payment goes through.</span>
        </form>
        <div className="card stack gap-12">
          <span className="b1 muted">You are paying</span><span className="h1">{rupees(next.amount)}</span>
          {[['For', next.title], ['Package', couple.packageName.replace(' Package', '')], ['Due', next.due]].map(([k, v]) => <div key={k} className="row between"><span className="muted">{k}</span><b>{v}</b></div>)}
          <hr className="divider" /><div className="row between"><span className="muted">Left after this</span><b>{rupees(total - paidSum - next.amount)}</b></div>
        </div>
      </div>
    </Shell>
  );
}
