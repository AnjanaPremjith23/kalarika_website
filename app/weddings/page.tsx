import Link from 'next/link';
import ContactBlock from '@/components/ContactBlock';
import Crop from '@/components/Crop';
import { weddings } from '@/lib/data';
import WeddingFilters from './WeddingFilters';
export const metadata = { title: 'Weddings by Kalārika' };

// Collage slots from Figma (1207.66 × 415.32).
const collage: [number, number, number, number, number[]?][] = [
  [467.05, 0, 330.47, 151], [1013.66, 0, 194, 151], [1013.66, 163, 194, 251], [0, 0, 252.32, 151],
  [0, 163, 252.32, 252.32, [166.95, -33.69, -33.53, 166.95]], [264.32, 272.93, 190.73, 141.06], [467, 163, 331, 252],
  [264.32, 0, 190.73, 260.93, [100, -0.31, 0.03, 136.81]], [810.93, 272.93, 190.73, 141.06], [810.93, 0, 190.73, 260.93],
];
const crops: Record<string, [number, number, number, number]> = {
  'wedding-udaipur': [119.12, -12.38, -9.6, 124.62],
  'wedding-ahmedabad': [144.61, -25.64, -22.38, 151.28],
  'wedding-bengaluru': [108.58, -6.69, -0.37, 113.59],
  'wedding-jaipur': [161.52, -34.57, -30.86, 168.97],
};

export default function Weddings() {
  return (
    <div>
      <section className="ab-hero plain">
        <img src="/figma/wd-hero.jpg" alt="" />
        <div className="ab-hero-in" style={{ gap: 16 }}><h1 className="h1">Weddings by Kalārika</h1><p className="tagline" style={{ maxWidth: 690 }}>A curated collection of real celebrations designed through craft, culture, and thoughtful execution. Each wedding reflects a unique story brought to life through India’s living art traditions.</p></div>
      </section>

      <section className="wrap" style={{ padding: '80px 0 40px' }}>
        <div className="w-collage">
          {collage.map(([x, y, w, h, c], i) => (
            <div key={i} style={{ left: `${(x / 1207.66) * 100}%`, top: `${(y / 415.32) * 100}%`, width: `${(w / 1207.66) * 100}%`, height: `${(h / 415.32) * 100}%` }}>
              <img src={`/figma/wc-${i + 1}.jpg`} alt="" loading="lazy" style={c ? { position: 'absolute', height: `${c[0]}%`, left: `${c[1]}%`, top: `${c[2]}%`, width: `${c[3]}%`, maxWidth: 'none' } : { width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Real Wedding Stories</h2>
        <WeddingFilters />
        {weddings.map((w) => {
          const c = crops[w.image];
          return (
            <article key={w.slug} className="w-story">
              <Crop className="w-img" src={`/figma/${w.image}.jpg`} alt={w.title} ratio="390/408" h={c[0]} l={c[1]} t={c[2]} w={c[3]} />
              <div className="w-body">
                <div className="stack gap-24">
                  <Link href={`/weddings/${w.slug}/`}><h3 className="h4">{w.title}</h3></Link>
                  <div className="stack" style={{ gap: 16 }}>
                    <p className="b1 ink">{w.text}</p>
                    <div className="b1 ink"><div>Couple: {w.couple}</div><div>Location: {w.location}</div><div>Art Forms: {w.artForms}</div></div>
                  </div>
                </div>
                <Link href={`/weddings/${w.slug}/`} className="btn gold">View full story <img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} /></Link>
              </div>
            </article>
          );
        })}
        <div style={{ textAlign: 'center' }}><Link href="/gallery/" className="btn out">View More <img src="/figma/chevron-maroon.svg" alt="" width={24} height={24} style={{ transform: 'rotate(90deg)' }} /></Link></div>
      </section>

      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="q-banner">
          <h2 className="h2">Ready to Craft Your Own Story?</h2>
          <p className="intro">Let us guide you with thoughtful suggestions that match your style, traditions, and dreams. Answer a few questions and discover a plan crafted around you.</p>
          <Link href="/plan-wedding/" className="btn gold">Take the questionnaire</Link>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '48px 0' }}>
        <h2 className="h2">Already Have a Direction For Your Wedding?</h2>
        <ContactBlock />
      </section>
    </div>
  );
}
