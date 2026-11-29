'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/store';

/** Keeps dashboard pages for logged-in users of the right kind. */
export default function Guard({ role, children }: { role: 'couple' | 'artisan'; children: React.ReactNode }) {
  const [session, , ready] = useSession();
  const router = useRouter();
  useEffect(() => {
    if (ready && session?.role !== role) router.replace(role === 'couple' ? '/login/couple/' : '/login/artisan/');
  }, [ready, session, role, router]);
  if (!ready || session?.role !== role) return <div className="section center muted">Loading…</div>;
  return <>{children}</>;
}
