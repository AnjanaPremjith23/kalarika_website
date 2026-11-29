'use client';
import { useState } from 'react';
const arts = ['Zardosi', 'Meenakari Craft', 'Textile Craft', 'Warli Painting', 'White Metal Craft'];
/** Art-form chips and search bar from Figma. With four stories they only highlight; filtering arrives with more stories. */
export default function WeddingFilters() {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="w-filters">
      <div className="g-chips-row">{arts.map((a) => <button key={a} className={on === a ? 'on' : ''} onClick={() => setOn(on === a ? null : a)}>{a}</button>)}</div>
      <label className="g-search gold"><img src="/figma/search-gold.svg" alt="" width={18} height={18} /><input placeholder="Search" aria-label="Search wedding stories" /></label>
    </div>
  );
}
