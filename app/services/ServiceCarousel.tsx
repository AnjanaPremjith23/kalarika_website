'use client';
import { useEffect, useState } from 'react';

const slides = [
  { img: 'sv-c1', caption: 'Artisans work together for your grand celebrations' },
  { img: 'sv-c2', caption: 'Mandaps and stages designed around your story' },
  { img: 'sv-c3', caption: 'Handcrafted décor for every function' },
  { img: 'sv-c4', caption: 'Floral styling rooted in tradition' },
  { img: 'sv-c5', caption: 'On-site setup, from first sketch to final touch' },
];
// Slot order: far left, near left, centre, near right, far right.
const slot = ['sc-far-l', 'sc-near-l', 'sc-main', 'sc-near-r', 'sc-far-r'];

export default function ServiceCarousel() {
  const [i, setI] = useState(0);
  const n = slides.length;
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % n), 6000); return () => clearInterval(t); }, [n]);
  return (
    <div className="stack" style={{ gap: 48, alignItems: 'center' }}>
      <div className="sc-row">
        <button className="arrow big" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><img src="/figma/arrow-left.svg" alt="" /></button>
        <div className="sc-stage">
          {[-2, -1, 1, 2, 0].map((o) => { const s = slides[(i + o + n) % n]; return (
            <div key={o} className={'sc-item ' + slot[o + 2]}><img src={`/figma/${s.img}.jpg`} alt={o === 0 ? s.caption : ''} /></div>
          ); })}
        </div>
        <button className="arrow big" aria-label="Next" onClick={() => setI((i + 1) % n)}><img src="/figma/arrow-right.svg" alt="" style={{ transform: 'rotate(180deg)' }} /></button>
      </div>
      <p className="h5 ink" style={{ textAlign: 'center', maxWidth: 500, padding: '16px 0' }}>{slides[i].caption}</p>
    </div>
  );
}
