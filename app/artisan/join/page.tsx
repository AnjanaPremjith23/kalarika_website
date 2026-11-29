'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Choice, HelpBanner, NextSteps, Tick } from '@/components/ui';
import { languages } from '@/lib/demo';
import { submit } from '@/lib/api';
import { useStored } from '@/lib/store';

const crafts = ['Embroidery', 'Block printing', 'Weaving', 'Pottery', 'Wood carving', 'Metal work', 'Rangoli', 'Painting', 'Paper craft', 'Other'];
const stepNames = ['About you', 'Your craft', 'Your time', 'Photos', 'Check and send'];

type Form = { name: string; phone: string; city: string; state: string; crafts: string[]; years: string; team: string; hours: string; travel: string; photos: string[]; agree: boolean };
const empty: Form = { name: '', phone: '', city: '', state: '', crafts: [], years: '', team: '', hours: '', travel: '', photos: [], agree: false };

export default function Join() {
  const [lang, setLang] = useStored<string>('lang', '');
  const [step, setStep] = useState(-1);
  const [f, setF] = useStored<Form>('artisan-draft', empty);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const up = (p: Partial<Form>) => setF({ ...f, ...p });

  const check = () => {
    if (step === 0 && (!f.name.trim() || f.phone.replace(/\D/g, '').length !== 10 || !f.city.trim())) return 'Please fill your name, 10-digit mobile number and city.';
    if (step === 1 && (!f.crafts.length || !f.years)) return 'Please choose at least one craft and your years of experience.';
    if (step === 2 && (!f.hours || !f.travel)) return 'Please answer both questions.';
    if (step === 4 && !f.agree) return 'Please tick the box to agree.';
    return '';
  };
  const next = async () => {
    const e = check(); setErr(e); if (e) return;
    if (step < 4) { setStep(step + 1); window.scrollTo(0, 0); return; }
    await submit('artisan-application', { ...f, lang }); setF(empty); setSent(true); window.scrollTo(0, 0);
  };

  if (sent) return (
    <section className="section"><div className="wrap stack gap-24 center" style={{ alignItems: 'center', maxWidth: 720 }}>
      <Tick /><h1 className="h1">Application sent, thank you!</h1><p className="intro">Our team will call you within 3 working days to talk about your craft.</p>
      <div style={{ width: '100%', textAlign: 'left' }}><NextSteps steps={[['We call you', 'To know you and your craft better.'], ['We visit or video call', 'To see your work and workspace.'], ['You join the collective', 'And start getting orders.']]} /></div>
      <Link className="btn" href="/">Back to home</Link>
    </div></section>
  );

  if (step === -1) return (
    <section className="section"><div className="wrap stack gap-32" style={{ maxWidth: 900 }}>
      <div className="stack gap-12 center" style={{ alignItems: 'center' }}><h1 className="h1">Choose your language</h1><p className="intro">भाषा चुनें · ભાષા પસંદ કરો · Choose the language you are most comfortable in.</p></div>
      <div className="grid g4">{languages.map(([n, en]) => <button key={en} className={'langcard' + (lang === en ? ' on' : '')} onClick={() => setLang(en)}><strong className="h4">{n}</strong><span className="meta">{en}</span></button>)}</div>
      <span className="hint center">The site is in English for now. Your choice tells our team which language to call you in.</span>
      <button className="btn" style={{ alignSelf: 'center' }} disabled={!lang} onClick={() => setStep(0)}>Continue</button>
    </div></section>
  );

  const text = (k: keyof Form, label: string, ph = '', mode?: 'numeric') => <label className="field"><span>{label}</span><input className="input" inputMode={mode} placeholder={ph} value={f[k] as string} onChange={(e) => up({ [k]: e.target.value } as Partial<Form>)} /></label>;
  const one = (k: 'years' | 'team' | 'hours' | 'travel', opts: string[]) => <div className="stack gap-12">{opts.map((o) => <Choice key={o} on={f[k] === o} label={o} onClick={() => up({ [k]: o })} />)}</div>;

  return (
    <>
      <section className="section"><div className="wrap stack gap-32" style={{ maxWidth: 800 }}>
        <div className="stack gap-12"><span className="label">Step {step + 1} of 5</span><h1 className="h1">{stepNames[step]}</h1>
          <div className="row gap-8">{stepNames.map((s, i) => <i key={s} style={{ flex: 1, height: 8, borderRadius: 8, background: i <= step ? 'var(--p1)' : 'var(--p2-l20)' }} />)}</div></div>
        <div className="card line stack gap-20 pad-lg" style={{ background: 'var(--white)' }}>
          {step === 0 && <>{text('name', 'Your full name', 'e.g. Neeraj Jain')}{text('phone', 'Mobile number', '10 digits', 'numeric')}<div className="grid g2">{text('city', 'Town or city')}{text('state', 'State')}</div></>}
          {step === 1 && <>
            <strong className="h5">What crafts do you do? (choose all that fit)</strong>
            <div className="pill-tabs">{crafts.map((c) => <button key={c} type="button" className={f.crafts.includes(c) ? 'on' : ''} onClick={() => up({ crafts: f.crafts.includes(c) ? f.crafts.filter((x) => x !== c) : [...f.crafts, c] })}>{c}</button>)}</div>
            <strong className="h5">How many years have you done this?</strong>{one('years', ['Less than 2 years', '2 to 5 years', '5 to 10 years', 'More than 10 years'])}
            <strong className="h5">Do you work with a team?</strong>{one('team', ['Alone', 'With family', 'With a small team (2 to 10)', 'With a big team (more than 10)'])}
          </>}
          {step === 2 && <>
            <strong className="h5">How much time can you give each week?</strong>{one('hours', ['A few hours', 'Half the week', 'Full time'])}
            <strong className="h5">Can you travel to a venue to set up?</strong>{one('travel', ['Yes, anywhere', 'Only in my state', 'No, I work from home'])}
          </>}
          {step === 3 && <>
            <p className="b1">Add 3 to 5 photos of your best work. Clear photos in daylight work best.</p>
            <label className="btn out" style={{ width: 'fit-content', cursor: 'pointer' }}>Choose photos<input type="file" accept="image/*" multiple hidden onChange={(e) => up({ photos: Array.from(e.target.files ?? []).slice(0, 5).map((x) => x.name) })} /></label>
            {f.photos.length > 0 ? <ul className="b2">{f.photos.map((p) => <li key={p}>{p}</li>)}</ul> : <span className="hint">No photos yet. You can skip this and send them on WhatsApp later.</span>}
          </>}
          {step === 4 && <>
            {[['Name', f.name], ['Mobile', '+91 ' + f.phone], ['Place', [f.city, f.state].filter(Boolean).join(', ')], ['Crafts', f.crafts.join(', ')], ['Experience', f.years], ['Team', f.team || '–'], ['Time', f.hours], ['Travel', f.travel], ['Photos', f.photos.length ? `${f.photos.length} added` : 'Will send later'], ['Language', lang]].map(([k, v]) => <div key={k} className="row between gap-16"><span className="muted">{k}</span><b style={{ textAlign: 'right' }}>{v}</b></div>)}
            <label className="row gap-12" style={{ cursor: 'pointer' }}><input type="checkbox" checked={f.agree} onChange={(e) => up({ agree: e.target.checked })} style={{ width: 20, height: 20, accentColor: 'var(--p1)' }} /><span className="b1">I agree that Kalārika can call me about my application.</span></label>
          </>}
          {err && <p className="error" role="alert">{err}</p>}
          <div className="row between gap-16"><button className="btn out" onClick={() => { setErr(''); setStep(step - 1); }}>Back</button><button className="btn" onClick={next}>{step === 4 ? 'Send application' : 'Next'}</button></div>
        </div>
      </div></section>
      <section className="section tight"><HelpBanner title="Prefer to talk?" text="Call us and we will fill the form with you." cta="Call us" /></section>
    </>
  );
}
