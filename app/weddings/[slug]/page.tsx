import Link from 'next/link';
import { notFound } from 'next/navigation';
import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
import { weddings } from '@/lib/data';

export function generateStaticParams() { return weddings.map((w) => ({ slug: w.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: weddings.find((w) => w.slug === slug)?.title }; }

export default async function WeddingStory({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = weddings.find((x) => x.slug === slug);
  if (!w) notFound();
  const others = weddings.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <Hero image={w.image} title={w.title} text={`${w.couple} · ${w.location}`} />
      <section className="section">
        <div className="narrow stack gap-24">
          <p className="intro">{w.text}</p>
          <div className="card stack gap-8"><span><b>Couple:</b> {w.couple}</span><span><b>Location:</b> {w.location}</span><span><b>Art forms:</b> {w.artForms}</span></div>
          <h2 className="h3">The couple’s vision</h2>
          <p className="b1 muted">The couple wanted a celebration that felt culturally rich yet refined, with traditional craftsmanship, immersive installations and storytelling woven into every detail.</p>
          <div className="grid g2"><Pic name={`${w.image}-2`} alt="Décor detail" ratio="4/5" /><Pic name={`${w.image}-3`} alt="Ceremony space" ratio="4/5" /></div>
          <blockquote className="quote">“Kalārika transformed our ideas into a celebration that felt personal, elegant and rooted in tradition. The artisans’ work made our wedding unforgettable.”</blockquote>
          <h2 className="h3">Sustainability and artisan impact</h2>
          <div className="grid g2">
            {[['Reusable structures', 'Metal frameworks were designed modularly for future events.'], ['Low-waste textile planning', 'Embroidery panels were measured and pre-cut to minimise waste.'], ['Local artisan sourcing', 'Production stayed in the region to reduce transport impact.'], ['Fair compensation', 'Artisans were contracted at rates above standard market pricing.']].map(([t, d]) => (
              <div key={t} className="card stack gap-8"><h3 className="h5 maroon">{t}</h3><p className="b2">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-24"><h2 className="h2">Similar Stories</h2>
          <div className="grid g3">{others.map((o) => <Link key={o.slug} href={`/weddings/${o.slug}/`} className="stack gap-12"><Pic name={o.image} alt={o.title} ratio="4/3" /><span className="h5 maroon">{o.title}</span><span className="meta">{o.location}</span></Link>)}</div>
        </div>
      </section>
      <CtaBand title="Already have a direction for your wedding?" text="Tell us about your plans and get a clear quote." cta="Get a Quote" href="/quote/" />
    </>
  );
}
