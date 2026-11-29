import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactBlock from '@/components/ContactBlock';
import Crop from '@/components/Crop';
import { weddings } from '@/lib/data';

export function generateStaticParams() { return weddings.map((w) => ({ slug: w.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: weddings.find((w) => w.slug === slug)?.title }; }

type Card = { img: string; title: string; text: string; crop?: [number, number, number, number] };
// Collage slots from Figma (1207.66 × 415.32), with crops where Figma has them.
const collage: [number, number, number, number, number[]?][] = [
  [467, 0, 331, 187], [1013.66, 0, 194, 151], [1013.66, 163, 194, 251], [0, 0, 252.32, 151], [0, 163, 252, 251, [110, -5.17, -0.08, 110]],
  [264.32, 272.93, 190.73, 141.06], [670, 199, 129, 216], [469, 199, 191, 216, [100, -4.45, 0, 113.09]], [810.93, 272.93, 190.73, 141.06], [810.93, 0, 190.73, 260.93],
];
// The 9th slot (264, 0) reuses image 2 in Figma.
const collageImg = ['ws-c1', 'ws-c2', 'ws-c3', 'ws-c4', 'ws-c5', 'ws-c6', 'ws-c7', 'ws-c8', 'ws-c9', 'ws-c10'];

const decor: Card[] = [
  { img: 'ws-d1', title: 'Mandap Design', text: 'Layered Zardosi embroidered drapes with antique gold framing and suspended detailing. The structure was handcrafted to balance grandeur and intimacy.' },
  { img: 'ws-d2', title: 'Entrance Installation', text: 'A Meenakari-inspired white metal archway with handcrafted floral motifs. Designed as an immersive welcome moment.', crop: [144.87, 0, -0.05, 100] },
  { img: 'ws-d3', title: 'Storytelling Corner', text: 'A Warli-inspired illustrated installation narrating the couple’s journey in traditional visual language.' },
];
const signature: Card[] = [
  { img: 'ws-s1', title: 'Suspended Embroidered Canopy', text: 'A floating Zardosi installation that became the visual anchor of the ceremony.' },
  { img: 'ws-s2', title: 'Custom Metal Pillar Framework', text: 'Engineered modular structures that allowed reuse and reinstallation.' },
  { img: 'ws-s3', title: 'Interactive Artisan Showcase', text: 'Guests could observe live detailing demonstrations during pre-wedding events.' },
];
const artisans: Card[] = [
  { img: 'ws-a1', title: 'Zardosi Embroidery — Rajasthan', text: 'A 12-member embroidery team collaborated with our design studio to translate traditional Zardosi techniques into large-scale contemporary installations.', crop: [159.11, -4.65, -29.71, 109.51] },
  { img: 'ws-a2', title: 'White Metal & Meenakari Work — Jaipur', text: 'Second-generation metal artisans adapted heritage Meenakari techniques for modular structural frameworks.', crop: [144.87, -0.14, -33.18, 100] },
  { img: 'ws-a3', title: 'Warli Interpretation Artist — Maharashtra', text: 'A contemporary folk artist reinterpreted Warli storytelling into a customised visual narrative of the couple.', crop: [199.11, 0.14, -76.72, 100] },
];
const celebration = 'The wedding took place over three days, with each event thoughtfully designed to feel connected yet distinct. From the moment guests arrived, they experienced spaces shaped by handcrafted details and coordinated design. The entrance featured a Meenakari-inspired metal arch that set the tone for the celebration. Warli artwork panels added a personal storytelling element, helping guests connect with the couple’s journey. The ceremony was centred around a Zardosi-embroidered mandap, layered with rich fabrics and subtle metallic accents. It became the visual highlight of the wedding and framed the rituals beautifully. For the reception and evening events, lighting played an important role. Warm tones, metal detailing, and textured fabrics created a welcoming and intimate atmosphere. The dining areas were styled with embroidered runners, coordinated colour palettes, and handcrafted décor elements to maintain visual harmony. Throughout the celebration, every space felt carefully planned, culturally rooted, and consistent in its design language.';

function Cards({ list, link }: { list: Card[]; link?: string }) {
  return (
    <div className="ac-cards" style={{ gap: 18 }}>
      {list.map((c) => (
        <div key={c.title} className="maroon-card story w-card">
          <div className="stack gap-16"><Crop src={`/figma/${c.img}.jpg`} ratio="340/234" {...(c.crop ? { h: c.crop[0], l: c.crop[1], t: c.crop[2], w: c.crop[3] } : {})} /><h3 className="h4">{c.title}</h3><p className="b1">{c.text}</p></div>
        </div>
      ))}
    </div>
  );
}

export default async function WeddingStory({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = weddings.find((x) => x.slug === slug);
  if (!w) notFound();
  const state = w.location.split(', ').pop();
  const others = weddings.filter((x) => x.slug !== slug).slice(0, 3);
  const first = w.couple.replace(' & ', ' and ');
  const iconCards = (items: [string, string, string][]) => (
    <div className="ac-cards" style={{ gap: 21 }}>{items.map(([ic, t, d]) => <div key={t} className="ws-icard"><img src={`/figma/${ic}.svg`} alt="" width={44} height={44} /><h3 className="h4">{t}</h3><p className="b1">{d}</p></div>)}</div>
  );
  return (
    <div>
      <section className="ab-hero plain">
        <img src="/figma/ws-hero.jpg" alt="" />
        <div className="ab-hero-in" style={{ gap: 16 }}>
          <h1 className="h1" style={{ maxWidth: 507 }}>{w.title}</h1>
          <div className="tagline" style={{ maxWidth: 690 }}><div><b className="med">Couple:</b> {w.couple}</div><div><b className="med">Location:</b> {w.location}</div><div><b className="med">Art Forms:</b> {w.artForms}</div></div>
          <p className="tagline" style={{ maxWidth: 690 }}>{w.text}</p>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '80px 0 40px' }}>
        <h2 className="h2">The Couple’s Vision</h2>
        <div className="w-collage flat">
          {collage.map(([x, y, cw, ch, c], i) => (
            <div key={i} style={{ left: `${(x / 1207.66) * 100}%`, top: `${(y / 415.32) * 100}%`, width: `${(cw / 1207.66) * 100}%`, height: `${(ch / 415.32) * 100}%` }}>
              <img src={`/figma/${collageImg[i]}.jpg`} alt="" loading="lazy" style={c ? { position: 'absolute', height: `${c[0]}%`, left: `${c[1]}%`, top: `${c[2]}%`, width: `${c[3]}%`, maxWidth: 'none' } : { width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
          <div style={{ left: `${(264.32 / 1207.66) * 100}%`, top: 0, width: `${(190.73 / 1207.66) * 100}%`, height: `${(260.93 / 415.32) * 100}%` }}><img src="/figma/ws-c2.jpg" alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
        </div>
        <p className="intro ink">{first} wanted a celebration that felt culturally rich yet refined. Their vision centred around traditional craftsmanship, immersive installations, and meaningful storytelling woven into every detail.</p>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">The Celebration</h2>
        <p className="b1 ink">{celebration}</p>
        <div className="ws-quote">
          <img src="/figma/ws-quote.jpg" alt="" />
          <div className="stack" style={{ gap: 47 }}>
            <p className="quote-text">“Kalārika transformed our ideas into a celebration that felt personal, elegant, and rooted in tradition. Every detail was thoughtfully crafted, and the artisans’ work truly made our wedding unforgettable.”</p>
            <p className="quote-text">-{w.couple}</p>
          </div>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}><h2 className="h2">Décor &amp; Design Details</h2><Cards list={decor} /></section>
      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}><h2 className="h2">Signature Craft Features</h2><Cards list={signature} /></section>
      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}><h2 className="h2">Artisans &amp; Artforms Involved</h2><Cards list={artisans} /></section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Sustainability Approach</h2>
        {iconCards([['ic-reusable', 'Reusable Structures', 'Metal frameworks were designed modularly for future events.'], ['ic-lowwaste', 'Low-Waste Textile Planning', 'Embroidery panels were measured and pre-cut to minimise fabric waste.'], ['ic-local', 'Local Artisan Sourcing', `Major production executed within ${state} to reduce transport impact.`]])}
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Artisan Empowerment &amp; Impact</h2>
        <p className="b1 ink">This wedding supported 28 artisans across three craft clusters.</p>
        {iconCards([['ic-fairpay', 'Fair Compensation Model', 'Artisans were contracted at premium rates above standard market pricing.'], ['ic-longterm', 'Long-Term Collaboration', 'Three artisans entered long-term partnerships with Kalārika following this project.'], ['ic-daily', 'Daily Life Impact', 'Steady income from this project supported school fees, workshop upgrades, and skill development for junior apprentices.']])}
      </section>

      <section className="wrap stack" style={{ gap: 48, padding: '40px 0' }}>
        <h2 className="h2">Similar Stories</h2>
        <div className="ac-cards" style={{ gap: 21 }}>
          {others.map((o) => (
            <Link key={o.slug} href={`/weddings/${o.slug}/`} className="maroon-card story w-card">
              <div className="stack gap-16"><Crop src={`/figma/${o.image}.jpg`} ratio="338/234" /><h3 className="h4">{o.title}</h3><p className="b1">{o.text}</p></div>
              <span className="t-more gold">View Story →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ padding: '8px 0 0' }}><ContactBlock /></section>
    </div>
  );
}
