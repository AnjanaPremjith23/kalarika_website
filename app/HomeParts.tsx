'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { submit } from '@/lib/api';

const heroSlides = ['home-hero', 'home-hero-2', 'home-hero-3', 'home-hero-4', 'home-hero-5'];

export function HomeHero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % heroSlides.length), 6000); return () => clearInterval(t); }, []);
  return (
    <section className="hh">
      {heroSlides.map((s, k) => <img key={s} src={`/figma/${s}.jpg`} alt="" className={k === i ? 'on' : ''} />)}
      <div className="hh-in">
        <div className="hh-text">
          <h1 className="h1">Traditions come true</h1>
          <p className="tagline">An unforgettable beginning shaped by heritage, emotion, and thoughtful details.</p>
        </div>
        <div className="hh-btns"><Link href="/contact/" className="btn gold">Contact Us</Link><Link href="/weddings/" className="btn gold-out">Explore our works</Link></div>
      </div>
      <div className="dots hh-dots">{heroSlides.map((s, k) => <button key={s} aria-label={`Slide ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
    </section>
  );
}

const moments = [
  ['moment-1', 'Traditional entrance with warm lighting.'],
  ['moment-2', 'A hand-crafted backdrop for the ceremony.'],
  ['moment-3', 'Details that carry the couple’s story.'],
  ['moment-4', 'Craft woven into every corner of the venue.'],
  ['moment-5', 'Rituals framed by living art traditions.'],
];

export function Moments() {
  const [i, setI] = useState(0);
  const n = moments.length;
  const at = (d: number) => moments[(i + d + n) % n][0];
  return (
    <div className="moments">
      <button className="arrow" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><img src="/figma/arrow-left.svg" alt="" /></button>
      <div className="m-mid">
        <h2 className="h2">Moments Shaped By Kalārika</h2>
        <div className="m-stack">
          <img className="m-far l" src={`/figma/${at(2)}.jpg`} alt="" />
          <img className="m-far r" src={`/figma/${at(-2)}.jpg`} alt="" />
          <img className="m-near l" src={`/figma/${at(-1)}.jpg`} alt="" />
          <img className="m-near r" src={`/figma/${at(1)}.jpg`} alt="" />
          <img className="m-main" src={`/figma/${at(0)}.jpg`} alt={moments[i][1]} />
        </div>
        <p className="h5 ink center m-cap">{moments[i][1]}</p>
      </div>
      <button className="arrow" aria-label="Next" onClick={() => setI((i + 1) % n)}><img src="/figma/arrow-right.svg" alt="" style={{ transform: 'rotate(180deg)' }} /></button>
    </div>
  );
}

const testimonies: { img: string; pos?: string; quote: string; who: string }[] = [
  { img: 'testimony-1', quote: '“Kalarika brought our wedding vision to life in the most beautiful way. Every detail felt rooted in tradition yet thoughtfully designed for us. It truly felt personal, elegant, and unforgettable.”', who: '-Vidhi & Darshan' },
  { img: 'moment-3', quote: '“The artisans’ work made our wedding unforgettable. Our guests still talk about the hand-painted Warli backdrop.”', who: '-Samya & Arjun' },
  { img: 'testimony-3', quote: '“Clear pricing, constant updates and a team that genuinely cared. We always knew what was happening.”', who: '-Megha & Kunal' },
  { img: 'testimony-4', pos: 'center 35%', quote: '“Every corner of the venue told a story. It felt like our families’ traditions, made beautiful.”', who: '-Riya & Kabir' },
];

export function Testimonies() {
  const [i, setI] = useState(0);
  const n = testimonies.length; const t = testimonies[i];
  return (
    <div className="testi">
      <h2 className="h2">Testimonies</h2>
      <div className="t-row">
        <button className="arrow" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}><img src="/figma/arrow-left.svg" alt="" /></button>
        <figure className="t-card">
          <img src={`/figma/${t.img}.jpg`} alt="" style={t.pos ? { objectPosition: t.pos } : undefined} />
          <div className="t-body">
            <blockquote className="quote-text">{t.quote}</blockquote>
            <figcaption><span className="quote-text">{t.who}</span><Link href="/weddings/" className="t-more">Read More →</Link></figcaption>
          </div>
        </figure>
        <button className="arrow" aria-label="Next" onClick={() => setI((i + 1) % n)}><img src="/figma/arrow-right.svg" alt="" style={{ transform: 'rotate(180deg)' }} /></button>
      </div>
      <div className="dots maroon">{testimonies.map((x, k) => <button key={k} aria-label={`Testimony ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
    </div>
  );
}

export function HomeContactForm() {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', message: '' });
  const [err, setErr] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const words = f.message.trim() ? f.message.trim().split(/\s+/).length : 0;
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.first || !f.last || !f.phone || !f.email) return setErr('Please fill in all the fields marked *.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please check your email address.');
    if (words > 400) return setErr('Please keep your message under 400 words.');
    await submit('contact', f); router.push('/thanks/contact/');
  }
  return (
    <form className="hc-form" onSubmit={onSubmit} noValidate>
      <div className="hc-fields">
        <div className="hc-two">
          <label><span>First Name *</span><input value={f.first} onChange={set('first')} autoComplete="given-name" /></label>
          <label><span>Last Name *</span><input value={f.last} onChange={set('last')} autoComplete="family-name" /></label>
        </div>
        <div className="hc-two">
          <label><span>Phone number *</span><input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
          <label><span>Email *</span><input value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
        </div>
        <label><span>How can we help you ?</span>
          <div className="hc-msg"><textarea value={f.message} onChange={set('message')} placeholder="Enter your message..." /><small>{words}/400 words</small></div>
        </label>
        {err && <p className="error" role="alert">{err}</p>}
      </div>
      <button className="btn">Submit Enquiry</button>
    </form>
  );
}
