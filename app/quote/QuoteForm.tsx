'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Choice, HelpBanner } from '@/components/ui';
import { packages } from '@/lib/data';
import { submit } from '@/lib/api';
import { load } from '@/lib/store';

export default function QuoteForm() {
  const router = useRouter();
  const pre = useSearchParams().get('package') ?? 'complete-wedding';
  const [f, setF] = useState({ names: '', phone: '', email: '', date: '', place: '', guests: '', pkg: pre, functions: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding'], budget: '', notes: '', contactBy: 'WhatsApp' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const toggle = (v: string) => setF({ ...f, functions: f.functions.includes(v) ? f.functions.filter((x) => x !== v) : [...f.functions, v] });
  const back = packages.find((p) => p.slug === pre);
  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.names || !f.phone || !f.email) return setErr('Please add your names, phone number and email so we can reach you.');
    setBusy(true);
    await submit('quote', { ...f, questionnaire: load('answers', null) });
    router.push('/thanks/quote/');
  }
  return (
    <>
      <section className="section">
        <div className="wrap stack gap-32">
          <div className="stack gap-12">
            {back && <Link className="link" href={`/services/${back.slug}/`}>← Back to package</Link>}
            <h1 className="h1">Get a Quote</h1>
            <p className="intro">Takes about 2 minutes. We reply with a clear price, with no hidden costs.</p>
          </div>
          <div className="side">
            <form className="card line stack gap-24" style={{ background: 'var(--white)' }} onSubmit={go} noValidate>
              <h2 className="h3">Tell us about your wedding</h2>
              <div className="grid g2" style={{ gap: 16 }}>
                <label className="field"><span>Your names *</span><input className="input" value={f.names} onChange={set('names')} placeholder="e.g. Vidhi and Darshan" /></label>
                <label className="field"><span>Phone number *</span><input className="input" value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="+91" /></label>
                <label className="field"><span>Email *</span><input className="input" value={f.email} onChange={set('email')} type="email" /></label>
                <label className="field"><span>Wedding date (roughly is fine)</span><input className="input" value={f.date} onChange={set('date')} placeholder="e.g. March 2027" /></label>
                <label className="field"><span>City or venue</span><input className="input" value={f.place} onChange={set('place')} /></label>
                <label className="field"><span>Number of guests</span><input className="input" value={f.guests} onChange={set('guests')} placeholder="e.g. About 350" /></label>
              </div>
              <fieldset className="stack gap-12" style={{ border: 0, padding: 0, margin: 0 }}><legend className="b1" style={{ fontWeight: 500, marginBottom: 12 }}>Which package are you interested in?</legend>
                <div className="row gap-12 wrap-row">{[...packages.map((p) => [p.slug, p.short]), ['unsure', 'Not sure yet']].map(([v, l]) => <Choice key={v} on={f.pkg === v} label={l} onClick={() => setF({ ...f, pkg: v })} />)}</div></fieldset>
              <fieldset className="stack gap-12" style={{ border: 0, padding: 0, margin: 0 }}><legend className="b1" style={{ fontWeight: 500, marginBottom: 12 }}>Which functions should we design?</legend>
                <div className="row gap-12 wrap-row">{['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'].map((v) => <Choice key={v} multi on={f.functions.includes(v)} label={v} onClick={() => toggle(v)} />)}</div></fieldset>
              <fieldset className="stack gap-12" style={{ border: 0, padding: 0, margin: 0 }}><legend className="b1" style={{ fontWeight: 500, marginBottom: 12 }}>Rough budget</legend>
                <div className="row gap-12 wrap-row">{['Under ₹2 lakh', '₹2–5 lakh', '₹5–10 lakh', 'Above ₹10 lakh'].map((v) => <Choice key={v} on={f.budget === v} label={v} onClick={() => setF({ ...f, budget: v })} />)}</div></fieldset>
              <label className="field"><span>Anything else we should know? (optional)</span><textarea className="input" value={f.notes} onChange={set('notes')} placeholder="Your theme, traditions or ideas…" /></label>
              <fieldset className="stack gap-12" style={{ border: 0, padding: 0, margin: 0 }}><legend className="b1" style={{ fontWeight: 500, marginBottom: 12 }}>How should we contact you?</legend>
                <div className="row gap-12 wrap-row">{['Phone call', 'WhatsApp', 'Email'].map((v) => <Choice key={v} on={f.contactBy === v} label={v} onClick={() => setF({ ...f, contactBy: v })} />)}</div></fieldset>
              {err && <p className="error" role="alert">{err}</p>}
              <button className="btn block" disabled={busy}>{busy ? 'Sending…' : 'Send my quote request'}</button>
            </form>
            <div className="stack gap-20">
              <div className="card stack gap-12"><h2 className="h4">What happens next</h2><ol className="b1" style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}><li>We call you within 24 hours</li><li>A free first chat about your ideas</li><li>A clear quote in 3 to 5 days</li></ol><strong className="maroon">No payment or commitment needed.</strong></div>
              <div className="card line stack gap-8"><h2 className="h5">Took the questionnaire?</h2><p className="b2">Your answers are attached to this request, so you will not need to repeat them.</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section tight"><HelpBanner title="Prefer to talk?" text="Call us every day from 9 AM to 6 PM." cta="Call us" /></section>
    </>
  );
}
