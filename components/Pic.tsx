'use client';
import { useState } from 'react';

/** Image from /public/images/<name>.jpg. Shows a cream placeholder until the file is added. */
export default function Pic({ name, alt = '', h, ratio, className = '', style }: { name: string; alt?: string; h?: number; ratio?: string; className?: string; style?: React.CSSProperties }) {
  const [err, setErr] = useState(false);
  return (
    <div className={'pic ' + className} style={{ height: h, aspectRatio: ratio, ...style }}>
      {!err && <img src={`/images/${name}.jpg`} alt={alt} loading="lazy" onError={() => setErr(true)} />}
      {err && <div className="ph">{alt || 'Image'}</div>}
    </div>
  );
}
