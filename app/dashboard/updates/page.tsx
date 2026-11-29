'use client';
import Link from 'next/link';
import Shell from '../Shell';
import { WhatsApp } from '@/components/ui';
import { couple, updates } from '@/lib/demo';
import { contact } from '@/lib/data';
export default function Updates() {
  return (
    <Shell>
      <h2 className="h3 ink">Latest updates</h2>
      <div className="stack gap-16">
        {updates.map((u) => (
          <div key={u.text} className="card line row gap-20 start" style={{ background: 'var(--white)' }}>
            <span className="num ghost">👤</span>
            <div className="stack gap-8 grow">
              <div className="row gap-12"><span className="chip now">New</span><span className="meta">{u.when}</span></div>
              <p className="h5 ink">{u.text}</p><span className="b2">{u.from}</span>
              {u.cta && (u.href ? <Link className="link" href={u.href}>{u.cta} →</Link> : <span className="link">{u.cta} →</span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="card soft row between wrap-row gap-16">
        <div className="stack gap-4"><strong className="h5">Have a question about an update?</strong><span className="b1 muted">Message {couple.coordinator.split(' ')[0]}, your coordinator.</span></div>
        <div className="row gap-12"><a className="btn out" href={contact.phoneHref}>Call</a><WhatsApp /></div>
      </div>
    </Shell>
  );
}
