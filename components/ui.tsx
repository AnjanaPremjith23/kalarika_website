'use client';
import Link from 'next/link';
import { contact } from '@/lib/data';

export function Choice({ on, multi, label, hint, onClick, box }: { on: boolean; multi?: boolean; label: string; hint?: string; onClick: () => void; box?: boolean }) {
  return (
    <button type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={on} className={'choice' + (on ? ' on' : '') + (box || hint ? ' box' : '')} onClick={onClick}>
      <span className={'mark' + (multi ? ' sq' : '')} aria-hidden />
      <span>{label}{hint && <small>{hint}</small>}</span>
    </button>
  );
}

export function HelpBanner({ title = 'Need help?', text = 'Having trouble filling the form or understanding details?', cta = 'Contact Support', href = contact.phoneHref }: { title?: string; text?: string; cta?: string; href?: string }) {
  return (
    <div className="narrow" style={{ maxWidth: 640 }}>
      <div className="card maroon center stack gap-12" style={{ alignItems: 'center', padding: '36px 32px' }}>
        <h3 className="h3 cream">{title}</h3>
        <p className="b2" style={{ color: 'var(--p2-l20)' }}>{text}</p>
        <a className="btn gold sm" href={href}>📞 {cta}</a>
      </div>
    </div>
  );
}

export function CtaBand({ title, text, cta, href }: { title: string; text: string; cta: string; href: string }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="card maroon center stack gap-16" style={{ alignItems: 'center', padding: '56px 32px' }}>
          <h2 className="h2 cream">{title}</h2>
          <p className="b1" style={{ color: 'var(--p2-l20)', maxWidth: 680 }}>{text}</p>
          <Link className="btn gold" href={href}>{cta}</Link>
        </div>
      </div>
    </section>
  );
}

export function Hero({ image, title, text, children }: { image: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="hero">
      <div className="bg"><div className="pic" style={{ height: '100%' }}><img src={`/images/${image}.jpg`} alt="" onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} /></div></div>
      <div className="wrap in stack gap-16">
        <h1 className="h1" style={{ maxWidth: 760 }}>{title}</h1>
        {text && <p className="tagline" style={{ maxWidth: 640, margin: 0, color: 'var(--p2-l20)' }}>{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function Tick() { return <div className="tick" aria-hidden>✓</div>; }

export function NextSteps({ steps }: { steps: [string, string][] }) {
  return (
    <div className="grid g3">
      {steps.map(([t, d], i) => (
        <div key={t} className="card stack gap-12"><span className="num">{i + 1}</span><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>
      ))}
    </div>
  );
}

export function WhatsApp({ label = 'Chat on WhatsApp', className = 'btn' }: { label?: string; className?: string }) {
  return <a className={className} href={contact.whatsappHref} target="_blank" rel="noreferrer">{label} ↗</a>;
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return <div className="faq-list">{items.map((f) => <details key={f.q} className="faq"><summary><span>{f.q}</span><img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} /></summary><p>{f.a}</p></details>)}</div>;
}
