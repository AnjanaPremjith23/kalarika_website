import Link from 'next/link';
import Crop from '@/components/Crop';
import ContactBlock from '@/components/ContactBlock';
import { jobs } from '@/lib/data';
export const metadata = { title: 'Careers' };

const why: [string, string, React.ReactNode][] = [
  ['Meaningful Work', 'Be part of projects that go beyond decoration- where design, culture, and craft come together to create celebrations with depth and purpose.', <img key="1" src="/figma/cr-why1.svg" alt="" width={44} height={44} />],
  ['Hands-On Learning', 'Gain real-world experience across research, concept development, collaboration, and on-site execution, building skills through practice.', <img key="2" src="/figma/cr-why2.svg" alt="" width={44} height={44} />],
  ['Collaborative Studio Culture', 'Work alongside designers, planners, and artisan communities in an environment built on respect, shared responsibility, and open communication.',
    <span key="3" className="cr-icon3"><img src="/figma/cr-why3a.svg" alt="" width={44} height={44} /><img src="/figma/cr-why3b.svg" alt="" className="cr-icon3-in" /></span>],
];

export default function Careers() {
  return (
    <div>
      <section className="ab-hero plain">
        <Crop src="/figma/cr-hero.jpg" style={{ position: 'absolute', inset: 0 }} h={222.57} l={-0.01} t={-46.25} w={100} />
        <div className="ab-hero-in"><h1 className="h1">Join us!</h1><p className="tagline" style={{ maxWidth: 716 }}>Be part of a team that transforms ideas into lived experiences, blending tradition, design, and purpose.</p></div>
      </section>
      <section className="wrap cr-sec">
        <h2 className="h2">Why join Kalārika ?</h2>
        <div className="cr-why">
          {why.map(([t, d, icon]) => <div key={t} className="cr-why-card">{icon}<h3 className="h4 maroon">{t}</h3><p className="b1 ink">{d}</p></div>)}
        </div>
      </section>
      <section className="wrap cr-sec">
        <h2 className="h2">Open positions</h2>
        <div className="cr-jobs">
          {jobs.map((j) => (
            <div key={j.slug} className="job-card">
              <div className="job-card-in">
                <div className="stack gap-16"><h3 className="h3">{j.title}</h3><span className="job-meta">{j.meta}</span></div>
                <p className="b1">{j.text}</p>
              </div>
              <Link href={`/careers/${j.slug}/`} className="btn gold">Read more →</Link>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap cr-life">
        <div className="cr-life-text">
          <h2 className="h2">Life at Kalārika</h2>
          <p className="b1 ink" style={{ maxWidth: 568 }}>Life at Kalārika is shaped by collaboration, curiosity, and responsibility. From early concepts to on-site installations, team members are involved in building experiences that blend culture, craft, and contemporary design. It’s a place to grow, experiment, and contribute to work that carries real meaning.</p>
          <Link href="/about/" className="btn">Learn more →</Link>
        </div>
        <div className="cr-life-img"><img src="/figma/cr-life.jpg" alt="The Kalārika studio at work" /></div>
      </section>
      <div className="wrap" style={{ padding: '48px 0' }}><ContactBlock /></div>
    </div>
  );
}
