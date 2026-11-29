import Link from 'next/link';
import { notFound } from 'next/navigation';
import Pic from '@/components/Pic';
import { Faqs } from '@/components/ui';
import { packageExtras, packageFaqs, packages } from '@/lib/data';

export function generateStaticParams() { return packages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; return { title: packages.find((p) => p.slug === slug)?.name };
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="hero" style={{ alignItems: 'center' }}>
        <div className="bg"><Pic name={p.image} alt="" style={{ height: '100%', borderRadius: 0 }} /></div>
        <div className="wrap in" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,400px)', gap: 32, alignItems: 'end', padding: '96px 0 64px' }}>
          <div className="stack gap-16"><Link href="/services/" className="gold-link">← All packages</Link><h1 className="h1">{p.name}</h1><p className="tagline" style={{ margin: 0, color: 'var(--p2-l20)' }}>{p.tagline}</p></div>
          <aside className="card stack gap-12" style={{ background: 'var(--white)', color: 'var(--ink)' }}>
            <span className="label">At a glance</span>
            <div><span className="meta">{p.priceLabel}</span><div className="h2">{p.price}</div></div>
            <hr className="divider" />
            {[['Guests', p.guests], ['Events', p.events], ['Includes', p.includes]].map(([k, v]) => <div key={k} className="row gap-16 start"><span className="meta" style={{ width: 80, flex: 'none' }}>{k}</span><span className="b1">{v}</span></div>)}
            <Link href={`/quote/?package=${p.slug}`} className="btn block">Get a Quote</Link>
            <span className="meta">Final pricing depends on guest count, venue and custom elements. No hidden costs.</span>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Package Details</h2>
          <div className="grid g3">{p.details.map((d) => <div key={d.title} className="card stack gap-12"><h3 className="h4">{d.title}</h3><ul className="list-tick b1">{d.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-32">
          <div className="stack gap-8"><h2 className="h2">What’s Included</h2><p className="b1 muted" style={{ maxWidth: 760 }}>{p.intro}</p></div>
          {p.included.map((d) => (
            <div key={d.title} className="card grid" style={{ background: 'var(--white)', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 32, alignItems: 'center' }}>
              <Pic name={d.image} alt={d.title} ratio="16/9" />
              <div className="stack gap-12"><h3 className="h3">{d.title}</h3><ul className="list-tick b1">{d.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Make It Truly Yours</h2>
          <div className="grid g3">{packageExtras.map((e) => <div key={e.title} className="card maroon stack gap-12" style={{ padding: 16 }}><Pic name={e.image} alt={e.title} ratio="4/3" /><h3 className="h5 cream">{e.title}</h3><p className="b2" style={{ color: 'var(--p2-l20)' }}>{e.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap"><div className="card maroon center stack gap-12" style={{ alignItems: 'center', padding: '48px 32px' }}>
          <h2 className="h2 cream">Crafted Within Your Budget</h2><p className="h4 gold">{p.budget}</p><p className="b1" style={{ maxWidth: 620, color: 'var(--p2-l20)' }}>{p.budgetNote}</p>
          <Link className="btn gold" href={`/quote/?package=${p.slug}`}>Get a Quote</Link></div></div>
      </section>
      <section className="section"><div className="narrow stack gap-24"><h2 className="h2">FAQs</h2><Faqs items={packageFaqs} /></div></section>
    </>
  );
}
