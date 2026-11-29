import Link from 'next/link';
import { notFound } from 'next/navigation';
import Crop from '@/components/Crop';
import { Faqs } from '@/components/ui';
import { packageExtras, packageFaqs, packages } from '@/lib/data';

export function generateStaticParams() { return packages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; return { title: packages.find((p) => p.slug === slug)?.name };
}

// Crops taken from the Figma frames (other images fill their box).
const crops: Record<string, [number, number, number, number]> = {
  'pkg-sangeet': [208.66, 0, -62.55, 100],
  'extra-gifts': [144.44, -0.13, -8.68, 100],
};
const icons = ['pd-customise', 'pd-guests', 'pd-events'];

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();
  const img = (name: string, ratio: string, className?: string) => {
    const c = crops[name];
    return <Crop className={className} src={`/figma/${name}.jpg`} ratio={ratio} {...(c ? { h: c[0], l: c[1], t: c[2], w: c[3] } : {})} />;
  };
  return (
    <div>
      <section className="ab-hero pkg-hero">
        <Crop src="/figma/pkg-hero.jpg" style={{ position: 'absolute', inset: 0 }} h={162.41} l={0.03} t={-31.28} w={100} />
        <div className="pkg-hero-in">
          <div className="pkg-hero-text"><h1 className="h1">{p.name}</h1><p className="tagline">{p.tagline}</p></div>
          <aside className="glance">
            <span className="form-label">At a glance</span>
            <div><span className="meta ink">{p.priceLabel}</span><div className="h3">{p.price}</div></div>
            <hr />
            {[['Guests', p.guests], ['Events', p.events], ['Includes', p.includes]].map(([k, v]) => <div key={k} className="glance-row"><span className="meta">{k}</span><span className="b2">{v}</span></div>)}
            <hr />
            <Link href={`/quote/?package=${p.slug}`} className="btn primary block">Get a Quote</Link>
            <span className="meta">Final pricing depends on guest count, venue and custom elements. No hidden costs.</span>
          </aside>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '80px 0 40px' }}>
        <h2 className="h2">Package Details</h2>
        <div className="ac-cards" style={{ gap: 20 }}>
          {p.details.map((d, i) => (
            <div key={d.title} className="pd-card"><img src={`/figma/${icons[i]}.svg`} alt="" width={44} height={44} /><h3 className="h4">{d.title}</h3><ul className="pkg-list b1">{d.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">What’s Included</h2>
        <p className="b1 ink" style={{ maxWidth: 850 }}>{p.intro}</p>
        {p.included.map((d) => (
          <article key={d.title} className="pkg-card">
            {img(d.image, '482/231', 'pkg-img' + (d.image === 'pkg-haldi' ? ' tint' : ''))}
            <div className="pkg-body"><div className="stack gap-16"><h3 className="h4">{d.title}</h3><ul className="pkg-dots b1">{d.items.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
          </article>
        ))}
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Make It Truly Yours</h2>
        <div className="ac-cards" style={{ rowGap: 12 }}>
          {packageExtras.map((e) => <div key={e.title} className="maroon-card">{img(e.image, '338/234')}<h3 className="h4">{e.title}</h3><p className="b1">{e.text}</p></div>)}
        </div>
      </section>

      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="q-banner tall">
          <h2 className="h2">Crafted Within Your Budget</h2>
          <p className="h3" style={{ color: 'var(--p2)' }}>{p.budget}</p>
          <p className="intro">{p.budgetNote}</p>
          <Link href={`/quote/?package=${p.slug}`} className="btn gold">Get a Quote</Link>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0 80px' }}>
        <h2 className="h2">FAQs</h2>
        <Faqs items={packageFaqs} />
      </section>
    </div>
  );
}
