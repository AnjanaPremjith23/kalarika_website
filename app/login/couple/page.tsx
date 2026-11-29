'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { HelpBanner } from '@/components/ui';
import { save } from '@/lib/store';
import { couple } from '@/lib/demo';

export default function CoupleLogin() {
  const router = useRouter();
  const [email, setEmail] = useState(couple.email);
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  function go(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please enter the email you gave us.');
    if (pw.length < 4) return setErr('Please enter your password.');
    save('session', { role: 'couple', name: couple.names });
    router.push('/dashboard/');
  }
  return (
    <>
      <section className="section">
        <div className="wrap stack gap-32" style={{ maxWidth: 600 }}>
          <h1 className="h1 center">Log in to your wedding</h1>
          <form className="card line stack gap-20 pad-lg" style={{ background: 'var(--white)' }} onSubmit={go} noValidate>
            <p className="b2">Use the login details shared with you by email. <b>Demo:</b> any password works.</p>
            <label className="field"><span>Email</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
            <label className="field"><span>Password</span>
              <div className="input-group" style={{ minHeight: 56 }}><input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /><button type="button" className="link" style={{ background: 'none', border: 0 }} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>
            </label>
            {err && <p className="error" role="alert">{err}</p>}
            <button className="btn block">Log in</button>
            <Link href="/login/forgot/" className="link b2" style={{ alignSelf: 'flex-end' }}>Forgot password?</Link>
          </form>
          <div className="card center stack gap-12" style={{ alignItems: 'center' }}><h2 className="h4">Not a customer yet?</h2><p className="b2">Start planning your dream wedding with us.</p><div className="row gap-12 wrap-row" style={{ justifyContent: 'center' }}><Link className="btn sm" href="/plan-wedding/">Plan your wedding</Link><Link className="btn out sm" href="/contact/">Contact Us</Link></div></div>
        </div>
      </section>
      <section className="section tight"><HelpBanner title="Need help?" text="Can’t find your login details? Our team can help." cta="Contact Support" /></section>
    </>
  );
}
