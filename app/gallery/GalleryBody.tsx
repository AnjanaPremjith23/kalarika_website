'use client';
import Link from 'next/link';
import { useState } from 'react';
import items from '@/lib/gallery.json';

const cats = ['All', 'Weddings', 'Haldi', 'Mehendi', 'Sangeet', 'Engagement', 'Reception', 'Live Stations', 'Culturals', 'Artefacts', 'Hampers'];
const W = 1209.66, H = 415.32;

function Collage({ list }: { list: typeof items }) {
  return (
    <div className="g-collage">
      {list.map((g) => (
        <div key={g.f} style={{ left: `${(g.x / W) * 100}%`, top: `${(g.y / H) * 100}%`, width: `${(g.w / W) * 100}%`, height: `${(g.h / H) * 100}%` }}>
          <img src={`/figma/${g.f}.jpg`} alt="" loading="lazy" style={{ height: `${g.crop[0]}%`, left: `${g.crop[1]}%`, top: `${g.crop[2]}%`, width: `${g.crop[3]}%` }} />
        </div>
      ))}
    </div>
  );
}

export default function GalleryBody() {
  const [cat, setCat] = useState('All');
  return (
    <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
      <div className="stack" style={{ gap: 24, alignItems: 'flex-end' }}>
        <label className="g-search"><img src="/figma/search.svg" alt="" width={18} height={18} /><input placeholder="Search" aria-label="Search the gallery" /></label>
        <div className="g-chips">{cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      </div>
      {cat === 'All' ? (
        <div className="stack" style={{ gap: 12 }}><Collage list={items.slice(0, 11)} /><Collage list={items.slice(11)} /></div>
      ) : (
        <p className="b1 ink" style={{ textAlign: 'center', padding: '80px 0' }}>Photos for {cat} are coming soon. Meanwhile, see everything under All.</p>
      )}
      <div style={{ textAlign: 'center' }}><Link href="/weddings/" className="btn out">View More <img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} style={{ transform: 'rotate(90deg)' }} /></Link></div>
    </section>
  );
}
