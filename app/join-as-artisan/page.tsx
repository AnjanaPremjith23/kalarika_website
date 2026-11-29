import Link from 'next/link';
import { CtaBand, Hero } from '@/components/ui';
export const metadata = { title: 'Enroll as an Artisan' };
const steps = [
  ['Share your craft details', 'Tell us about your craft, experience and region, and how to reach you.'],
  ['We get to know you', 'Our team calls you, or visits if you are nearby, to understand your work.'],
  ['Your profile is created', 'We document your work and story. You get your own dashboard to see orders.'],
  ['You receive orders', 'Accept orders that suit your time, with clear dates and fair, on-time payment.'],
];
export default function Join() {
  return (
    <>
      <Hero image="artisan-hero" title="Enroll as an Artisan" text="Join a curated collective that celebrates heritage, pays fairly and turns traditional art into meaningful wedding experiences.">
        <div className="row gap-12 wrap-row"><Link className="btn gold" href="/artisan/join/">Enroll as an Artisan</Link><Link className="btn gold-out" href="/login/artisan/">Already joined? Log in</Link></div>
      </Hero>
      <section className="section">
        <div className="wrap stack gap-32">
          <div className="stack gap-8"><h2 className="h2">Who can enroll with us?</h2><p className="b1 muted">Skilled makers who carry forward traditional art forms.</p></div>
          <div className="grid g3">
            {[['Independent Artisans', 'Craftsmen and craftswomen working from their own workshop or studio.'], ['Artisan Groups', 'Clusters, collectives or family-led craft units working together.'], ['NGO-Referred Artisans', 'Artisans supported by NGOs and social organisations.']].map(([t, d]) => <div key={t} className="card stack gap-8"><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-32">
          <h2 className="h2">Why join Kalārika?</h2>
          <div className="grid g4">{[['Expand your reach', 'Clients who value handmade craft and pay fair prices.'], ['Regular work', 'Orders through the year, not just in the season.'], ['Recognition', 'Your name and story credited in every project.'], ['Fair payment', 'Prices agreed upfront. Paid on time, every time.']].map(([t, d]) => <div key={t} className="card line stack gap-8" style={{ background: 'var(--white)' }}><h3 className="h5 maroon">{t}</h3><p className="b2">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Steps to enroll</h2>
          <div className="grid g2">{steps.map(([t, d], i) => <div key={t} className="card maroon stack gap-12"><span className="h2 gold">0{i + 1}</span><h3 className="h4 cream">{t}</h3><p className="b1" style={{ color: 'var(--p2-l20)' }}>{d}</p></div>)}</div>
          <div className="card soft row between wrap-row gap-16"><div className="stack gap-4"><h3 className="h4">Available in your language</h3><p className="b1 muted">The form works in Hindi, Gujarati, Marathi, Tamil and more. Prefer to talk? Call us and we will fill it with you.</p></div><Link className="btn" href="/artisan/join/">Start now</Link></div>
        </div>
      </section>
      <CtaBand title="Ready to join Kalārika?" text="Collaborate with our design studio, work on premium wedding projects and grow with long-term opportunities." cta="Enroll as an Artisan" href="/artisan/join/" />
    </>
  );
}
