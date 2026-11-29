'use client';
import { useStored } from '@/lib/store';
import { languages } from '@/lib/demo';
/** Language switch shown on artisan pages. Translations can be added per language later; the choice is remembered. */
export default function LangPill() {
  const [lang, setLang] = useStored('lang', 'English');
  return (
    <label className="lang"><span aria-hidden>文A</span> Language:
      <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">{languages.map(([n, en]) => <option key={en} value={en}>{n === en ? en : `${n} · ${en}`}</option>)}</select>
    </label>
  );
}
