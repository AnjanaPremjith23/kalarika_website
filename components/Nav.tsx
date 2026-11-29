'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSession } from '@/lib/store';

const menu = [
  { label: 'About Us', items: [['About Kalārika', '/about/'], ['Artisan Collective', '/about/artisan-collective/'], ['Our Social Impact', '/about/social-impact/']] },
  { label: 'Our Services', href: '/services/' },
  { label: 'Our Works', items: [['Gallery', '/gallery/'], ['Weddings by Kalārika', '/weddings/']] },
  { label: 'Plan Wedding', href: '/plan-wedding/' },
  { label: 'Blogs', href: '/blogs/' },
  { label: 'Careers', items: [['Apply as Artisan', '/join-as-artisan/'], ['Apply as Employee', '/careers/']] },
] as const;

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Kalārika home">
      <span className="mark-l" aria-hidden>क</span>
      <span><b>Kalārika</b><i>Crafting sacred moments</i></span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [session] = useSession();
  const account = session ? (session.role === 'couple' ? '/dashboard/' : '/artisan/home/') : '/login/';
  return (
    <header className="nav">
      <div className="wrap bar-in">
        <Logo />
        <nav className="menu" aria-label="Main">
          {menu.map((m) => 'items' in m ? (
            <div key={m.label}>
              <button aria-haspopup="true">{m.label} <span aria-hidden>▾</span></button>
              <div className="drop">{m.items.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
            </div>
          ) : <Link key={m.label} href={m.href}>{m.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link href="/contact/" className="btn gold sm">Contact Us</Link>
          <Link href={account} className="avatar-btn" aria-label={session ? 'My dashboard' : 'Log in'} title={session ? 'My dashboard' : 'Log in'}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>
          </Link>
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? '×' : '☰'}</button>
        </div>
      </div>
      <div className={'mobile-menu' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
        {menu.map((m) => 'items' in m ? (
          <div key={m.label} className="stack">
            <span style={{ padding: '12px 4px 4px', color: 'var(--p2)', fontSize: 14 }}>{m.label}</span>
            {m.items.map(([l, h]) => <Link key={h} href={h} className="sub">{l}</Link>)}
          </div>
        ) : <Link key={m.label} href={m.href}>{m.label}</Link>)}
        <Link href="/contact/">Contact Us</Link>
        <Link href={account}>{session ? 'My dashboard' : 'Log in'}</Link>
      </div>
    </header>
  );
}
