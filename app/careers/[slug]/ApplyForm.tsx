'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { submit } from '@/lib/api';

const Upload = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 16V7.85l-2.6 2.6L7 9l5-5 5 5-1.4 1.45-2.6-2.6V16h-2Zm-5 4q-.825 0-1.413-.588T4 18v-3h2v3h12v-3h2v3q0 .825-.588 1.413T18 20H6Z" /></svg>;

export default function ApplyForm({ job }: { job: string }) {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', resume: '', portfolio: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.type === 'file' ? (e.target.files?.[0]?.name ?? '') : e.target.value });
  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.first || !f.last || !f.phone || !f.email) return setErr('Please fill in all the fields marked *.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please check your email address.');
    setBusy(true); await submit('career', { job, ...f }); router.push('/thanks/career/');
  }
  return (
    <form className="apply-form" onSubmit={go} noValidate>
      <h2 className="h3 maroon">Ready to join us?</h2>
      <div className="apply-fields">
        <div className="apply-two">
          <label><span className="form-label ink">First Name *</span><input value={f.first} onChange={set('first')} autoComplete="given-name" /></label>
          <label><span className="form-label ink">Last Name *</span><input value={f.last} onChange={set('last')} autoComplete="family-name" /></label>
        </div>
        <div className="apply-two">
          <label><span className="form-label ink">Phone number *</span><input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
          <label><span className="form-label ink">Email <span className="maroon">*</span></span><input value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
        </div>
        <div className="apply-uploads">
          <label className="upload-btn"><Upload />{f.resume || 'Upload Resume'}<input type="file" accept=".pdf,.doc,.docx" onChange={set('resume')} hidden /></label>
          <label className="upload-btn"><Upload />{f.portfolio || 'Upload Portfolio'}<input type="file" accept=".pdf,.zip" onChange={set('portfolio')} hidden /></label>
        </div>
        {err && <p className="error" role="alert">{err}</p>}
      </div>
      <button className="btn" disabled={busy} style={{ minHeight: 60 }}>{busy ? 'Sending…' : 'Submit Application'}</button>
    </form>
  );
}
