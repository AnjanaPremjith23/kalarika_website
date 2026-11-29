'use client';
import Link from 'next/link';
import { useState } from 'react';
import { HelpBanner } from '@/components/ui';
export default function Forgot() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="section">
        <div className="wrap stack gap-32" style={{ maxWidth: 600 }}>
          <h1 className="h1 center">Forgot your password?</h1>
          <div className="card line stack gap-20 pad-lg" style={{ background: 'var(--white)' }}>
            {sent ? (
              <><h2 className="h3">Check your email</h2><p className="b1 muted">If {email} is registered with us, a link to set a new password is on its way.</p><Link className="btn" href="/login/couple/">Back to login</Link></>
            ) : (
              <form className="stack gap-20" onSubmit={(e) => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) setSent(true); }}>
                <h2 className="h3">Reset your password</h2>
                <p className="b1 muted">Enter the email you use with Kalārika. We will send you a link to set a new password.</p>
                <label className="field"><span>Email</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                <button className="btn block">Send reset link</button>
                <Link className="link" href="/login/couple/">← Back to login</Link>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="section tight"><HelpBanner title="Still cannot log in?" text="Call us and your coordinator will help." cta="Contact support" /></section>
    </>
  );
}
