'use client';
import Link from 'next/link';
import { useStored } from '@/lib/store';
import { Answers, computeDirection } from '@/lib/questionnaire';

/** "Your Previous Results": shows the saved design direction as a maroon card, as in Figma. */
export default function PreviousResult() {
  const [answers, , ready] = useStored<Answers | null>('answers', null);
  const done = ready && answers && Object.keys(answers).length >= 8;
  if (!done) return <p className="b1" style={{ color: 'var(--muted)' }}>No saved results yet. Take the questionnaire and your design direction will appear here.</p>;
  const d = computeDirection(answers!);
  return (
    <div className="pw-results">
      <Link href="/plan-wedding/result/" className="pw-res">
        <div className="stack gap-16">
          <div className="pw-res-img"><img src="/figma/pw-res1.jpg" alt="" /></div>
          <h3 className="h4">{d.name}</h3>
          <p className="b1">{d.summary}</p>
        </div>
        <span className="pw-res-link">View Result →</span>
      </Link>
    </div>
  );
}
