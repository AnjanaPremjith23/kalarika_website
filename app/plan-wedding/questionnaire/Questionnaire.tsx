'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Pic from '@/components/Pic';
import { Choice } from '@/components/ui';
import { Answers, Question, allQuestions, labelFor, steps } from '@/lib/questionnaire';
import { useStored } from '@/lib/store';
import { submit } from '@/lib/api';
import { contact } from '@/lib/data';

export default function Questionnaire() {
  const router = useRouter();
  const [answers, setAnswers] = useStored<Answers>('answers', {});
  const [step, setStep] = useState(0); // 0..3, 4 = review
  const [missing, setMissing] = useState<string[]>([]);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => { top.current?.scrollIntoView({ behavior: 'smooth' }); }, [step]);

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
  const first = steps.slice(0, Math.min(step, 4)).reduce((n, s) => n + s.questions.length, 0) + 1;

  return (
    <section className="section" ref={top} style={{ scrollMarginTop: 90 }}>
      <div className="wrap stack gap-32" style={{ maxWidth: 1000 }}>
        <div className="row between start wrap-row gap-16">
          <div className="stack gap-8"><h1 className="h1">Wedding Design Questionnaire</h1><p className="meta">12 questions in 4 short steps · About 3 minutes · Your answers are saved as you go</p></div>
          <a className="btn out sm" href={contact.phoneHref}>📞 Call us for assistance</a>
        </div>
        <div className="stack gap-12">
          <div className="row between"><strong className="maroon">{step < 4 ? `Step ${step + 1} of 4` : 'Review'}</strong>{step < 4 && <span className="meta">Questions {first}–{first + steps[step].questions.length - 1} of 12</span>}</div>
          <div className="steps" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {steps.map((s, i) => <div key={s.short} className={i < step ? 'done' : i === step ? 'now' : ''}>{i < step ? '✓ ' : ''}{s.short}</div>)}
          </div>
        </div>

        {step < 4 ? (
          <div className="card line stack gap-40" style={{ background: 'var(--white)' }}>
            <div className="stack gap-8"><h2 className="h3">{steps[step].title}</h2><p className="b1 muted">{steps[step].intro}</p></div>
            {steps[step].questions.map((q) => (
              <fieldset key={q.id} className="stack gap-16" style={{ border: 0, margin: 0, padding: 0 }} aria-invalid={missing.includes(q.id)}>
                <legend className="h4 ink" style={{ marginBottom: 6 }}>{numberOf(q.id)}. {q.title}</legend>
                {q.hint && <span className="b2">{q.hint}</span>}
                {missing.includes(q.id) && <span className="error">Please choose an answer to continue.</span>}
                {q.kind === 'cards' && (
                  <div className="grid g3" style={{ gap: 16 }}>{q.options.map((o) => (
                    <button key={o.value} type="button" className={'pic-choice' + (isOn(q, o.value) ? ' on' : '')} onClick={() => pick(q, o.value)} aria-pressed={isOn(q, o.value)}>
                      {o.image ? <Pic name={o.image} alt={o.label} ratio="3/2" /> : <div className="pic" style={{ aspectRatio: '3/2', display: 'grid', placeItems: 'center', color: 'var(--p1)', fontSize: 28 }}>✦</div>}
                      <span className="row gap-12 start"><span className={'mark' + (q.multi ? ' sq' : '')} /><span><b className="maroon">{o.label}</b>{o.hint && <small style={{ display: 'block', color: 'var(--muted)' }}>{o.hint}</small>}</span></span>
                    </button>))}</div>
                )}
                {q.kind === 'swatch' && (
                  <div className="grid g3" style={{ gap: 16 }}>{q.options.map((o) => (
                    <button key={o.value} type="button" className={'pic-choice' + (isOn(q, o.value) ? ' on' : '')} onClick={() => pick(q, o.value)} aria-pressed={isOn(q, o.value)}>
                      {o.swatch && o.swatch.length ? <div className="swatch">{o.swatch.map((c) => <i key={c} style={{ background: c }} />)}</div> : <div className="swatch" style={{ background: 'var(--p2-l20)', display: 'grid', placeItems: 'center', color: 'var(--p1)' }}>✦</div>}
                      <span className="row gap-12 start"><span className="mark" /><span><b className="maroon">{o.label}</b><small style={{ display: 'block', color: 'var(--muted)' }}>{o.hint}</small></span></span>
                    </button>))}</div>
                )}
                {q.kind === 'pills' && <div className="row gap-12 wrap-row">{q.options.map((o) => <Choice key={o.value} on={isOn(q, o.value)} label={o.label} onClick={() => pick(q, o.value)} />)}</div>}
                {q.kind === 'list' && <div className="grid g2" style={{ gap: 12 }}>{q.options.map((o) => <Choice key={o.value} multi={q.multi} on={isOn(q, o.value)} label={o.label} hint={o.hint} onClick={() => pick(q, o.value)} />)}</div>}
              </fieldset>
            ))}
          </div>
        ) : (
          <div className="card line stack gap-24" style={{ background: 'var(--white)' }}>
            <div className="stack gap-8"><h2 className="h3">Check your answers</h2><p className="b1 muted">Change anything before you see your design direction.</p></div>
            {steps.map((s, i) => (
              <div key={s.title} className="card stack gap-12">
                <div className="row between"><h3 className="h4">{s.title}</h3><button className="link" style={{ background: 'none', border: 0 }} onClick={() => setStep(i)}>✎ Change</button></div>
                {s.questions.map((q) => <div key={q.id} className="row gap-16 start wrap-row"><span className="b2" style={{ flex: '0 0 300px', maxWidth: '100%' }}>{numberOf(q.id)}. {q.title}</span><strong className="b1">{labelFor(q.id, answers[q.id])}</strong></div>)}
              </div>
            ))}
          </div>
        )}

        <div className="row between gap-16 wrap-row">
          {step === 0 ? <Link className="btn out" href="/plan-wedding/">← Plan Wedding</Link> : <button className="btn out" onClick={() => setStep(step - 1)}>← Back</button>}
          {step < 3 && <button className="btn" onClick={next}>Next: {steps[step + 1].short} →</button>}
          {step === 3 && <button className="btn" onClick={next}>Review Answers →</button>}
          {step === 4 && <button className="btn" onClick={async () => { await submit('questionnaire', answers); router.push('/plan-wedding/result/'); }}>See My Design Direction →</button>}
        </div>
      </div>
    </section>
  );
}
