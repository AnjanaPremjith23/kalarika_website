import Link from 'next/link';
import { Hero } from '@/components/ui';
import { jobs } from '@/lib/data';
export const metadata = { title: 'Careers' };
export default function Careers() {
  return (
    <>
      <Hero image="careers-hero" title="Join us!" text="Be part of a team that turns ideas into lived experiences, blending tradition, design and purpose." />
      <section className="section">
        <div className="wrap stack gap-32">
          <h2 className="h2">Why join Kalārika?</h2>
          <div className="grid g3">
            {[['Meaningful Work', 'Projects where design, culture and craft come together to create celebrations with depth and purpose.'], ['Hands-On Learning', 'Real experience across research, concept development, collaboration and on-site execution.'], ['Collaborative Studio Culture', 'Work alongside designers, planners and artisan communities, with respect and open communication.']].map(([t, d]) => (
              <div key={t} className="card stack gap-8"><h3 className="h4">{t}</h3><p className="b1 muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section band-soft">
        <div className="wrap stack gap-20">
          <h2 className="h2">Open positions</h2>
          {jobs.map((j) => (
            <div key={j.slug} className="card line row between wrap-row gap-16" style={{ background: 'var(--white)' }}>
              <div className="stack gap-4 grow"><h3 className="h4">{j.title}</h3><span className="meta">{j.meta}</span><p className="b1 muted">{j.text}</p></div>
              <Link href={`/careers/${j.slug}/`} className="btn">Apply</Link>
            </div>
          ))}
          <div className="card row between wrap-row gap-16"><div className="stack gap-4"><h3 className="h4">Are you an artisan?</h3><p className="b1 muted">Join our artisan collective instead. It takes about 10 minutes.</p></div><Link href="/join-as-artisan/" className="btn out">Apply as Artisan</Link></div>
        </div>
      </section>
    </>
  );
}
