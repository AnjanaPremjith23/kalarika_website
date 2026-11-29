'use client';
import Link from 'next/link';
import { useStored } from '@/lib/store';
import { Answers, computeDirection } from '@/lib/questionnaire';
export default function PreviousResult() {
  const [answers, , ready] = useStored<Answers | null>('answers', null);
  const done = ready && answers && Object.keys(answers).length >= 8;
  return (
    <div className="card line stack gap-12" style={{ background: 'var(--white)' }}>
      <h2 className="h4">Your previous results</h2>
      {done ? (
        <>
          <p className="b1 muted">You have a saved design direction:</p>
          <strong className="h5 maroon">{computeDirection(answers!).name}</strong>
          <Link href="/plan-wedding/result/" className="btn out sm" style={{ width: 'fit-content' }}>See my result</Link>
        </>
      ) : <p className="b1 muted">Pick up where you left off. Results you save appear here.</p>}
    </div>
  );
}
