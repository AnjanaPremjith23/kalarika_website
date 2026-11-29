import Link from 'next/link';
import GalleryBody from './GalleryBody';
export const metadata = { title: 'Gallery' };

export default function Gallery() {
  return (
    <div>
      <section className="wrap stack" style={{ gap: 48, padding: '80px 0 40px' }}>
        <h1 className="h1" style={{ color: 'var(--p1)' }}>Gallery</h1>
        <p className="b1 ink">Explore our gallery of thoughtfully crafted celebrations. From intricate artisan details to grand cultural moments, each wedding reflects tradition, creativity, and care. Discover how every element comes together to tell a unique story.</p>
      </section>
      <GalleryBody />
      <section className="wrap" style={{ padding: '40px 0 80px' }}>
        <div className="q-banner">
          <h2 className="h2">Unable to visualise your wedding ?</h2>
          <p className="intro">Let us guide you with thoughtful suggestions that match your style, traditions, and dreams. Answer a few questions and discover a plan crafted around you.</p>
          <Link href="/plan-wedding/" className="btn gold">Take the questionnaire</Link>
        </div>
      </section>
    </div>
  );
}
