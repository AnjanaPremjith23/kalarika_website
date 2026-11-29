'use client';
import { useState } from 'react';
import Crop from '@/components/Crop';
import Shell from '../Shell';
import { moodboard } from '@/lib/demo';
import { useStored } from '@/lib/store';
export default function Moodboard() {
  const [notes, setNotes] = useStored<string[]>('mood-notes', []);
  const [text, setText] = useState('');
  return (
    <Shell>
      <div className="stack gap-8"><h2 className="h3 ink">Your visual direction</h2><p className="intro">A celebration that feels rich in culture yet refined: traditional craft, immersive installations and meaningful storytelling in every detail.</p></div>
      <div className="mb-board">{moodboard.map((col, i) => <div key={i} className="mb-col">{col.map((m) => m.crop
          ? <Crop key={m.img} className="mb-tile" src={`/figma/${m.img}.jpg`} alt="Moodboard image" h={m.crop[0]} l={m.crop[1]} t={m.crop[2]} w={m.crop[3]} style={{ height: m.h }} />
          : <div key={m.img} className="mb-tile crop" style={{ height: m.h }}><img src={`/figma/${m.img}.jpg`} alt="Moodboard image" loading="lazy" /></div>)}</div>)}</div>
      <form className="card line row gap-16 wrap-row" style={{ background: 'var(--white)' }} onSubmit={(e) => { e.preventDefault(); if (text.trim()) { setNotes([...notes, text.trim()]); setText(''); } }}>
        <input className="input grow" style={{ minWidth: 240 }} placeholder="Tell your designer what you love or want to change…" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn">Send note</button>
      </form>
      {notes.length > 0 && <div className="stack gap-8"><strong className="h5">Notes you sent</strong>{notes.map((n, i) => <div key={i} className="card" style={{ padding: 16 }}>{n} <span className="meta">· Sent</span></div>)}</div>}
    </Shell>
  );
}
