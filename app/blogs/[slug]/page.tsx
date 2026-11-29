import Link from 'next/link';
import { notFound } from 'next/navigation';
import Crop from '@/components/Crop';
import { blogs } from '@/lib/data';

export function generateStaticParams() { return blogs.map((b) => ({ slug: b.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: blogs.find((b) => b.slug === slug)?.title }; }

// Figma shows these three under "More stories" on the article
const moreDefault = ['threads-that-tell-stories', 'echoes-in-embroidery', 'traditions-that-breathe'];

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = blogs.find((x) => x.slug === slug);
  if (!b) notFound();
  const body = b.body ?? [{ p: b.excerpt }, { p: 'The full story is coming soon. In the meantime, explore our real weddings to see these crafts in place.' }];
  const words = body.reduce((n, x) => n + (x.p ?? '').split(' ').length, 0);
  const mins = b.body ? 6 : Math.max(2, Math.round(words / 200));
  const more = moreDefault.filter((s) => s !== slug).concat(blogs.map((x) => x.slug).filter((s) => s !== slug && !moreDefault.includes(s))).slice(0, 3).map((s) => blogs.find((x) => x.slug === s)!);
  return (
    <div className="ba">
      <div className="ba-head">
        <Link href="/blogs/" className="ba-back">← All stories</Link>
        <span className="ba-chip">{b.category}</span>
        <h1 className="h1 maroon">{b.title}</h1>
        <p className="tagline" style={{ margin: 0, color: 'var(--muted)' }}>{b.dek ?? b.excerpt}</p>
        <span className="meta">By the Kalārika team  ·  {mins} min read</span>
      </div>
      <div className="ba-hero"><img src={`/figma/${b.hero ?? b.image}.jpg`} alt={b.title} /></div>
      <article className="ba-article">
        {body.map((x, i) => x.h ? <h2 key={i} className="h3 maroon">{x.h}</h2>
          : x.quote ? <blockquote key={i} className="ba-quote">“{x.quote}”</blockquote>
          : x.imgs ? <div key={i} className="ba-imgs-wrap"><div className="ba-imgs">
              <Crop className="ba-img" src="/figma/ba-img1.jpg" alt="Guests celebrating at a Sangeet" h={104.25} l={0} t={0} w={100} />
              <Crop className="ba-img" src="/figma/ba-img2.jpg" alt="A weaver at the loom" h={124.65} l={0} t={-11.87} w={100} />
            </div>{x.caption && <p className="ba-caption">{x.caption}</p>}</div>
          : <p key={i} className="intro ink">{x.p}</p>)}
      </article>
      <div className="ba-more">
        <h2 className="h3">More stories</h2>
        <div className="ba-cards">
          {more.map((r) => (
            <Link key={r.slug} href={`/blogs/${r.slug}/`} className="ba-card">
              {r.slug === 'threads-that-tell-stories'
                ? <Crop className="ba-card-img" src="/figma/ba-threads.jpg" alt={r.title} h={218.44} l={-0.03} t={-114.88} w={100.03} />
                : <div className="ba-card-img"><img src={`/figma/${r.image}.jpg`} alt={r.title} /></div>}
              <h3 className="h4 maroon">{r.title}</h3>
              <p className="b2" style={{ color: 'var(--muted)', margin: 0 }}>{r.short ?? r.excerpt}</p>
              <span className="ba-read">Read →</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="ba-help">
        <h2 className="h3">Inspired by these crafts?</h2>
        <p className="b1">Take our questionnaire and see a design direction for your own wedding.</p>
        <Link href="/plan-wedding/" className="btn gold">Take the questionnaire</Link>
      </div>
    </div>
  );
}
