'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { submit } from '@/lib/api';

export default function ContactForm({ compact }: { compact?: boolean }) {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', message: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const words = f.message.trim() ? f.message.trim().split(/\s+/).length : 0;
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.first || !f.phone || !f.email) return setErr('Please fill in your name, phone number and email.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please check your email address.');
    setBusy(true);
    await submit('contact', f);
    router.push('/thanks/contact/');
  }
  return (
    <form className="stack gap-16" onSubmit={onSubmit} noValidate>
      {!compact && <h2 className="h3">Send us a message</h2>}
      <div className="grid g2" style={{ gap: 16 }}>
        <label className="field"><span>First name *</span><input className="input" value={f.first} onChange={set('first')} autoComplete="given-name" /></label>
        <label className="field"><span>Last name</span><input className="input" value={f.last} onChange={set('last')} autoComplete="family-name" /></label>
        <label className="field"><span>Phone number *</span><input className="input" value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
        <label className="field"><span>Email *</span><input className="input" value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
      </div>
      <label className="field"><span>How can we help you?</span><textarea className="input" value={f.message} onChange={set('message')} placeholder="Enter your message…" /></label>
      <span className="hint">{words}/400 words</span>
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Submit Enquiry'}</button>
    </form>
  );
}
