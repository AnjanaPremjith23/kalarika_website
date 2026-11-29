'use client';
import Link from 'next/link';
import Shell, { usePayments } from './Shell';
import { couple, currentStage, rupees, stages, updates } from '@/lib/demo';

export default function Overview() {
  const { paidSum, total, next } = usePayments();
  return (
    <Shell>
      <div className="card maroon pad-lg grid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,340px)', gap: 32, alignItems: 'center' }}>
        <div className="stack gap-16">
          <span className="label gold">Where things stand</span>
          <h2 className="h3 cream">Stage {currentStage + 1} of {stages.length}: {stages[currentStage].title}</h2>
          <p className="intro" style={{ color: 'var(--p2-l20)' }}>{stages[currentStage].desc} {stages[currentStage].you}</p>
          <div className="row gap-8">{stages.map((s, i) => <i key={s.title} style={{ flex: 1, height: 10, borderRadius: 10, background: i < currentStage ? 'var(--p2)' : i === currentStage ? 'var(--p2-10)' : 'var(--p1-l10)' }} />)}</div>
          <div className="row gap-24 wrap-row"><span style={{ color: 'var(--p2-l20)' }}>{currentStage} of {stages.length} stages done</span><Link className="gold-link" href="/dashboard/timeline/">See full timeline →</Link></div>
        </div>
        <div className="stack gap-8" style={{ background: 'var(--p1-l10)', borderRadius: 16, padding: 24 }}>
          <span className="label gold">Up next</span><strong className="h5 cream">{stages[currentStage + 1].title}</strong><span className="b2" style={{ color: 'var(--p2-l20)' }}>{stages[currentStage + 1].you}</span>
        </div>
      </div>
      <div className="grid g2">
        {next ? (
          <div className="card strong stack gap-16">
            <div className="row gap-12"><span className="label">Your next step</span><span className="chip due">Due {next.due.replace(/(\d+ )(\w{3})\w*/, '$1$2')}</span></div>
            <h2 className="h4 ink">Pay the next instalment</h2>
            <span className="h1">{rupees(next.amount)}</span>
            <div className="bar"><i style={{ width: `${(paidSum / total) * 100}%` }} /></div>
            <span className="b1 muted">{rupees(paidSum)} of {rupees(total)} paid so far</span>
            <div className="row gap-20 wrap-row"><Link className="btn" href="/dashboard/pay/">Make payment</Link><Link className="link" href="/dashboard/payments/">See payment plan →</Link></div>
          </div>
        ) : (
          <div className="card strong stack gap-12"><span className="label">All paid</span><h2 className="h4">Thank you! Every payment is complete.</h2><Link className="link" href="/dashboard/payments/">See receipts →</Link></div>
        )}
        <div className="stack gap-24">
          <div className="card stack gap-12 grow">
            <div className="row gap-12"><span className="label">Latest update</span><span className="chip now">New</span></div>
            <p className="h5 ink">{updates[0].text}</p>
            <span className="b2">{updates[0].from}</span>
            <Link className="link" href="/dashboard/updates/">See all {updates.length} updates →</Link>
          </div>
          <div className="card line row between gap-16 wrap-row">
            <div className="row gap-12"><span className="num ghost">👤</span><div className="stack"><strong className="h5">{couple.coordinator}</strong><span className="meta">Your coordinator</span></div></div>
            <Link className="btn out sm" href="/contact/">Contact</Link>
          </div>
        </div>
      </div>
      <div className="stack gap-20">
        <div className="row between wrap-row gap-16"><div className="stack gap-8"><h2 className="h3 ink">Your visual direction</h2><p className="b1 muted">Traditional craft, immersive installations and meaningful storytelling.</p></div><Link className="btn out" href="/dashboard/moodboard/">Open moodboard</Link></div>
        <div className="grid g4">{['mb-1', 'mb-4', 'mb-7', 'mb-2'].map((m) => <div key={m} className="mb-thumb crop"><img src={`/figma/${m}.jpg`} alt="Moodboard image" loading="lazy" /></div>)}</div>
      </div>
    </Shell>
  );
}
