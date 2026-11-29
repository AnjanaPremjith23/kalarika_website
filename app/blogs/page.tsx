import Link from 'next/link';
import BlogList from './BlogList';
export const metadata = { title: 'Blogs' };
export default function Blogs() {
  return (
    <div>
      <section className="ab-hero plain">
        <img src="/figma/blog-hero.jpg" alt="" style={{ transform: 'scaleX(-1)' }} />
        <div className="ab-hero-in"><h1 className="h1">Stories of Kalārika</h1><p className="tagline">Explore with us Indian Culture, Craftsmanship, wedding culture and the personal stories of our artisans</p></div>
      </section>
      <BlogList />
      <section className="wrap" style={{ padding: '40px 0 80px' }}>
        <div className="q-banner">
          <h2 className="h2">Take a look at the weddings created by us</h2>
          <p className="intro">Take a look at how we transform traditions into thoughtfully curated wedding experiences, shaping each moment with intention, artistry, and cultural depth to create a celebration that truly feels like your own.</p>
          <Link href="/weddings/" className="btn gold">Weddings by Kalārika</Link>
        </div>
      </section>
    </div>
  );
}
