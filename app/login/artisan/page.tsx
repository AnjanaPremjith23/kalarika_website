'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { HelpBanner } from '@/components/ui';
import LangPill from '@/components/LangPill';
import { save } from '@/lib/store';
import { artisan } from '@/lib/demo';

export default function ArtisanLogin() {
  const router = useRouter();
  const [phone, setPhone] = useState('96582 45876');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [code, setCode] = useState(['', '', '', '']);
  const [keep, setKeep] = useState(true);
  const [err, setErr] = useState('');
  const sendCode = (e: React.FormEvent) => { e.preventDefault(); if (phone.replace(/\D/g, '').length !== 10) return setErr('Please enter your 10-digit mobile number.'); setErr(''); setStep('code'); };
  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1); const c = [...code]; c[i] = d; setCode(c);
    if (d && i < 3) (document.getElementById('d' + (i + 1)) as HTMLInputElement)?.focus();
  };
  const login = (e: React.FormEvent) => { e.preventDefault(); if (code.join('').length !== 4) return setErr('Please enter all 4 digits.'); save('session', { role: 'artisan', name: artisan.name }); router.push('/artisan/home/'); };
  return (
    <>
      <section className="section">
        <div className="wrap stack gap-32" style={{ maxWidth: 600 }}>
          <div className="stack gap-16 center" style={{ alignItems: 'center' }}><LangPill /><h1 className="h1">Log in to your artisan account</h1><p className="intro">See your orders, delivery dates and payments in one place.</p></div>
          <div className="card line stack gap-24 pad-lg" style={{ background: 'var(--white)' }}>
            {step === 'phone' ? (
              <form className="stack gap-20" onSubmit={sendCode} noValidate>
                <h2 className="h3">Enter your mobile number</h2>
                <label className="field big"><span>Your mobile number</span><div className="input-group"><span className="pre">+91</span><input inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel-national" /></div></label>
                <span className="hint">We will send a 4-digit code by SMS. No password needed.</span>
                {err && <p className="error" role="alert">{err}</p>}
                <button className="btn block">Send code</button>
                <div className="row gap-16"><hr className="divider grow" /><span className="meta">or</span><hr className="divider grow" /></div>
                <button type="button" className="btn out block" onClick={() => setStep('code')}>Get the code on a phone call</button>
              </form>
            ) : (
              <form className="stack gap-20" onSubmit={login} noValidate>
                <h2 className="h3">Enter the 4-digit code</h2>
                <div className="row gap-12 wrap-row"><span className="b1 muted">Sent by SMS to +91 {phone}</span><button type="button" className="link" style={{ background: 'none', border: 0 }} onClick={() => setStep('phone')}>Change number</button></div>
                <div className="row gap-16">{code.map((d, i) => <input key={i} id={'d' + i} className="input" inputMode="numeric" aria-label={`Digit ${i + 1}`} value={d} onChange={(e) => setDigit(i, e.target.value)} style={{ width: 80, height: 80, textAlign: 'center', fontSize: 32, fontFamily: 'var(--f-head)' }} />)}</div>
                <span className="hint">Demo: type any 4 digits.</span>
                <div className="row gap-8 b2">Did not get it? <button type="button" className="link" style={{ background: 'none', border: 0 }}>Send again</button> · <button type="button" className="link" style={{ background: 'none', border: 0 }}>Get it on a call</button></div>
                <label className="row gap-12" style={{ cursor: 'pointer' }}><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} style={{ width: 20, height: 20, accentColor: 'var(--p1)' }} /> <span className="b1">Keep me logged in on this phone</span></label>
                {err && <p className="error" role="alert">{err}</p>}
                <button className="btn block">Log in</button>
              </form>
            )}
          </div>
          <Link className="link center" href="/artisan/join/">New to Kalārika? Join as an artisan →</Link>
        </div>
      </section>
      <section className="section tight"><HelpBanner title="Cannot log in?" text="Call us and we will help you get back in." cta="Call us" /></section>
    </>
  );
}
