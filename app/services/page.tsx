import Link from 'next/link';
import Pic from '@/components/Pic';
import { CtaBand, Faqs, Hero } from '@/components/ui';
import { packageFaqs, packages } from '@/lib/data';
export const metadata = { title: 'Our Services' };

export default function Services() {
  return (
    <>
      <Hero image="services-hero" title="Our Services" text="Thoughtfully designed services to make your celebration feel personal, rooted and beautifully crafted." />
      <section className="section">
        <div className="wrap stack gap-32">
          <div className="stack gap-8"><h2 className="h2">Packages</h2><p className="b1 muted">Each package shows its starting price and guest range, so you can compare at a glance.</p></div>
          {packages.map((p) => (
            <article key={p.slug} className="card grid" style={{ gridTemplateColumns: 'minmax(0,380px) minmax(0,1fr)', gap: 32, alignItems: 'center' }}>
              <Pic name={p.image} alt={p.name} ratio="4/3" />
              <div className="stack gap-16">
                <h3 className="h3">{p.name}</h3>
                <div className="grid g3" style={{ gap: 12 }}>
                  {[[p.priceLabel, p.price], ['Guests', p.guests], [p.coverLabel, p.cover]].map(([k, v]) => (
                    <div key={k} className="stack" style={{ background: 'var(--white)', borderRadius: 12, padding: '12px 16px' }}><span className="meta">{k}</span><strong className="h5 maroon">{v}</strong></div>
                  ))}
                </div>
                <ul className="list-tick b1">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <div className="row gap-16 wrap-row"><Link className="btn" href={`/services/${p.slug}/`}>View Package →</Link><Link className="link" href={`/quote/?package=${p.slug}`}>Get a quote</Link></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section band-soft" id="faq"><div className="narrow stack gap-24"><h2 className="h2">FAQs</h2><Faqs items={packageFaqs} /></div></section>
      <CtaBand title="Confused which package to choose?" text="Our questionnaire suggests a design direction and the package that suits it, in about 3 minutes." cta="Take Questionnaire" href="/plan-wedding/" />
    </>
  );
}
