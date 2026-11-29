import Link from 'next/link';
import Crop from '@/components/Crop';
import ServiceCarousel from './ServiceCarousel';
export const metadata = { title: 'Our Services' };

// Image crops are Figma's (482 × 231 frame).
const cards = [
  { slug: 'complete-wedding', img: 'pkg-complete', crop: [144.59, -3.73, -22.52, 103.73], name: 'Complete Wedding Package', info: [['Starting from', '₹4,50,000'], ['Guests', '300–500'], ['Covers', 'All 4 functions']], items: ['Venue theme concept & design planning', 'Customized décor for all wedding functions', 'Floral styling & stage setup', 'On-site setup and end-to-end execution'] },
  { slug: 'artisan-experience', img: 'pkg-artisan', crop: [297.84, -7.05, -126.85, 107.05], name: 'Artisan Experience Packages', info: [['Starting from', '₹1,50,000'], ['Guests', '100–300'], ['Best for', 'Craft-led décor']], items: ['Handcrafted décor installations', 'Collaboration with skilled local artisans', 'Live artisan demonstrations during events', 'Integration of traditional art forms'] },
  { slug: 'function-wise', img: 'pkg-event', crop: [371.43, -12.45, -118.19, 124.69], name: 'Event / Function Wise Packages', info: [['From, per function', '₹75,000'], ['Guests', '50–300'], ['Covers', 'Any function']], items: ['Custom theme for each function (Haldi, Mehendi, Sangeet, Wedding)', 'Function-specific stage & backdrop design', 'Coordinated floral and prop styling', 'Dedicated setup and on-site management'] },
  { slug: 'custom', img: 'pkg-custom', crop: [230.74, -9.34, -106.07, 110.58], name: 'Custom Packages', info: [['Price', 'On request'], ['Guests', 'Any size'], ['Best for', 'Your own theme']], items: ['Fully personalized theme development', 'Flexible décor elements based on budget', 'Unique color palette & styling curation', 'End-to-end planning and execution support'] },
] as const;

export default function Services() {
  return (
    <div>
      <section className="ab-hero">
        <Crop src="/figma/sv-hero.jpg" style={{ position: 'absolute', inset: 0 }} h={148.38} l={0.02} t={-21.8} w={100} />
        <div className="ab-hero-in" style={{ justifyContent: 'center', gap: 16 }}><h1 className="h1">Our Services</h1><p className="tagline" style={{ maxWidth: 510 }}>Thoughtfully curated services to bring your wedding vision to life.</p></div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '80px 0 40px' }}>
        <h2 className="h2">What Do We Provide ?</h2>
        <ServiceCarousel />
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Packages</h2>
        {cards.map((c) => (
          <article key={c.slug} className="pkg-card">
            <Crop className="pkg-img" src={`/figma/${c.img}.jpg`} alt={c.name} ratio="482/231" h={c.crop[0]} l={c.crop[1]} t={c.crop[2]} w={c.crop[3]} />
            <div className="pkg-body">
              <div className="stack gap-16">
                <h3 className="h4">{c.name}</h3>
                <div className="quick-info">{c.info.map(([k, v]) => <div key={k}><span className="form-label">{k}</span><strong className="h5">{v}</strong></div>)}</div>
                <ul className="pkg-list b1">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <Link href={`/services/${c.slug}/`} className="btn primary">View Packages →</Link>
            </div>
          </article>
        ))}
      </section>

      <section className="wrap" style={{ padding: '40px 0 80px' }}>
        <div className="q-banner">
          <h2 className="h2">Confused which package to choose ?</h2>
          <p className="intro">Let us guide you with thoughtful suggestions that match your style, traditions, and dreams. Answer a few questions and discover a plan crafted around you.</p>
          <Link href="/plan-wedding/" className="btn gold">Take Questionnaire</Link>
        </div>
      </section>
    </div>
  );
}
