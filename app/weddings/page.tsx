import Link from 'next/link';
import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
import { weddings } from '@/lib/data';
export const metadata = { title: 'Weddings by Kalārika' };
export default function Weddings() {
  return (
    <>
      <Hero image="weddings-hero" title="Weddings by Kalārika" text="Real celebrations designed through craft, culture and thoughtful execution." />
      <section className="section">
        <div className="wrap stack gap-40">
          <h2 className="h2">Real Wedding Stories</h2>
          {weddings.map((w, i) => (
            <article key={w.slug} className="grid g2" style={{ alignItems: 'center', gap: 40 }}>
              <div style={{ order: i % 2 }}><Pic name={w.image} alt={w.title} ratio="4/3" /></div>
              <div className="stack gap-12">
                <h3 className="h3">{w.title}</h3>
                <p className="b1 muted">{w.text}</p>
                <div className="stack gap-4 b2"><span><b>Couple:</b> {w.couple}</span><span><b>Location:</b> {w.location}</span><span><b>Art forms:</b> {w.artForms}</span></div>
                <Link className="btn out sm" style={{ width: 'fit-content' }} href={`/weddings/${w.slug}/`}>Read the full story →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Ready to craft your own story?" text="Answer a few questions and discover a plan crafted around you." cta="Take Questionnaire" href="/plan-wedding/" />
    </>
  );
}
