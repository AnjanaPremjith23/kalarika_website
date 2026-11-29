'use client';
import { useState } from 'react';

const items = [
  { img: 'ac-testimony', quote: '“Working with Kalārika has been a proud experience for our community. They understand our art and give it space to be seen and valued. It feels good to know our tradition is appreciated in such meaningful celebrations.”', who: '- Ramesh Pawar , Warli artist' },
];

export default function ArtisanStories() {
  const [i, setI] = useState(0);
  const n = items.length; const t = items[i];
  return (
    <div className="t-row">
      <button className="arrow" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><img src="/figma/arrow-left.svg" alt="" /></button>
      <figure className="t-card">
        <img src={`/figma/${t.img}.jpg`} alt="" />
        <div className="t-body">
          <blockquote className="quote-text">{t.quote}</blockquote>
          <figcaption><span className="quote-text">{t.who}</span><a href="/blogs/" className="t-more">Read More →</a></figcaption>
        </div>
      </figure>
      <button className="arrow" aria-label="Next" onClick={() => setI((i + 1) % n)}><img src="/figma/arrow-right.svg" alt="" style={{ transform: 'rotate(180deg)' }} /></button>
    </div>
  );
}
