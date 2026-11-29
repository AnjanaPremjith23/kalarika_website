'use client';
import Link from 'next/link';
import Crop from '@/components/Crop';
import ContactBlock from '@/components/ContactBlock';
import { useStored } from '@/lib/store';
import { Answers, computeDirection } from '@/lib/questionnaire';

// Moodboard collage from Figma: position and size in percent of the 1207.66 × 415.32 frame, optional crop [h, l, t, w]
const collage: { f: string; x: number; y: number; w: number; h: number; crop?: [number, number, number, number] }[] = [
  { f: 'rc-84', x: 0.000, y: 0.000, w: 20.894, h: 36.357, crop: [121.94, 0, -15.96, 100] as [number, number, number, number] },
  { f: 'rc-86', x: 0.000, y: 39.247, w: 20.867, h: 60.435, crop: [108.77, -4.17, 0, 108.33] as [number, number, number, number] },
  { f: 'rc-85', x: 21.887, y: 0.000, w: 15.794, h: 62.827 },
  { f: 'rc-87', x: 21.887, y: 65.716, w: 15.794, h: 33.965, crop: [135.21, -0.15, -17.65, 100] as [number, number, number, number] },
  { f: 'rc-83', x: 38.670, y: 0.000, w: 27.408, h: 47.674 },
  { f: 'rc-89', x: 38.670, y: 50.563, w: 13.249, h: 49.360 },
  { f: 'rc-91', x: 52.912, y: 50.563, w: 13.249, h: 49.360 },
  { f: 'rc-90', x: 67.154, y: 0.000, w: 15.816, h: 47.674, crop: [108.33, -6.15, 0.25, 112.3] as [number, number, number, number] },
  { f: 'rc-88', x: 67.154, y: 50.563, w: 15.816, h: 49.119 },
  { f: 'rc-92', x: 83.936, y: 0.000, w: 16.064, h: 36.358 },
  { f: 'rc-93', x: 83.936, y: 39.247, w: 16.064, h: 60.435 },
];

const life = [
  { img: 'r-life1', title: 'Statement Mandap Design', text: 'A layered mandap structure featuring intricate Zardosi textiles and rich fabric draping. Designed to become the visual anchor of your ceremony while reflecting your selected craft direction.' },
  { img: 'r-life2', title: 'Metal Accent Framing', text: 'White metal and Meenakari-inspired pillars subtly frame key areas of your venue, adding structure, balance, and cultural richness without overwhelming the space.' },
  { img: 'r-life3', title: 'Interactive Entrance Installation', text: 'A handcrafted welcome feature that introduces guests to your wedding story — combining texture, art, and immersive design from the moment they arrive.' },
];
const sig: { img: string; title: string; text: string; crop?: [number, number, number, number] }[] = [
  { img: 'r-sig1', crop: [144.44, -0.08, -32.49, 100], title: 'Suspended Zardosi Canopy', text: 'A dramatic overhead installation layered with handcrafted Zardosi embroidery and subtle metallic detailing. Designed to create a luxurious focal point above the ceremony space.' },
  { img: 'r-sig2', title: 'Meenakari framed backdrop', text: 'An ornate stage backdrop featuring white metal framing with Meenakari-inspired accents. Elegant, detailed, and structured to highlight the couple beautifully.' },
  { img: 'r-sig3', crop: [144.44, -0.07, -0.17, 100], title: 'Rogan Story Wall', text: 'A handcrafted illustrated installation that tells your story through traditional painting techniques. Ideal for entrance spaces or interactive photo areas.' },
];

function Img({ name, crop, className }: { name: string; crop?: [number, number, number, number]; className: string }) {
  if (crop) return <Crop className={className} src={`/figma/${name}.jpg`} h={crop[0]} l={crop[1]} t={crop[2]} w={crop[3]} />;
  return <div className={className}><img src={`/figma/${name}.jpg`} alt="" loading="lazy" /></div>;
}

function MaroonCards({ items }: { items: { img: string; title: string; text: string; crop?: [number, number, number, number] }[] }) {
  return (
    <div className="r-cards">
      {items.map((c) => (
        <div key={c.title} className="r-mcard">
          <Img name={c.img} crop={c.crop} className="r-img" />
          <h3 className="h4">{c.title}</h3>
          <p className="b1">{c.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Result() {
  const [answers, , ready] = useStored<Answers | null>('answers', null);
  if (!ready) return <div className="section center muted">Loading…</div>;
  if (!answers || Object.keys(answers).length < 4) return (
    <section className="section"><div className="narrow stack gap-16 center" style={{ alignItems: 'center' }}><h1 className="h2">No answers yet</h1><p className="b1 muted">Take the questionnaire to see your design direction.</p><Link className="btn" href="/plan-wedding/questionnaire/">Start Questionnaire</Link></div></section>
  );
  const d = computeDirection(answers);
  return (
    <>
      <section className="r-hero">
        <img src="/figma/r-hero.jpg" alt="" />
        <div className="r-hero-in">
          <h1 className="h1">{d.name}</h1>
          <p className="tagline">{d.summary}</p>
          <div className="r-hero-btns"><Link className="btn" href="/services/">View Packages</Link><Link className="btn gold-out" href="/contact/">Contact Us</Link></div>
        </div>
      </section>

      <section className="r-sec r-visual">
        <h2 className="h2">Your Visual Direction</h2>
        <div className="r-collage">
          {collage.map((c) => (
            <div key={c.f} className="r-piece" style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.w}%`, height: `${c.h}%` }}>
              <Img name={c.f} crop={c.crop} className="r-fill" />
            </div>
          ))}
        </div>
        <p className="b1 r-visual-p">{d.visual}</p>
      </section>

      <section className="r-sec">
        <h2 className="h2">Recommended Art Integration</h2>
        <div className="r-cards">
          {[{ label: 'Primary Craft', img: 'r-primary', c: d.primary }, { label: 'Supporting Craft', img: 'r-support', crop: [143.89, 0.27, -31.62, 99.62] as [number, number, number, number], c: d.supporting }].map((x) => (
            <div key={x.label} className="r-ccard">
              <h3 className="h5">{x.label}</h3>
              <Img name={x.img} crop={x.crop} className="r-img" />
              <h4 className="h4">{x.c.title}</h4>
              <p className="b1">{x.c.text}</p>
              <Link className="r-link" href="/gallery/">View Gallery →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="r-sec">
        <h2 className="h2">How This Comes to Life</h2>
        <MaroonCards items={life} />
      </section>

      <section className="r-sec">
        <h2 className="h2">Signature Installation Suggestion</h2>
        <MaroonCards items={sig} />
      </section>

      <section className="r-sec r-next">
        <div className="r-next-head"><h2 className="h2">Ready to Refine This Concept?</h2><p className="b1">Choose how you would like to take your wedding concept forward.</p></div>
        <div className="r-ncards">
          <div className="r-ncard main">
            <span className="r-kicker">Recommended next step</span>
            <h3 className="r-ntitle">Explore Packages</h3>
            <p className="b1">See packages that suit this direction, with starting prices and guest ranges, and choose what fits your celebration.</p>
            <span className="grow" />
            <Link className="btn" href={`/services/${d.packageSlug}/`}>View Packages</Link>
          </div>
          <div className="r-ncard">
            <span className="r-kicker">Keep a copy</span>
            <h3 className="r-ntitle">Download Your Concept</h3>
            <p className="b1">Sign in to get a PDF of your concept: moodboard direction, craft integrations and spatial suggestions. A copy is also emailed to you.</p>
            <span className="grow" />
            <button className="btn out r-google" onClick={() => window.print()}><img src="/figma/google.svg" alt="" width={34} height={33} />Sign In using Google</button>
          </div>
          <div className="r-ncard">
            <span className="r-kicker">Refine it together</span>
            <h3 className="r-ntitle">Talk to Our Team</h3>
            <p className="b1">Want to change something? Discuss this concept with a Kalārika planner and shape it to your plans.</p>
            <span className="grow" />
            <Link className="btn out" href="/contact/">Contact Us</Link>
          </div>
        </div>
      </section>
      <ContactBlock />
    </>
  );
}
