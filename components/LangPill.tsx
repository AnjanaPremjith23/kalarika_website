'use client';
import { useStored } from '@/lib/store';
import { languages } from '@/lib/demo';
/** Language switch shown on artisan pages (Figma "Language switch"). Translations can be added per language later; the choice is remembered. */
export default function LangPill() {
  const [lang, setLang] = useStored('lang', 'English');
  return (
    <label className="lang">
      <img src="/figma/lang.svg" alt="" width={24} height={24} />
      <span className="lang-now">Language: {lang}</span>
      <span className="lang-change">Change ▾</span>
      <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Change language">{languages.map(([n, en]) => <option key={en} value={en}>{n === en ? en : `${n} · ${en}`}</option>)}</select>
    </label>
  );
}
