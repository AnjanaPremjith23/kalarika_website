'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { submit } from '@/lib/api';

export default function ContactPageForm() {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', message: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const words = f.message.trim() ? f.message.trim().split(/\s+/).length : 0;
  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.first || !f.last || !f.phone || !f.email) return setErr('Please fill in all the fields marked *.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please check your email address.');
    if (words > 400) return setErr('Please keep your message under 400 words.');
    setBusy(true); await submit('contact', f); router.push('/thanks/contact/');
  }
  return (
    <form className="ct-form" onSubmit={go} noValidate>
      <div className="ct-grid">
        <label><span className="form-label ink">First Name *</span><input value={f.first} onChange={set('first')} autoComplete="given-name" /></label>
        <label><span className="form-label ink">Phone number *</span><input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
        <label><span className="form-label ink">Last Name *</span><input value={f.last} onChange={set('last')} autoComplete="family-name" /></label>
        <label><span className="form-label ink">Email *</span><input value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
      </div>
      <label className="ct-msg-l"><span className="form-label ink">How can we help you ?</span>
        <div className="ct-msg"><textarea value={f.message} onChange={set('message')} placeholder="Enter your message..." /><small>{words}/400 words</small></div>
      </label>
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Submit Enquiry'}</button>
    </form>
  );
}
