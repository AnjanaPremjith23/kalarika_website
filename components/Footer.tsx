import Link from 'next/link';
import { Logo } from './Nav';
import { contact } from '@/lib/data';

const col = (title: string, links: [string, string][]) => (
  <div><h4>{title}</h4>{links.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}</div>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div className="stack gap-20">
          <Logo />
          <p className="tagline" style={{ fontSize: 16, margin: 0 }}>Kalārika reflects the soul of Indian weddings. Everything expressed with quiet elegance and cultural depth.</p>
          <div className="stack gap-4" style={{ fontSize: 15 }}>
            <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>
            <a href={contact.phoneHref}>Phone: {contact.phone}</a>
            <span style={{ fontSize: 13, color: 'var(--p2)' }}>{contact.hours}</span>
          </div>
        </div>
        <div className="col-group">
          {col('Site Map', [['Home page', '/'], ['About Us', '/about/'], ['Our Services', '/services/'], ['Plan Wedding', '/plan-wedding/'], ['Blogs', '/blogs/'], ['Careers', '/careers/'], ['Contact Us', '/contact/']])}
        </div>
        <div className="col-group">
          {col('About Us', [['About Kalārika', '/about/'], ['Artisan Collective', '/about/artisan-collective/'], ['Our Social Impact', '/about/social-impact/']])}
          {col('Our Works', [['Gallery', '/gallery/'], ['Weddings by Kalārika', '/weddings/']])}
          {col('Careers', [['Apply as Artisan', '/join-as-artisan/'], ['Apply as Employee', '/careers/']])}
        </div>
        <div className="col-group">
          {col('Log in', [['For couples', '/login/couple/'], ['For artisans', '/login/artisan/']])}
          {col('Help', [['Contact Us', '/contact/'], ['FAQ', '/services/#faq'], ['Report an Issue', '/contact/']])}
          <a href="#top" className="btn gold-out sm" style={{ width: 'fit-content' }}>Back to top</a>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 40, fontSize: 13, color: 'var(--p2)' }}>© {new Date().getFullYear()} Kalārika. All rights reserved.</div>
    </footer>
  );
}
