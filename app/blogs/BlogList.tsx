'use client';
import Link from 'next/link';
import { useState } from 'react';
import Crop from '@/components/Crop';
import { blogCategories, blogs } from '@/lib/data';

// Image crops from the Figma cards: [h, l, t] in percent (w is 100)
const crops: Record<string, [number, number, number]> = {
  'blog-hands': [145.73, 0, -45.67], 'blog-skill': [145.73, 0, -34.13], 'blog-workshop': [145.73, 0.1, 0.09],
  'blog-celebrations': [145.73, 0.2, -33.32], 'blog-heritage': [145.73, 0.29, -34.11],
};

// Card order in the Figma grid
const order = ['threads-that-tell-stories', 'crafting-cultural-memory', 'echoes-in-embroidery', 'hands-of-heritage', 'stories-behind-skill', 'from-workshop-to-wedding', 'traditions-that-breathe', 'rituals-in-art', 'preserving-living-legacies', 'crafted-celebrations', 'artful-wedding-experiences', 'heritage-in-every-detail'];

function CardImg({ name, alt }: { name: string; alt: string }) {
  const c = crops[name];
  if (c) return <Crop className="bl-img" src={`/figma/${name}.jpg`} alt={alt} h={c[0]} l={c[1]} t={c[2]} w={100} />;
  return <div className="bl-img"><img src={`/figma/${name}.jpg`} alt={alt} /></div>;
}

export default function BlogList() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [more, setMore] = useState(false);
  const featured = blogs[0];
  const list = [...blogs].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).filter((b) => (cat === 'All' || b.category === cat) && (b.title + b.excerpt).toLowerCase().includes(q.toLowerCase()));
  const shown = more ? list : list.slice(0, 12);
  return (
    <>
      <section className="wrap stack gap-24" style={{ padding: '80px 0 40px' }}>
        <h2 className="h2">Featured Blog</h2>
        <div className="bl-feat">
          <div className="bl-feat-img"><img src="/figma/blog-featured.jpg" alt={featured.title} /></div>
          <div className="bl-feat-text">
            <h3 className="h4">{featured.title}</h3>
            <p className="bl-feat-p">An exploration of how traditional Indian rituals are expressed through craft and visual storytelling. From embroidered symbols to painted narratives, each art form carries deeper cultural meaning. This blog uncovers the connection between celebration, heritage, and handcrafted detail.</p>
            <Link href={`/blogs/${featured.slug}/`} className="bl-more">Read More →</Link>
          </div>
        </div>
      </section>
      <section className="wrap stack gap-24" style={{ padding: '40px 0' }}>
        <h2 className="h2">Blogs</h2>
        <div className="w-filters">
          <div className="g-chips-row">{blogCategories.filter((c) => c !== 'All').map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c === cat ? 'All' : c)}>{c}</button>)}</div>
          <label className="g-search gold"><img src="/figma/search-gold.svg" alt="" width={18} height={18} /><input placeholder="Search" aria-label="Search blogs" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        </div>
        {shown.length === 0 && <p className="b1 ink">No stories match your search.</p>}
        <div className="bl-grid">
          {shown.map((b) => (
            <Link key={b.slug} href={`/blogs/${b.slug}/`} className="bl-card">
              <CardImg name={b.image} alt={b.title} />
              <h3 className="h4">{b.title}</h3>
              <p className="b1">{b.excerpt}</p>
            </Link>
          ))}
        </div>
        {!more && list.length > 12 && <div style={{ textAlign: 'center' }}><button className="btn out" onClick={() => setMore(true)}>View more <img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} style={{ transform: 'rotate(90deg)' }} /></button></div>}
        {(more || list.length <= 12) && <div style={{ textAlign: 'center' }}><Link href="/weddings/" className="btn out">View more <img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} style={{ transform: 'rotate(90deg)' }} /></Link></div>}
      </section>
    </>
  );
}
