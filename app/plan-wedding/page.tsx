import Link from 'next/link';
import { Hero } from '@/components/ui';
import PreviousResult from './PreviousResult';
export const metadata = { title: 'Plan Your Wedding' };
export default function PlanWedding() {
  return (
    <>
      <Hero image="plan-hero" title="Not sure where to begin?" text="Our design questionnaire asks about your style, venue and guest count, then suggests a design direction for your wedding, with art forms, colours and craft ideas to match.">
        <div className="row gap-24 wrap-row" style={{ color: 'var(--p2)' }}><span>✓ 12 questions</span><span>✓ About 3 minutes</span><span>✓ See your results instantly</span></div>
        <Link href="/plan-wedding/questionnaire/" className="btn gold" style={{ width: 'fit-content' }}>Start Questionnaire</Link>
      </Hero>
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">How it works</h2>
          <div className="grid g3">
            {[['Share your preferences', 'Tell us about your aesthetic, venue, scale and the atmosphere you want.'], ['Receive your curated direction', 'Get a concept with mood cues, recommended art forms and craft ideas.'], ['Refine with our studio', 'Shape it into a fully customised wedding with our design team and artisans.']].map(([t, d], i) => (
              <div key={t} className="card stack gap-12"><span className="label">Step {i + 1}</span><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap side">
          <div className="card maroon stack gap-16 pad-lg">
            <span className="label gold">Design questionnaire</span>
            <h2 className="h2 cream">Discover your wedding’s design direction</h2>
            <p className="b1" style={{ color: 'var(--p2-l20)' }}>Answer 12 short questions and get a personalised concept you can explore and refine with our studio.</p>
            <div className="grid g2" style={{ gap: 24 }}>
              <div className="stack gap-8"><strong className="gold">You’ll tell us about</strong><span>Your style and the mood you want</span><span>Your venue and the scale of the wedding</span><span>The art forms and materials you like</span></div>
              <div className="stack gap-8"><strong className="gold">You’ll receive</strong><span>A visual direction with mood cues</span><span>Recommended art forms and crafts</span><span>A signature installation idea</span></div>
            </div>
            <Link href="/plan-wedding/questionnaire/" className="btn gold" style={{ width: 'fit-content' }}>Start Questionnaire</Link>
          </div>
          <PreviousResult />
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-24">
          <h2 className="h2">Already know what you want?</h2>
          <div className="grid g3">
            {[['Explore our packages →', 'Structured offerings with starting prices and guest ranges.', '/services/'], ['Browse our gallery →', 'See Zardosi, Meenakari, Warli and Rogan work in real weddings.', '/gallery/'], ['Talk to our team →', 'Have a venue or a strong idea in mind? Let us refine it.', '/contact/']].map(([t, d, h]) => (
              <Link key={t} href={h} className="card line stack gap-8"><span className="h5 maroon">{t}</span><span className="b2">{d}</span></Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
