import Link from 'next/link';
import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
import { contact, testimonials, weddings } from '@/lib/data';
import HomeContact from './HomeContact';

export default function Home() {
  return (
    <>
      <Hero image="home-hero" title="Traditions come true" text="A wedding design studio bringing India’s living art traditions into your celebration.">
        <div className="row gap-12 wrap-row">
          <Link href="/plan-wedding/" className="btn gold">Take the questionnaire</Link>
          <Link href="/services/" className="btn gold-out">View packages</Link>
        </div>
      </Hero>

      <section className="section">
        <div className="wrap stack gap-40">
          <h2 className="h2 center" style={{ maxWidth: 820, margin: '0 auto' }}>“Every celebration carries a story, we design spaces that let it be felt”</h2>
          <div className="grid g3">
            {[['Purpose', 'To create meaningful celebration spaces that feel beautiful and authentic, support skilled artisans, and build an honest, sustainable design practice.'],
              ['Mission', 'To design and deliver high-quality cultural experiences by working closely with artisans, ensuring fair pay, reliable execution and a sustainable way to provide décor.'],
              ['Vision', 'To be India’s most trusted premium design studio, known for blending traditional Indian art and craft into modern celebrations responsibly.']].map(([t, d]) => (
              <div key={t} className="card stack gap-12"><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band section tight">
        <div className="wrap grid g4 center">
          {[['120+', 'Successful Weddings'], ['150+', 'Artisans Enrolled'], ['1240+', 'Décor Elements and Artefacts Made'], ['12+', 'Different Art Forms Integrated']].map(([n, l]) => (
            <div key={l} className="stack gap-4"><span className="h1 cream">{n}</span><span className="b1" style={{ color: 'var(--p2)' }}>{l}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Let’s Plan Your Wedding</h2>
          <div className="grid g3">
            {[['View Our Packages', 'Structured offerings built around distinct cultural aesthetics, with starting prices and guest ranges.', '/services/', 'View Packages'],
              ['View Our Gallery', 'See Zardosi, Meenakari, Warli and Rogan work in real weddings.', '/gallery/', 'View Gallery'],
              ['Contact Kalārika', 'Have a venue or a strong idea in mind? Talk to our team and refine it together.', '/contact/', 'Contact Us']].map(([t, d, h, c]) => (
              <div key={t} className="card stack gap-12"><h3 className="h4">{t}</h3><p className="b1 muted grow">{d}</p><Link href={h} className="btn out sm" style={{ width: 'fit-content' }}>{c}</Link></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-soft">
        <div className="wrap stack gap-32">
          <h2 className="h2 center">Moments Shaped by Kalārika</h2>
          <div className="grid g4">
            {weddings.map((w) => (
              <Link key={w.slug} href={`/weddings/${w.slug}/`} className="stack gap-12">
                <Pic name={w.image} alt={w.title} ratio="4/5" />
                <span className="h5 maroon">{w.title}</span>
                <span className="meta">{w.location}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Unable to visualise your wedding?" text="Let us guide you with thoughtful suggestions that match your style, traditions and dreams. Answer a few questions and discover a plan crafted around you." cta="Take Questionnaire" href="/plan-wedding/" />

      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Testimonies</h2>
          <div className="grid g3">
            {testimonials.map((t) => (
              <figure key={t.who} className="card stack gap-16" style={{ margin: 0 }}>
                <blockquote className="tagline maroon" style={{ margin: 0, fontStyle: 'italic', fontSize: 18 }}>“{t.quote}”</blockquote>
                <figcaption className="meta">— {t.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-soft">
        <div className="wrap side">
          <div className="stack gap-16">
            <h2 className="h2">Contact Us</h2>
            <p className="intro">We are here to help you choose the right styling and bring your vision to life.</p>
            <a className="link" href={contact.phoneHref}>📞 {contact.phone}</a>
            <a className="link" href={`mailto:${contact.email}`}>✉️ {contact.email}</a>
          </div>
          <HomeContact />
        </div>
      </section>
    </>
  );
}
