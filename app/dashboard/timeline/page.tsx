'use client';
import Shell from '../Shell';
import { currentStage, stages } from '@/lib/demo';
export default function Timeline() {
  return (
    <Shell>
      <div className="stack gap-8"><h2 className="h3 ink">Your wedding timeline</h2><p className="b1 muted">Six stages from first meeting to the wedding day. You only need to act where it says “Your part”.</p></div>
      <ol className="stack gap-16" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {stages.map((s, i) => {
          const done = i < currentStage, now = i === currentStage;
          return (
            <li key={s.title} className={'card row gap-24 start' + (now ? ' strong' : ' line')} style={{ background: now ? 'var(--p2-l20)' : 'var(--white)', alignItems: done ? 'center' : 'flex-start' }}>
              <span className={'num' + (done || now ? '' : ' ghost')}>{done ? '✓' : i + 1}</span>
              <div className="stack gap-12 grow">
                <div className="row between gap-12 wrap-row"><h3 className={now ? 'h4' : 'h5 ' + (done ? 'maroon' : 'ink')}>{s.title}</h3><span className={'chip ' + (done ? 'done' : now ? 'now' : 'next')}>{s.when}</span></div>
                {!done && <p className="b1 muted">{s.desc}</p>}
                {s.you && !done && <span className="b1" style={{ background: now ? 'var(--p2-l30)' : 'var(--p2-l20)', padding: '8px 14px', borderRadius: 10, width: 'fit-content' }}><b className="maroon">Your part:</b> {s.you}</span>}
              </div>
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}
