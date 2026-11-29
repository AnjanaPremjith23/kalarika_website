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

/** The Kalārika logo exactly as in Figma: mark, word mark and tagline. */
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Kalārika home">
      <img className="lm" src="/figma/logo-mark.svg" alt="" />
      <img className="lw" src="/figma/logo-word.svg" alt="Kalārika" />
      <span className="lt">Crafting sacred moments</span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [session] = useSession();
  const account = session ? (session.role === 'couple' ? '/dashboard/' : '/artisan/home/') : '/login/';
  return (
    <header className="nav" id="top">
      <div className="bar-in">
        <Logo />
        <nav className="menu" aria-label="Main">
          {menu.map((m) => 'items' in m ? (
            <div key={m.label}>
              <button aria-haspopup="true">{m.label} <img src="/figma/chevron.svg" alt="" /></button>
              <div className="drop">{m.items.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
            </div>
          ) : <Link key={m.label} href={m.href}>{m.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link href="/contact/" className="btn gold">Contact Us</Link>
          <Link href={account} className="avatar-btn" aria-label={session ? 'My dashboard' : 'Log in'} title={session ? 'My dashboard' : 'Log in'}>
            <img src="/figma/account-person.svg" alt="" />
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
