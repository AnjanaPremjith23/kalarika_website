'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  const Opt = ({ on, multi, label, onClick }: { on: boolean; multi?: boolean; label: string; onClick: () => void }) => (
    <button type="button" className={'qt-opt' + (on ? ' on' : '')} onClick={onClick} aria-pressed={on}>
      {multi ? (on ? <img src="/figma/check-on.svg" alt="" width={20} height={20} /> : <span className="q-box" />) : <img src={on ? '/figma/radio-on.svg' : '/figma/radio-off.svg'} alt="" width={20} height={20} />}
      {label}
    </button>
  );
  const pkgOpts: [string, string][] = [['complete-wedding', 'Complete Wedding'], ['artisan-experience', 'Artisan Experience'], ['function-wise', 'Event / Function Wise'], ['custom', 'Custom'], ['unsure', 'Not sure yet']];
  return (
    <>
      <section className="qt">
        <div className="qt-head">
          <Link className="qt-back" href={back ? `/services/${back.slug}/` : '/services/'}>← Back to package</Link>
          <h1 className="h1">Get a Quote</h1>
          <p className="intro muted">Takes about 2 minutes. We reply with a clear price, with no hidden costs.</p>
        </div>
        <div className="qt-body">
          <form className="qt-form" onSubmit={go} noValidate>
            <h2 className="h3 maroon">Tell us about your wedding</h2>
            <div className="qt-grid">
              <label className="qt-field"><span>Your names</span><input value={f.names} onChange={set('names')} placeholder="e.g. Vidhi and Darshan" /></label>
              <label className="qt-field"><span>Phone number</span><input value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="+91 98765 43210" /></label>
              <label className="qt-field"><span>Email</span><input value={f.email} onChange={set('email')} type="email" placeholder="you@example.com" /></label>
              <label className="qt-field"><span>Wedding date (roughly is fine)</span><input value={f.date} onChange={set('date')} placeholder="e.g. March 2027" /></label>
              <label className="qt-field"><span>City or venue</span><input value={f.place} onChange={set('place')} placeholder="e.g. Udaipur, Rajasthan" /></label>
              <label className="qt-field"><span>Number of guests</span><input value={f.guests} onChange={set('guests')} placeholder="e.g. About 350" /></label>
            </div>
            <div className="qt-group"><span className="qt-label">Which package are you interested in?</span>
              <div className="qt-opts">{pkgOpts.map(([v, l]) => <Opt key={v} on={f.pkg === v} label={l} onClick={() => setF({ ...f, pkg: v })} />)}</div></div>
            <div className="qt-group"><span className="qt-label">Which functions should we design?</span>
              <div className="qt-opts">{['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'].map((v) => <Opt key={v} multi on={f.functions.includes(v)} label={v} onClick={() => toggle(v)} />)}</div></div>
            <div className="qt-group"><span className="qt-label">Rough budget</span>
              <div className="qt-opts">{['Under ₹2 lakh', '₹2–5 lakh', '₹5–10 lakh', 'Above ₹10 lakh'].map((v) => <Opt key={v} on={f.budget === v} label={v} onClick={() => setF({ ...f, budget: v })} />)}</div></div>
            <label className="qt-field"><span>Anything else we should know? (optional)</span><textarea value={f.notes} onChange={set('notes')} placeholder="Your theme, traditions or ideas…" /></label>
            <div className="qt-group"><span className="qt-label">How should we contact you?</span>
              <div className="qt-opts">{['Phone call', 'WhatsApp', 'Email'].map((v) => <Opt key={v} on={f.contactBy === v} label={v} onClick={() => setF({ ...f, contactBy: v })} />)}</div></div>
            {err && <p className="error" role="alert">{err}</p>}
            <button className="btn qt-send" disabled={busy}>{busy ? 'Sending…' : 'Send my quote request'}</button>
          </form>
          <aside className="qt-side">
            <div className="qt-next">
              <h2 className="qt-next-t">What happens next</h2>
              <p>1.&nbsp;&nbsp;We call you within 24 hours</p>
              <p>2.&nbsp;&nbsp;A free first chat about your ideas</p>
              <p>3.&nbsp;&nbsp;A clear quote in 3 to 5 days</p>
              <strong>No payment or commitment needed.</strong>
            </div>
            <div className="qt-took">
              <h2 className="h5">Took the questionnaire?</h2>
              <p>Your answers are attached to this request, so you will not need to repeat them.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="qt-talk-wrap">
        <div className="qt-talk">
          <h2>Prefer to talk?</h2>
          <p>Call us on +91 08784 65378, every day from 9 AM to 6 PM.</p>
          <a className="btn gold" href="tel:+910878465378"><img src="/figma/phone-maroon.svg" alt="" width={24} height={24} />Call us</a>
        </div>
      </section>
    </>
  );
}
