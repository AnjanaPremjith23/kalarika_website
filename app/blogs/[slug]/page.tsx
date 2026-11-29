import Link from 'next/link';
import { notFound } from 'next/navigation';
import Pic from '@/components/Pic';
import { HelpBanner } from '@/components/ui';
import { blogs } from '@/lib/data';

export function generateStaticParams() { return blogs.map((b) => ({ slug: b.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: blogs.find((b) => b.slug === slug)?.title }; }

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  if (!b) notFound();
  const body = b.body ?? [{ p: b.excerpt }, { p: 'The full story is coming soon. In the meantime, explore our real weddings to see these crafts in place.' }];
  const related = blogs.filter((x) => x.slug !== slug && x.category === b.category).concat(blogs.filter((x) => x.category !== b.category)).slice(0, 3);
  return (
    <>
      <section className="section tight">
        <div className="narrow stack gap-16">
          <Link href="/blogs/" className="link">← All stories</Link>
          <span className="chip soft" style={{ width: 'fit-content' }}>{b.category}</span>
          <h1 className="h1">{b.title}</h1>
          <p className="tagline muted" style={{ margin: 0 }}>{b.excerpt}</p>
          <span className="meta">By the Kalārika team · {Math.max(2, body.length)} min read</span>
        </div>
        <div className="wrap" style={{ marginTop: 32 }}><Pic name={b.image} alt={b.title} ratio="15/7" style={{ borderRadius: 20 }} /></div>
        <article className="narrow stack gap-20" style={{ marginTop: 40 }}>
          {body.map((x, i) => x.h ? <h2 key={i} className="h3">{x.h}</h2> : x.quote ? <blockquote key={i} className="quote">“{x.quote}”</blockquote> : <p key={i} className="intro ink">{x.p}</p>)}
        </article>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-24"><h2 className="h3">More stories</h2>
          <div className="grid g3">{related.map((r) => <Link key={r.slug} href={`/blogs/${r.slug}/`} className="card stack gap-12" style={{ padding: 16, background: 'var(--white)' }}><Pic name={r.image} alt={r.title} ratio="3/2" /><h3 className="h5 maroon">{r.title}</h3><p className="b2">{r.excerpt}</p></Link>)}</div>
        </div>
      </section>
      <section className="section"><HelpBanner title="Inspired by these crafts?" text="Take our questionnaire and see a design direction for your own wedding." cta="Take the questionnaire" href="/plan-wedding/" /></section>
    </>
  );
}
