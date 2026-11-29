import Link from 'next/link';
import { HomeContactForm, HomeHero, Moments, Testimonies } from './HomeParts';
import { contact } from '@/lib/data';

const pvm = [
  ['purpose', 'Purpose', 'To create meaningful celebration spaces that feel beautiful and authentic, support skilled artisans, and build an honest, sustainable design practice.'],
  ['mission', 'Mission', 'To design and deliver high-quality cultural experiences by working closely with artisans, ensuring fair pay and reliable execution and a sustainable way to provide decor.'],
  ['vision', 'Vision', 'To be India’s most trusted premium design studio, known for blending traditional Indian art and craft into modern celebrations responsibly.'],
];
const stats = [['120 +', 'Successful Weddings'], ['150 +', 'Artisans Enrolled'], ['1240 +', 'Decor Elements and Artefacts Made'], ['5', 'Different Artforms Integrated']];
const plan = [
  ['View Our Packages', 'Explore thoughtfully curated packages designed to suit different visions, scales, and celebrations.', '/services/', 'View Packages'],
  ['View Our Gallery', 'Explore moments we’ve brought to life, each designed with care, culture, and timeless beauty.', '/gallery/', 'View Gallery'],
  ['Contact Kalārika', 'Let’s craft something beautiful together.Contact Kalārika to start planning a wedding that truly reflects your story.', '/contact/', 'Contact Us'],
];

export default function Home() {
  return (
    <div className="home">
      <HomeHero />
      <div className="wrap home-body">
        <section className="pvm-wrap">
          <div className="big-quote"><span aria-hidden>“</span><h2 className="h2">Every celebration carries a story , we design spaces that let it be felt</h2><span aria-hidden>”</span></div>
          <div className="grid g3 cards-21">
            {pvm.map(([icon, t, d]) => (
              <div key={t} className="card pvm"><img src={`/figma/icon-${icon}.svg`} alt="" width={44} height={44} /><h3 className="h4">{t}</h3><p className="b1">{d}</p></div>
            ))}
          </div>
        </section>

        <section className="stats">
          {stats.map(([n, l], k) => <div key={l} className="stat">{k > 0 && <i aria-hidden />}<div><strong>{n}</strong><span>{l}</span></div></div>)}
        </section>

        <section className="stack plan-wrap">
          <h2 className="h2">Let’s Plan Your Wedding</h2>
          <div className="grid g3 cards-21">
            {plan.map(([t, d, h, c]) => (
              <div key={t} className="card cta-card"><h3 className="h4">{t}</h3><p className="b1">{d}</p><Link href={h} className="btn gold">{c}</Link></div>
            ))}
          </div>
        </section>

        <section><Moments /></section>

        <section className="q-banner">
          <h2 className="h2">Unable to visualise your wedding ?</h2>
          <p className="intro">Let us guide you with thoughtful suggestions that match your style, traditions, and dreams. Answer a few questions and discover a plan crafted around you.</p>
          <Link href="/plan-wedding/" className="btn gold">Take the questionnaire</Link>
        </section>

        <section><Testimonies /></section>
      </div>

      <section className="home-contact">
        <div className="hc-left">
          <div className="stack gap-32">
            <h2 className="h2">Contact Us</h2>
            <p className="intro">We’re here to listen and help!<br />Every great celebration begins with a simple conversation.<br />Reach out to us, and together we’ll bring your traditions to life.</p>
          </div>
          <div className="stack gap-24">
            <a className="hc-line" href={`mailto:${contact.email}`}><img src="/figma/mail.svg" alt="" width={20} height={16} />{contact.email}</a>
            <span className="hc-line"><img src="/figma/phone.svg" alt="" width={18} height={18} /><a href="tel:+919999444450">+919999444450</a> | <a href="tel:+918889444450">+918889444450</a></span>
          </div>
          <a className="btn out" href={contact.whatsappHref} target="_blank" rel="noreferrer" style={{ width: 'fit-content' }}>Chat on Whatsapp <img src="/figma/whatsapp-b.svg" alt="" width={15} height={15} /></a>
        </div>
        <HomeContactForm />
      </section>
    </div>
  );
}
