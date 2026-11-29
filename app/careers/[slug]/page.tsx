import { notFound } from 'next/navigation';
import { jobs } from '@/lib/data';
import ApplyForm from './ApplyForm';
export function generateStaticParams() { return jobs.map((j) => ({ slug: j.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: jobs.find((j) => j.slug === slug)?.title }; }

export default async function Job({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const j = jobs.find((x) => x.slug === slug);
  if (!j) notFound();
  return (
    <div>
      <section className="ab-hero plain job-hero">
        <img src="/figma/job-hero.jpg" alt="" />
        <div className="ab-hero-in"><div className="job-head"><h1 className="h1">{j.title}</h1><span className="h5">{j.meta}</span></div></div>
      </section>
      <section className="wrap cr-jobs" style={{ padding: '48px 0' }}>
        <div className="job-card"><div className="job-card-in"><h2 className="h3">Overview</h2>
          <div className="b1"><p>{j.overview ?? j.text}</p>{j.salary && <ul><li>{j.salary}</li></ul>}</div></div></div>
        {j.qualifications && <div className="job-card"><div className="job-card-in"><h2 className="h3">Qualification</h2><ul className="b1">{j.qualifications.map((q) => <li key={q}>{q}</li>)}</ul></div></div>}
        {j.responsibilities && <div className="job-card"><div className="job-card-in"><h2 className="h3">Responsibilities</h2><ul className="b1">{j.responsibilities.map((q) => <li key={q}>{q}</li>)}</ul></div></div>}
        {j.skills && <div className="job-card"><div className="job-card-in"><h2 className="h3">Skills required</h2><div className="b1"><p>{j.skills}</p><p>Core Skills:<br />{j.coreSkills}</p></div></div></div>}
      </section>
      <section className="wrap" style={{ paddingBottom: 75 }}><ApplyForm job={j.title} /></section>
    </div>
  );
}
