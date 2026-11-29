'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Answers, Question, allQuestions, labelFor, steps } from '@/lib/questionnaire';
import { useStored } from '@/lib/store';
import { submit } from '@/lib/api';
import { contact } from '@/lib/data';

const Mark = ({ multi, on }: { multi?: boolean; on: boolean }) =>
  multi ? (on ? <img src="/figma/check-on.svg" alt="" width={20} height={20} className="q-mark" /> : <span className="q-box" />)
    : <img src={on ? '/figma/radio-on.svg' : '/figma/radio-off.svg'} alt="" width={20} height={20} className="q-mark" />;

export default function Questionnaire() {
  const router = useRouter();
  const [answers, setAnswers] = useStored<Answers>('answers', {});
  const [step, setStep] = useState(0); // 0..3, 4 = review
  const [missing, setMissing] = useState<string[]>([]);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } top.current?.scrollIntoView({ behavior: 'smooth' }); }, [step]);

  const pick = (q: Question, v: string) => {
    if (q.multi) {
      const cur = (answers[q.id] as string[] | undefined) ?? [];
      setAnswers({ ...answers, [q.id]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] });
    } else setAnswers({ ...answers, [q.id]: v });
    setMissing(missing.filter((m) => m !== q.id));
  };
  const isOn = (q: Question, v: string) => q.multi ? ((answers[q.id] as string[] | undefined) ?? []).includes(v) : answers[q.id] === v;
  const answered = (id: string) => { const a = answers[id]; return Array.isArray(a) ? a.length > 0 : !!a; };
  const next = () => {
    const miss = steps[step].questions.filter((q) => !answered(q.id)).map((q) => q.id);
    if (miss.length) return setMissing(miss);
    setStep(step + 1);
  };
  const numberOf = (id: string) => allQuestions.findIndex((q) => q.id === id) + 1;
  const firstQ = steps.slice(0, Math.min(step, 4)).reduce((n, s) => n + s.questions.length, 0) + 1;
  const allDone = allQuestions.every((q) => answered(q.id));

  const option = (q: Question) => q.options.map((o) => {
    const on = isOn(q, o.value);
    const props = { key: o.value, type: 'button' as const, onClick: () => pick(q, o.value), 'aria-pressed': on };
    const label = <span className="q-label"><Mark multi={q.multi} on={on} /><span>{o.label}</span></span>;
    if (q.kind === 'cards' || q.kind === 'swatch') {
      const top = o.value === 'studio' ? <div className={'q-studio' + (q.kind === 'swatch' ? ' short' : '')}><img src="/figma/studio-mark.svg" alt="" width={55} height={55} /></div>
        : q.kind === 'swatch' ? <div className="q-swatch">{o.swatch!.map((c) => <i key={c} style={{ background: c }} />)}</div>
        : <div className="q-img"><img src={`/figma/${o.image}.jpg`} alt="" /></div>;
      return <button {...props} className={'q-card' + (on ? ' on' : '')}>{top}<span className="q-card-body">{label}{o.hint && <small>{o.hint}</small>}</span></button>;
    }
    if (q.kind === 'pills') return <button {...props} className={'q-pill' + (on ? ' on' : '')}>{label}</button>;
    if (q.kind === 'rows') return <button {...props} className={'q-row' + (on ? ' on' : '')}>{label}</button>;
    return <button {...props} className={'q-tile' + (on ? ' on' : '')}>{label}{o.hint && <small>{o.hint}</small>}</button>;
  });

  return (
    <div>
      <section className="ab-hero plain q-hero">
        <img src="/figma/q-hero.jpg" alt="" />
        <div className="ab-hero-in" style={{ gap: 16 }}>
          <h1 className="h1" style={{ maxWidth: 507 }}>Wedding Design Questionnaire</h1>
          <p className="tagline">Answer a few guided questions about your preferences, venue, and aesthetic direction. Your responses will help us curate a personalised wedding concept rooted in craft and tailored to your celebration.</p>
          <a className="btn gold-out" href={contact.phoneHref} style={{ width: 'fit-content' }}>Call Us For Assistance</a>
        </div>
      </section>
      <div ref={top} className="wrap q-head" style={{ scrollMarginTop: 90 }}>
        <p className="meta">12 questions in 4 short steps · About 3 minutes · Your answers are saved as you go</p>
        <div className="stack gap-12">
          <div className="q-prog-label"><b>{step < 4 ? `Step ${step + 1} of 4` : 'Review'}</b><span>·</span><span>{step < 4 ? `Questions ${firstQ}–${firstQ + steps[step].questions.length - 1} of 12` : allDone ? 'All 12 questions answered' : 'Some questions still need an answer'}</span></div>
          <div className="q-stepper">
            {steps.map((s, i) => {
              const done = i < step; const now = i === step;
              return <div key={s.short} className={done ? 'done' : now ? 'now' : ''}><i />{done ? <span className="q-done"><img src="/figma/check-sm.svg" alt="" width={14} height={14} />{s.short}</span> : <span>{s.short}</span>}</div>;
            })}
          </div>
        </div>
      </div>

      <section className="wrap q-body">
        {step < 4 ? (
          <>
            <div className="stack gap-8"><h2 className="h3 maroon">{steps[step].title}</h2><p className="b1 ink" style={{ margin: 0 }}>{steps[step].intro}</p></div>
            {steps[step].questions.map((q) => (
              <fieldset key={q.id} className="q-q" aria-invalid={missing.includes(q.id)}>
                <div className="q-qhead"><legend className="h4 maroon">{numberOf(q.id)}. {q.title}</legend>{q.hint && <span className="meta">{q.hint}</span>}</div>
                {missing.includes(q.id) && <span className="error">Please choose an answer to continue.</span>}
                <div className={'q-opts k-' + (q.kind ?? 'list')}>{option(q)}</div>
              </fieldset>
            ))}
          </>
        ) : (
          <>
            <div className="stack gap-8"><h2 className="h3 maroon">Review Your Answers</h2><p className="b1 ink" style={{ margin: 0 }}>Check your choices before we create your design direction. Use Edit to change any step.</p></div>
            <div className="q-review">
              {steps.map((s, i) => (
                <div key={s.title} className="q-rcard">
                  <div className="q-rhead"><h3 className="h5 maroon">Step {i + 1} · {s.short}</h3><button onClick={() => setStep(i)}>Edit</button></div>
                  <hr />
                  {s.questions.map((q) => <div key={q.id} className="q-rrow"><span className="meta">{q.short}</span><span className="b1 ink">{labelFor(q.id, answers[q.id])}</span></div>)}
                </div>
              ))}
            </div>
          </>
        )}

        <div className="q-nav">
          {step === 0 ? <Link className="btn out" href="/plan-wedding/">← Plan Wedding</Link> : <button className="btn out" onClick={() => setStep(step - 1)}>{step === 4 ? '← Back to Step 4' : '← Back'}</button>}
          <span className="q-spacer" />
          <span className="meta">{step < 3 ? `Next: ${steps[step + 1].short}` : step === 3 ? 'Next: Review your answers' : 'You can still edit after this'}</span>
          {step < 3 && <button className="btn" onClick={next}>Continue →</button>}
          {step === 3 && <button className="btn" onClick={next}>Review Answers →</button>}
          {step === 4 && <button className="btn" disabled={!allDone} onClick={async () => { await submit('questionnaire', answers); router.push('/plan-wedding/result/'); }}>See My Design Direction</button>}
        </div>
      </section>
    </div>
  );
}
