import Link from 'next/link';
import { notFound } from 'next/navigation';
import { jobs } from '@/lib/data';
import ApplyForm from './ApplyForm';
export function generateStaticParams() { return jobs.map((j) => ({ slug: j.slug })); }
export default async function Job({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const j = jobs.find((x) => x.slug === slug);
  if (!j) notFound();
  return (
    <section className="section">
      <div className="narrow stack gap-24">
        <Link href="/careers/" className="link">← All positions</Link>
        <div className="stack gap-8"><h1 className="h1">{j.title}</h1><span className="meta">{j.meta}</span><p className="intro">{j.text}</p></div>
        <div className="card line"><ApplyForm job={j.title} /></div>
      </div>
    </section>
  );
}
