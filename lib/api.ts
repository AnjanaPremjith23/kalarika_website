'use client';
// One place for everything that would go to a server.
// Today it stores submissions in the browser (demo). To go live, replace the body of submit()
// with a call to your backend, e.g. Supabase: await supabase.from(kind).insert(data).
import { load, save } from './store';

export type FormKind = 'contact' | 'quote' | 'career' | 'artisan-application' | 'questionnaire';

export async function submit(kind: FormKind, data: Record<string, unknown>) {
  const all = load<Record<string, unknown>[]>('submissions:' + kind, []);
  all.push({ ...data, at: new Date().toISOString() });
  save('submissions:' + kind, all);
  await new Promise((r) => setTimeout(r, 400));
  return { ok: true };
}
