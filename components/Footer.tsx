import Link from 'next/link';
import { Logo } from './Nav';
import { contact } from '@/lib/data';

const group = (title: string, links: [string, string][]) => (
  <div><h4>{title}</h4>{links.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}</div>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="in">
        <div className="brand">
          <Logo />
          <p>Kalārika reflects the soul of Indian weddings. Everything expressed with quiet elegance and cultural depth</p>
          <div className="social">
            {[['YouTube', 'youtube'], ['Instagram', 'instagram'], ['X', 'x'], ['Facebook', 'facebook']].map(([n, f]) => <a key={f} href="#" aria-label={n}><img src={`/figma/${f}.svg`} alt="" /></a>)}
          </div>
          <div className="contact-lines">
            <span>Email : <a href={`mailto:${contact.email}`} style={{ textDecoration: 'underline' }}>{contact.email}</a></span>
            <span>Phone : <a href="tel:+910878465378">+910878465378</a>  |  <a href="tel:+918889444450">+918889444450</a></span>
            <small>Available Everyday 9AM-6PM</small>
          </div>
        </div>
        <div className="cols">
          <div className="col">
            {group('Site Map', [['Home page', '/'], ['About Us', '/about/'], ['Our Services', '/services/'], ['Plan Wedding', '/plan-wedding/'], ['Blogs', '/blogs/'], ['Careers', '/careers/'], ['Contact Us', '/contact/']])}
            {group('About Us', [['About Kalārika', '/about/'], ['Artisan Collective', '/about/artisan-collective/'], ['Our Social Impact', '/about/social-impact/']])}
            {group('Our Services', [['Our Services', '/services/']])}
          </div>
          <div className="col">
            {group('Plan Wedding', [['Plan Wedding', '/plan-wedding/']])}
            {group('Careers', [['Apply as Artisans', '/join-as-artisan/'], ['Apply as Employee', '/careers/']])}
            {group('Our Works', [['Gallery', '/gallery/'], ['Weddings by Kalārika', '/weddings/']])}
            {group('Blogs', [['Blogs', '/blogs/']])}
          </div>
          <div className="col">
            {group('Legal', [['Privacy Policy', '/legal/#privacy'], ['Terms of Service', '/legal/#terms'], ['Cancellation Policy', '/legal/#cancellation'], ['Refund Policy', '/legal/#refund']])}
            {group('Help', [['Contact Us', '/contact/'], ['FAQ', '/services/#faq'], ['Report an Issue', '/contact/']])}
          </div>
          <a href="#top" className="btn gold-out top-btn">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
