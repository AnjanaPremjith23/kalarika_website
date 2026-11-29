'use client';
import Link from 'next/link';
import Pic from '@/components/Pic';
import { useStored } from '@/lib/store';
import { Answers, computeDirection, labelFor } from '@/lib/questionnaire';
import { packages } from '@/lib/data';

export default function Result() {
  const [answers, , ready] = useStored<Answers | null>('answers', null);
  if (!ready) return <div className="section center muted">Loading…</div>;
  if (!answers || Object.keys(answers).length < 4) return (
    <section className="section"><div className="narrow stack gap-16 center" style={{ alignItems: 'center' }}><h1 className="h2">No answers yet</h1><p className="b1 muted">Take the questionnaire to see your design direction.</p><Link className="btn" href="/plan-wedding/questionnaire/">Start Questionnaire</Link></div></section>
  );
  const d = computeDirection(answers);
  const pkg = packages.find((p) => p.slug === d.packageSlug)!;
  return (
    <>
      <section className="hero">
        <div className="bg"><Pic name={d.image} alt="" style={{ height: '100%', borderRadius: 0 }} /></div>
        <div className="wrap in stack gap-16">
          <span className="label gold">Your design direction</span>
          <h1 className="h1">{d.name}</h1>
          <p className="tagline" style={{ margin: 0, maxWidth: 680, color: 'var(--p2-l20)' }}>{d.summary}</p>
          <div className="row gap-12 wrap-row"><Link className="btn gold" href="/services/">View Packages</Link><Link className="btn gold-out" href="/contact/">Contact Us</Link></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <div className="grid g2" style={{ alignItems: 'center' }}>
            <div className="stack gap-16"><h2 className="h2">Your Visual Direction</h2><p className="intro">{d.visual}</p>
              <div className="stack gap-8"><span className="label">Palette</span><div className="swatch" style={{ maxWidth: 360 }}>{d.palette.map((c) => <i key={c} style={{ background: c }} />)}</div></div>
            </div>
            <div className="grid g2" style={{ gap: 16 }}>{['result-1', 'result-2', 'result-3', 'result-4'].map((r) => <Pic key={r} name={r} alt="Mood image" ratio="1/1" />)}</div>
          </div>
          <h2 className="h2">Recommended Art Integration</h2>
          <div className="grid g2">
            <div className="card stack gap-8"><span className="label">Primary craft</span><h3 className="h4">{d.primary.title}</h3><p className="b1 muted">{d.primary.text}</p><Link className="link" href="/gallery/">View Gallery →</Link></div>
            <div className="card stack gap-8"><span className="label">Supporting craft</span><h3 className="h4">{d.supporting.title}</h3><p className="b1 muted">{d.supporting.text}</p></div>
          </div>
          <div className="card maroon stack gap-8"><span className="label gold">Signature installation suggestion</span><p className="h4 cream" style={{ fontWeight: 400 }}>{d.installation}</p></div>
          <details className="faq"><summary>Your answers</summary><p>{['feel', 'detail', 'artForms', 'palette', 'venue', 'guests'].map((k) => labelFor(k, answers[k])).join(' · ')}. <Link className="link" href="/plan-wedding/questionnaire/">Change answers</Link></p></details>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-24">
          <div className="stack gap-8"><h2 className="h2">Ready to refine this concept?</h2><p className="b1 muted">Choose how you would like to take your wedding concept forward.</p></div>
          <div className="grid g3">
            <div className="card strong stack gap-12" style={{ background: 'var(--white)' }}><span className="label">Recommended next step</span><h3 className="h4">Explore Packages</h3><p className="b1 muted grow">We suggest the <b>{pkg.name}</b>, from {pkg.price}. Compare packages with starting prices and guest ranges.</p><Link className="btn" href={`/services/${pkg.slug}/`}>View this package</Link></div>
            <div className="card line stack gap-12" style={{ background: 'var(--white)' }}><span className="label">Keep a copy</span><h3 className="h4">Download Your Concept</h3><p className="b1 muted grow">Save this page as a PDF with your moodboard direction and craft ideas.</p><button className="btn out" onClick={() => window.print()}>Save as PDF</button></div>
            <div className="card line stack gap-12" style={{ background: 'var(--white)' }}><span className="label">Refine it together</span><h3 className="h4">Talk to Our Team</h3><p className="b1 muted grow">Discuss this concept with a Kalārika planner and shape it to your plans.</p><Link className="btn out" href={`/quote/?package=${pkg.slug}`}>Get a Quote</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
