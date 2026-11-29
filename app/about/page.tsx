import Link from 'next/link';
import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
import { processSteps, values } from '@/lib/data';
export const metadata = { title: 'About Kalārika' };

export default function About() {
  return (
    <>
      <Hero image="about-hero" title="What is Kalārika?" text="A wedding design studio that creates culturally rooted and thoughtfully planned celebrations through craft, careful material selection and structured execution." />
      <section className="section">
        <div className="wrap side" style={{ alignItems: 'center' }}>
          <div className="stack gap-16">
            <h2 className="h2">Our Philosophy</h2>
            <p className="intro">At Kalārika, we believe that meaningful design begins with intention. Every celebration is approached with sensitivity to culture, respect for craft, and responsibility toward materials and people.</p>
            <p className="b1 muted">Rather than treating design as surface decoration, we see it as a thoughtful process that connects tradition with contemporary expression. Our philosophy guides how we collaborate, how we create and how we deliver, so every wedding reflects clarity, integrity and care.</p>
          </div>
          <Pic name="about-philosophy" alt="Artisan at work" ratio="4/5" />
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-32">
          <h2 className="h2">Our Values</h2>
          <div className="grid g3">{values.map((v) => <div key={v.title} className="card line stack gap-8" style={{ background: 'var(--white)' }}><h3 className="h4">{v.title}</h3><p className="b1 muted">{v.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Our Process</h2>
          <div className="grid g3">{processSteps.map((s, i) => <div key={s.title} className="card stack gap-12"><span className="num">{i + 1}</span><h3 className="h4">{s.title}</h3><p className="b1 muted">{s.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-16 center" style={{ alignItems: 'center' }}>
          <h2 className="h2">Life at Kalārika</h2>
          <p className="intro" style={{ maxWidth: 760 }}>Life at Kalārika is shaped by collaboration, creativity and cultural depth. We work across design, craft and execution to create meaningful celebrations.</p>
          <div className="row gap-12 wrap-row" style={{ justifyContent: 'center' }}><Link className="btn" href="/careers/">Join us</Link><Link className="btn out" href="/contact/">Collaborate with us</Link></div>
        </div>
      </section>
      <CtaBand title="Want to be part of our journey?" text="Interested in collaborating with Kalārika? Let’s create meaningful experiences together." cta="Contact us" href="/contact/" />
    </>
  );
}
