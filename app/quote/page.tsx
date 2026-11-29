import { Suspense } from 'react';
import QuoteForm from './QuoteForm';
export const metadata = { title: 'Get a Quote' };
export default function Quote() { return <Suspense fallback={<div className="section center muted">Loading…</div>}><QuoteForm /></Suspense>; }
