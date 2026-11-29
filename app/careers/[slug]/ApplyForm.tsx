'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { submit } from '@/lib/api';
export default function ApplyForm({ job }: { job: string }) {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', resume: '', portfolio: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.type === 'file' ? (e.target.files?.[0]?.name ?? '') : e.target.value });
  async function go(e: React.FormEvent) {
    e.preventDefault();
    if (!f.first || !f.last || !f.phone || !f.email) return setErr('Please fill in all fields marked *.');
    setBusy(true); await submit('career', { job, ...f }); router.push('/thanks/career/');
  }
  return (
    <form className="stack gap-16" onSubmit={go} noValidate>
      <h2 className="h3">Ready to join us?</h2>
      <div className="grid g2" style={{ gap: 16 }}>
        <label className="field"><span>First name *</span><input className="input" onChange={set('first')} /></label>
        <label className="field"><span>Last name *</span><input className="input" onChange={set('last')} /></label>
        <label className="field"><span>Phone number *</span><input className="input" inputMode="tel" onChange={set('phone')} /></label>
        <label className="field"><span>Email *</span><input className="input" type="email" onChange={set('email')} /></label>
        <label className="field"><span>Upload resume</span><input className="input" style={{ paddingTop: 14 }} type="file" accept=".pdf,.doc,.docx" onChange={set('resume')} /></label>
        <label className="field"><span>Upload portfolio</span><input className="input" style={{ paddingTop: 14 }} type="file" accept=".pdf,.zip" onChange={set('portfolio')} /></label>
      </div>
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Submit Application'}</button>
    </form>
  );
}
