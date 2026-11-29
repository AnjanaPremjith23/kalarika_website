import Link from 'next/link';
import Crop from '@/components/Crop';
export const metadata = { title: 'Our Social Impact' };

const blocks: [string, string, string, string, number, number][] = [
  ['People', 'Empowering Artisan Communities', 'We work closely with artisan communities by creating meaningful, skill-based opportunities through real wedding projects. By offering fair collaboration and long-term partnerships, we help artisans sustain their livelihoods while bringing their craft into contemporary celebrations.', 'si-1', -0.05, 0.18],
  ['Sustainability', 'Designing Responsibly', 'Weddings often generate unnecessary waste. At Kalārika, we consciously choose natural materials, modular installations, and reusable elements to reduce environmental impact. Our goal is to create beautiful celebrations without compromising on responsibility.', 'si-2', -0.07, -8.52],
  ['Culture', 'Keeping Traditions Alive', 'We believe traditions should be lived, not just displayed. By thoughtfully integrating regional art forms and cultural practices into modern wedding spaces, we ensure heritage remains relevant and meaningful for today’s celebrations.', 'si-3', 0.07, -22.16],
];

export default function Impact() {
  return (
    <div>
      <section className="ab-hero plain">
        <img src="/figma/si-hero.jpg" alt="" />
        <div className="ab-hero-in"><h1 className="h1">Social Impact</h1><p className="tagline" style={{ maxWidth: 716 }}>Our social impact is shaped through the weddings we design—supporting artisan livelihoods, encouraging responsible material use, and keeping cultural traditions alive.</p></div>
      </section>

      <section style={{ padding: '40px 0' }}>
        {blocks.map(([k, t, d, img, l, top], i) => (
          <div key={k} className={'si-row' + (i % 2 ? ' flip' : '')}>
            <div className="si-text">
              <div className="stack gap-16" style={{ maxWidth: 486 }}><span className="caption">{k}</span><h2 className="h3">{t}</h2></div>
              <p className="b1 ink">{d}</p>
            </div>
            <Crop className="si-img" src={`/figma/${img}.jpg`} alt={t} ratio="592/258" h={152.97} l={l} t={top} w={100} />
          </div>
        ))}
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0 80px', alignItems: 'center' }}>
        <div className="si-blog">
          <Crop className="si-blog-img" src="/figma/si-blog.jpg" alt="" ratio="482/231" />
          <div className="stack" style={{ gap: 32, alignItems: 'flex-start' }}>
            <div className="stack gap-16"><h2 className="h4">Living Traditions Blog</h2><p className="b1 ink">“When traditional craft finds space in contemporary celebrations, it does more than decorate it continues a living story. It creates opportunities for artisans to sustain their practice while allowing heritage to evolve within new contexts.”</p></div>
            <Link href="/blogs/" className="btn primary">Read more →</Link>
          </div>
        </div>
        <div className="dots maroon" aria-hidden><button className="on" /><button /><button /><button /><button /></div>
      </section>
    </div>
  );
}
