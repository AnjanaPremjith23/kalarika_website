import Link from 'next/link';
import Pic from '@/components/Pic';
import { CtaBand, Faqs, Hero } from '@/components/ui';
import { artForms } from '@/lib/data';
export const metadata = { title: 'Artisan Collective' };

export default function Collective() {
  return (
    <>
      <Hero image="collective-hero" title="Artisan Collective" text="Skilled craft communities whose work forms the foundation of our wedding experiences." />
      <section className="section">
        <div className="wrap side" style={{ alignItems: 'center' }}>
          <div className="stack gap-16">
            <h2 className="h2">Hands that shape our work</h2>
            <p className="b1 muted">Our weddings are shaped by skilled artisans from across India, carrying forward generations of craft knowledge. From Zardosi embroidery to White Metal and Meenakari, and Warli painting, each art form brings its own regional identity.</p>
            <p className="b1 muted">Through close collaboration with our design team, these communities adapt their techniques for contemporary wedding spaces, with fair, long-term partnerships.</p>
          </div>
          <Pic name="collective-hands" alt="Hands embroidering" ratio="4/5" />
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-32">
          <h2 className="h2">Why the collective exists</h2>
          <div className="grid g3">
            {[['Strengthening Artisan Independence', 'Structured opportunities that support stable livelihoods, fair collaboration and long-term growth.'],
              ['Elevating Craft in Contemporary Spaces', 'Traditional art forms placed within modern weddings, so regional crafts are seen and valued at scale.'],
              ['Extending Cultural Relevance', 'Heritage practices in new contexts, so traditions evolve while staying rooted in their origins.']].map(([t, d]) => (
              <div key={t} className="card line stack gap-8" style={{ background: 'var(--white)' }}><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <div className="stack gap-8"><h2 className="h2">Art forms we work with</h2><p className="b1 muted">Our current collaborations. We keep welcoming new crafts and makers into the collective.</p></div>
          <div className="grid g4">{artForms.map((a) => <div key={a.name} className="stack gap-12"><Pic name={a.image} alt={a.name} ratio="1/1" /><h3 className="h5 maroon">{a.name}</h3><p className="b2">{a.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="narrow stack gap-24"><h2 className="h2">FAQs</h2>
          <Faqs items={[{ q: 'Who can join the collective?', a: 'Independent artisans, artisan groups and NGO-referred artisans practising a traditional craft.' }, { q: 'How are artisans paid?', a: 'Prices are agreed before work starts, and payments are made on time, straight to the artisan’s bank account.' }, { q: 'Do I need to speak English?', a: 'No. Our forms, messages and coordinators work in many Indian languages.' }]} />
        </div>
      </section>
      <CtaBand title="Become a part of our growing artisan network" text="Join a collective that celebrates heritage, pays fairly and brings your craft to new celebrations." cta="Enroll as an Artisan" href="/join-as-artisan/" />
    </>
  );
}
