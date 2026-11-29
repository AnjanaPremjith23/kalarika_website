import Link from 'next/link';
import Crop from '@/components/Crop';

const values = [
  ['cultural', 'Cultural Integrity', 'We honor regional traditions and art forms by representing them with authenticity, respect, and contextual accuracy.', 'v-wide'],
  ['craft', 'Craftsmanship', 'We value skilled making, paying close attention to materials, processes, and the hands behind every crafted detail.', 'v-wide'],
  ['emotional', 'Emotional Meaning', 'We design experiences and objects that hold personal significance and become lasting memories beyond the moment.', 'v-332'],
  ['community', 'Community Empowerment', 'We work closely with artisans and cultural practitioners to create fair opportunities, visibility, and sustainable livelihoods.', 'v-447'],
  ['trust', 'Trust & Transparency', 'We believe in honest communication, fair pricing, and clarity across every stage of collaboration and delivery.', 'v-388'],
];
const process = [
  ['Consultation & Vision Setting', 'We begin by understanding the couple’s story, cultural context, and expectations to define a clear and meaningful direction for the celebration.'],
  ['Concept Development', 'Our team translates insights into a cohesive design narrative, blending traditional craft with contemporary spatial design.'],
  ['Artisan Collaboration', 'We identify and collaborate with skilled artisans, aligning craft techniques with the design intent and project requirements.'],
  ['Sampling & Prototyping', 'Select elements are developed and tested through samples to ensure quality, material integrity, and visual alignment.'],
  ['Production & Fabrication', 'Once approved, all design elements move into full-scale production, managed with precision and clear coordination.'],
  ['On-Site Installation', 'Our team oversees installation at the venue, ensuring every detail is executed seamlessly and as envisioned.'],
];
const logos: [string, string, number, React.CSSProperties?][] = [
  ['logo-taj.png', 'Taj', 71.5], ['logo-oberoi.png', 'The Oberoi Group', 245],
  ['logo-wedmegood.png', 'WedMeGood', 276.5, { position: 'absolute', height: '236.49%', left: '-25.65%', top: '-66.22%', width: '148.23%', maxWidth: 'none' }],
  ['logo-shaadisaga.png', 'ShaadiSaga', 198, { position: 'absolute', height: '300%', left: 0, top: '-100%', width: '100%', maxWidth: 'none' }],
  ['logo-craftscouncil.png', 'Crafts Council of India', 120],
];
const team: [string, string, number, number, number, number][] = [
  ['Prapti Shroff', 'Strategy Lead', 153.28, -5.87, -16.03, 112.08],
  ['Anjana Premjith', 'Creative Lead', 177, -14.72, -28.82, 129.43],
  ['Cindy Maria Rebello', 'Research Lead', 193, -11.72, -22.03, 140.69],
  ['Avanthika Anand', 'Coordination Lead', 182, -16.54, -51.6, 133.09],
];

export default function About() {
  return (
    <div className="about">
      <section className="ab-hero">
        <img src="/figma/about-hero.jpg" alt="" />
        <div className="ab-hero-in"><h1 className="h1">What is Kalārika ?</h1><p className="tagline">Kalārika is a wedding design studio that creates culturally rooted and thoughtfully planned celebrations through craft, careful material selection, and structured execution</p></div>
      </section>

      <section className="ab-split" style={{ paddingTop: 80, paddingBottom: 40 }}>
        <div className="ab-text"><h2 className="h2">Our Philosophy</h2>
          <div className="b1 ab-copy"><p>At Kalārika, we believe that meaningful design begins with intention. Every celebration is approached with sensitivity to culture, respect for craft, and responsibility toward materials and people. Rather than treating design as surface decoration, we see it as a thoughtful process that connects tradition with contemporary expression.</p><p>Our philosophy guides how we collaborate, how we create, and how we deliver—ensuring that every wedding reflects clarity, integrity, and care. These beliefs are reflected in the core values that shape our everyday decisions and long-term direction.</p></div>
        </div>
        <img className="ab-art" src="/figma/philosophy-art.svg" alt="" width={273} height={254} />
      </section>

      <section className="wrap ab-values">
        {values.map(([icon, t, d, cls]) => (
          <div key={t} className={'ab-value ' + cls}>
            <span className={'ab-icon' + (icon === 'craft' ? ' plain' : '')}><img src={`/figma/cv-${icon}.svg`} alt="" style={icon === 'trust' ? { transform: 'rotate(180deg)' } : undefined} /></span>
            <h3 className="h3">{t}</h3><p className="b2 ink">{d}</p>
          </div>
        ))}
      </section>

      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="big-quote"><span aria-hidden>“</span><h2 className="h2 ab-motto">We create celebrations that honour tradition, embrace craft, and are designed with thoughtful intention.</h2><span aria-hidden>”</span></div>
      </section>

      <section className="wrap ab-process">
        <h2 className="h2">Our process</h2>
        <ol>
          {process.map(([t, d], i) => (
            <li key={t}>
              <img src={`/figma/process-${i + 1}.svg`} alt="" width={237} height={201} />
              <span className="ab-num">{i + 1}</span>
              <div><h3 className="h3">{t}</h3><p className="b1">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section style={{ padding: '64px 0' }}>
        <div className="ab-split" style={{ padding: '80px 120px' }}>
          <div className="ab-text"><h2 className="h2">Our Brand Partnerships</h2><p className="b1 ab-copy">Kalārika works alongside brands and collaborators who align with our values of craft, quality, and cultural sensitivity. Together, we build partnerships that enhance the wedding experience through trust, expertise, and a shared dedication to meaningful design.</p></div>
          <div className="ab-partner-art"><img src="/figma/partner-art-1.svg" alt="" /><img src="/figma/partner-art-2.svg" alt="" /></div>
        </div>
        <div className="ab-logos">
          {logos.map(([f, n, w, crop], k) => (
            <div key={f} className="ab-logo-cell">{k > 0 && <i aria-hidden />}
              <div className="ab-logo" style={{ width: w }}><img src={`/figma/${f}`} alt={n} style={crop ?? { width: '100%', height: '100%', objectFit: 'cover' }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ padding: '40px 0' }}>
        <div className="ab-collab">
          <h2 className="h2">Interested in collaborating with Kalārika? Let’s create meaningful experiences together.</h2>
          <Link href="/contact/" className="btn gold">Contact us</Link>
        </div>
      </section>

      <section className="wrap ab-team">
        <h2 className="h2">Our Core team</h2>
        <div className="ab-team-row">
          {team.map(([n, r, h, l, t, w], k) => (
            <div key={n} className="ab-member">
              <Crop src={`/figma/team-${k + 1}.jpg`} alt={n} ratio="240/234" h={h} l={l} t={t} w={w} style={{ borderRadius: 8 }} />
              <h3 className="h4">{n}</h3><p className="b1 ink">{r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ab-life">
        <div className="wrap stack" style={{ gap: 48 }}>
          <h2 className="h2">Life at Kalārika</h2>
          <div className="stack gap-24">
            <p className="b1 ink" style={{ maxWidth: 685 }}>Life at Kalārika is shaped by collaboration, creativity, and cultural depth. We work across design, craft, and execution to create meaningful celebrations—offering hands-on learning, shared ownership, and the opportunity to build work that truly matters.</p>
            <div className="collage">
              <Crop className="c-a" src="/figma/life-2.jpg" ratio="381/228" h={127.84} l={-14.82} t={-0.21} w={114.76} />
              <Crop className="c-b" src="/figma/life-8.jpg" ratio="288/394" />
              <Crop className="c-c" src="/figma/life-1.jpg" ratio="499/228" h={255.48} l={-8.51} t={-77.66} w={116.73} />
              <Crop className="c-d" src="/figma/life-3.jpg" ratio="381/379" h={106.15} l={0} t={0} w={104.2} />
              <Crop className="c-e" src="/figma/life-4.jpg" ratio="288/213" />
              <Crop className="c-f" src="/figma/life-7.jpg" ratio="288/379" h={100} l={0.09} t={0} w={132.29} />
              <Crop className="c-g" src="/figma/life-5.jpg" ratio="195/183" />
              <Crop className="c-h" src="/figma/life-6.jpg" ratio="195/182" />
            </div>
          </div>
        </div>
        <div className="wrap ab-join"><h2 className="h3">Want to be part of our journey?</h2><Link href="/careers/" className="btn gold" style={{ padding: '16px 64px' }}>Join us</Link></div>
      </section>
    </div>
  );
}
