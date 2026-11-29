'use client';
import Link from 'next/link';
import { useState } from 'react';
import Pic from '@/components/Pic';
import { blogCategories, blogs } from '@/lib/data';

export default function BlogList() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [more, setMore] = useState(false);
  const featured = blogs[0];
  const list = blogs.filter((b) => (cat === 'All' || b.category === cat) && (b.title + b.excerpt).toLowerCase().includes(q.toLowerCase()));
  const shown = more ? list : list.slice(0, 9);
  return (
    <section className="section">
      <div className="wrap stack gap-40">
        <div className="stack gap-16">
          <h2 className="h2">Featured Blog</h2>
          <Link href={`/blogs/${featured.slug}/`} className="card grid g2" style={{ alignItems: 'center' }}>
            <Pic name={featured.image} alt={featured.title} ratio="3/2" />
            <div className="stack gap-12"><span className="chip soft" style={{ width: 'fit-content' }}>{featured.category}</span><h3 className="h3">{featured.title}</h3><p className="b1 muted">{featured.excerpt}</p><span className="link">Read More →</span></div>
          </Link>
        </div>
        <div className="stack gap-20">
          <div className="row between wrap-row gap-16">
            <h2 className="h2">Blogs</h2>
            <input className="input" style={{ maxWidth: 320, minHeight: 46 }} placeholder="Search stories" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search stories" />
          </div>
          <div className="pill-tabs">{blogCategories.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
          {shown.length === 0 && <p className="muted">No stories match your search.</p>}
          <div className="grid g3">
            {shown.map((b) => (
              <Link key={b.slug} href={`/blogs/${b.slug}/`} className="card stack gap-12" style={{ padding: 16 }}>
                <Pic name={b.image} alt={b.title} ratio="3/2" />
                <h3 className="h5 maroon">{b.title}</h3>
                <p className="b2">{b.excerpt}</p>
                <span className="link" style={{ marginTop: 'auto' }}>Read →</span>
              </Link>
            ))}
          </div>
          {!more && list.length > 9 && <button className="btn out" style={{ margin: '0 auto' }} onClick={() => setMore(true)}>View more</button>}
        </div>
      </div>
    </section>
  );
}
