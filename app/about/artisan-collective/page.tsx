import Link from 'next/link';
import Crop from '@/components/Crop';
import { Faqs } from '@/components/ui';
import ArtisanStories from './ArtisanStories';
export const metadata = { title: 'Artisan Collective' };

// Collage positions straight from Figma (1208 × 415 frame).
const collage: [string, number, number, number, number, number?, number?, number?, number?][] = [
  ['ac-c4', 0, 0, 252.3, 151, 167.11, 0.05, -57, 100],
  ['ac-c5', 0, 163, 252.3, 251, 107.48, 0, 0, 106.64],
  ['ac-c9', 264.3, 0, 190.7, 260.9],
  ['ac-c6', 264.3, 272.9, 190.7, 141.1],
  ['ac-c1', 467.1, 0, 330.5, 151, 218.86, 0.14, -89.32, 100],
  ['ac-c8', 467.1, 163, 190.7, 252.3],
  ['ac-c7', 669.8, 163, 129.1, 252.3],
  ['ac-c11', 810.9, 0, 190.7, 260.9],
  ['ac-c10', 810.9, 272.9, 190.7, 141.1, 209.01, -27.29, -91.4, 154.58],
  ['ac-c2', 1013.7, 0, 194, 151],
  ['ac-c3', 1013.7, 163, 194, 251],
];
const why = [
  ['Strengthening Artisan Independence', 'Creating structured opportunities that support stable livelihoods, fair collaboration, and long-term professional growth.'],
  ['Elevating Craft in Contemporary Spaces', 'Positioning traditional art forms within modern wedding environments, allowing regional crafts to be seen, valued, and experienced at scale.'],
  ['Extending Cultural Relevance', 'Bringing heritage practices into new contexts, ensuring traditions evolve while staying rooted in their origins.'],
];
const arts = [
  ['art-zardosi', 'Zardosi Emroidery', 'A traditional embroidery technique known for its intricate metallic threadwork, Zardosi brings richness and detail to textiles, adding depth and ceremonial elegance to wedding environments.'],
  ['art-meenakari', 'Meenakari Craft', 'An ornamental craft combining metalwork and enamel detailing, Meenakari is celebrated for its vibrant colours and intricate patterns, often used to create refined decorative elements.'],
  ['art-warli', 'Warli painting', 'Originating from Maharashtra, Warli art uses minimal forms and natural tones to depict stories of community, ritual, and everyday life, bringing cultural narrative into contemporary spaces.'],
];
const stories = [
  ['story-1', 'From Village to Venue: Ramesh’s Journey', 'A story of how traditional artistry found new meaning and wider recognition through contemporary wedding collaborations.'],
  ['story-2', 'Keeping Tradition Alive, One Celebration at a Time', 'An intimate look into an artisan’s life, the challenges they face, and how meaningful partnerships help sustain their work.'],
  ['story-3', 'Beyond the Craft: A Maker’s Perspective', 'Exploring the everyday realities, aspirations, and impact of working within a growing artisan collective.'],
];
const faqs = [
  { q: 'How does Kalārika collaborate with artisans?', a: 'Our design team works directly with each artisan or group, agreeing the design, price and delivery date before work starts. A coordinator who speaks your language stays in touch throughout the project.' },
  { q: 'How can artisans become part of the collective?', a: 'Fill in the artisan enrollment form on our website, or call us and we will fill it with you. Our team then calls you, sees your work, and welcomes you into the collective.' },
  { q: 'Does Kalārika provide consistent work opportunities?', a: 'We share orders through the year, not just in the wedding season, and build long-term partnerships with the artisans we work with.' },
  { q: 'How are artisans credited and recognised in projects?', a: 'Every artisan’s name and story is credited in the projects they work on, and we share their work with our couples.' },
  { q: 'Can artisans from new regions or craft forms join the collective?', a: 'Yes. We keep expanding the collective by welcoming new crafts and skilled makers from across India.' },
];

export default function Collective() {
  return (
    <div>
      <section className="ab-hero">
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}><img src="/figma/ac-hero.jpg" alt="" style={{ position: 'absolute', height: '158.36%', left: '0.01%', top: '-5.05%', width: '106.73%', maxWidth: 'none' }} /></div>
        <div className="ab-hero-in"><h1 className="h1">Artisan Collective</h1><p className="tagline" style={{ maxWidth: 716 }}>The Artisan Collective by Kalārika brings together skilled craft communities whose work forms the foundation of our wedding experiences. Through thoughtful collaboration and shared respect for tradition, we integrate diverse art forms into contemporary celebrations ensuring that culture, craft, and creativity remain central to everything we design.</p></div>
      </section>

      <section style={{ padding: '80px 0 40px', display: 'flex', flexDirection: 'column', gap: 48, alignItems: 'center' }}>
        <div className="ab-split" style={{ width: '100%' }}>
          <div className="ab-text" style={{ width: 765 }}><h2 className="h2">Hands that shape our work</h2>
            <div className="b1 ab-copy"><p>Our wedding experiences are shaped by skilled artisans from across India, carrying forward generations of craft knowledge. From Zardosi embroidery in textiles, to White Metal and Meenakari craftsmanship, and Warli painting traditions, each art form brings its own regional identity and cultural depth.</p><p>Through close collaboration with our design team, these communities adapt their traditional techniques for contemporary wedding spaces. By creating meaningful, skill-based opportunities and long-term partnerships, Kalārika supports artisans in sustaining and evolving their craft with dignity and recognition.</p></div>
          </div>
          <div className="hands-art"><img src="/figma/hands-art-2.svg" alt="" /><img src="/figma/hands-art-1.svg" alt="" /><img src="/figma/hands-art-3.svg" alt="" /></div>
        </div>
        <div className="ac-collage">
          {collage.map(([f, x, y, w, h, ch, cl, ct, cw]) => (
            <div key={f} style={{ left: `${(x / 1208) * 100}%`, top: `${(y / 415) * 100}%`, width: `${(w / 1208) * 100}%`, height: `${(h / 415) * 100}%` }}>
              <img src={`/figma/${f}.jpg`} alt="" loading="lazy" style={ch ? { position: 'absolute', height: `${ch}%`, left: `${cl}%`, top: `${ct}%`, width: `${cw}%`, maxWidth: 'none' } : { width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Why the collective exists?</h2>
        <div className="ac-cards">
          {why.map(([t, d], i) => <div key={t} className="ac-why"><img src={`/figma/why-${i + 1}.svg`} alt="" width={60} height={60} /><h3 className="h4">{t}</h3><p className="b1 ink">{d}</p></div>)}
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Artforms we work with</h2>
        <div className="stack gap-24">
          <p className="b1 ink" style={{ maxWidth: 729 }}>The following art forms represent our current collaborations with artisan communities. As we grow, we continue to expand our collective by welcoming new crafts and skilled makers into our network.</p>
          <div className="ac-cards">
            {arts.map(([img, t, d]) => <div key={t} className="maroon-card"><Crop src={`/figma/${img}.jpg`} alt={t} ratio="341/234" /><h3 className="h4">{t}</h3><p className="b1">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Artisan Experiences</h2>
        <ArtisanStories />
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <div className="row between gap-16"><h2 className="h2">Stories from the makers</h2><Link href="/blogs/" className="t-more">See More →</Link></div>
        <div className="ac-cards">
          {stories.map(([img, t, d]) => (
            <Link key={t} href="/blogs/" className="maroon-card story">
              <div className="stack gap-16"><Crop src={`/figma/${img}.jpg`} alt="" ratio="340/234" /><h3 className="h4">{t}</h3><p className="b1">{d}</p></div>
              <span className="t-more gold">Read More →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="ab-join"><h2 className="h3">Become a part of our growing artisan network.</h2><Link href="/join-as-artisan/" className="btn gold" style={{ width: 291 }}>Join us</Link></div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0 80px' }}>
        <h2 className="h2">FAQs</h2>
        <Faqs items={faqs} />
      </section>
    </div>
  );
}
