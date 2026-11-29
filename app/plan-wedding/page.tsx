import Link from 'next/link';
import Crop from '@/components/Crop';
import PreviousResult from './PreviousResult';
export const metadata = { title: 'Plan Your Wedding' };

const Check = ({ items }: { items: string[] }) => <>{items.map((t) => <div key={t} className="pw-item"><b>✓</b><span>{t}</span></div>)}</>;

export default function PlanWedding() {
  return (
    <div>
      <section className="ab-hero plain">
        <Crop src="/figma/pw-hero.jpg" style={{ position: 'absolute', inset: 0 }} h={148.38} l={0} t={-24.19} w={100} />
        <div className="ab-hero-in" style={{ gap: 16 }}>
          <h1 className="h1" style={{ maxWidth: 507 }}>Not Sure Where to Begin?</h1>
          <p className="tagline">Our design questionnaire asks about your style, venue and guest count, then suggests a design direction for your wedding, with art forms, colours and craft ideas to match.</p>
          <Link href="/plan-wedding/questionnaire/" className="btn" style={{ width: 'fit-content' }}>Start Questionnaire</Link>
          <div className="pw-info"><span>12 questions</span><b>·</b><span>About 3 minutes</span><b>·</b><span>See your results instantly</span></div>
        </div>
      </section>
      <section className="wrap" style={{ padding: '80px 0 40px' }}>
        <div className="stack" style={{ gap: 48 }}>
          <h2 className="h2">How it Works</h2>
          <div className="pw-steps">
            {[['Share Your Preferences', 'Tell us about your aesthetic, venue, scale, and the kind of atmosphere you want your guests to experience.'], ['Receive Your Curated Direction', 'Get a personalised concept outline featuring mood cues, recommended art forms, and signature craft integrations suited to your wedding.'], ['Refine with Our Studio', 'Connect with our design team to transform your outline into a fully customised wedding experience — designed and produced in-house with our artisan collective.']].map(([t, d], i) => (
              <div key={t} className="pw-step"><span className="pw-step-n">Step {i + 1}</span><h3 className="h4 maroon">{t}</h3><p className="b1 ink">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="pw-panel">
          <div className="pw-left">
            <span className="pw-kicker">DESIGN QUESTIONNAIRE</span>
            <h2 className="h2">Discover your wedding’s design direction</h2>
            <p className="pw-lead">Answer 12 short questions and get a personalised concept you can explore, save as a PDF and refine with our studio.</p>
            <div className="stack gap-12">
              <Link href="/plan-wedding/questionnaire/" className="btn gold" style={{ width: 'fit-content' }}>Start Questionnaire</Link>
              <span className="pw-small">12 questions · About 3 minutes · Results instantly</span>
            </div>
          </div>
          <div className="pw-right">
            <div className="pw-box"><h3>You’ll tell us about</h3><Check items={['Your style and the mood you want', 'Your venue and the scale of the wedding', 'The art forms and materials you are drawn to']} /></div>
            <div className="pw-box"><h3>You’ll receive</h3><Check items={['A visual direction with mood cues', 'Recommended art forms and craft integrations', 'A signature installation idea for your venue']} /></div>
          </div>
        </div>
      </section>
      <section className="wrap" style={{ padding: '40px 0 80px' }}>
        <div className="stack" style={{ gap: 48 }}>
          <div className="stack gap-12"><h2 className="h2 ink">Your Previous Results</h2><p className="b1 ink" style={{ margin: 0 }}>Pick up where you left off. Results you have saved while signed in appear here.</p></div>
          <PreviousResult />
        </div>
      </section>
      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="stack" style={{ gap: 48 }}>
          <h2 className="pw-know">Already Know What You Want?</h2>
          <div className="pw-routes">
            {[['Explore our packages', 'Structured offerings built around distinct cultural aesthetics.', '/services/'], ['Browse our gallery', 'See Zardosi, Meenakari, Warli and Rogan work in real weddings.', '/gallery/'], ['Talk to our team', 'Have a venue or a strong idea in mind? Let us refine it.', '/contact/']].map(([t, d, h]) => (
              <Link key={t} href={h} className="pw-route"><strong>{t}  →</strong><span>{d}</span></Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
