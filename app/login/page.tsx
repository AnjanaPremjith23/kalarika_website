import Link from 'next/link';
import CallBanner from '@/components/CallBanner';
export const metadata = { title: 'Log in' };

const choices = [
  { kicker: 'FOR COUPLES', title: 'I am planning a wedding', text: 'Track your wedding, payments and updates, and see your moodboard.', cta: 'Log in as a couple', href: '/login/couple/', alt: 'Not a customer yet? Plan your wedding →', altHref: '/plan-wedding/' },
  { kicker: 'FOR ARTISANS', title: 'I am an artisan', text: 'See your orders, delivery dates and payments. Log in with your phone number.', cta: 'Log in as an artisan', href: '/login/artisan/', alt: 'New here? Join as an artisan →', altHref: '/join-as-artisan/' },
];

export default function Login() {
  return (
    <>
      <section className="lg">
        <h1 className="h1">Log in to Kalārika</h1>
        <p className="intro">Choose who you are, so we can take you to the right place.</p>
        <div className="lg-choices">
          {choices.map((c) => (
            <div key={c.title} className="lg-card">
              <span className="lg-kicker">{c.kicker}</span>
              <h2 className="lg-title">{c.title}</h2>
              <p className="lg-text">{c.text}</p>
              <Link className="btn" href={c.href}>{c.cta}</Link>
              <Link className="lg-alt" href={c.altHref}>{c.alt}</Link>
            </div>
          ))}
        </div>
      </section>
      <CallBanner title="Need help logging in?" text="Call us on +91 08784 65378 and we will help you." />
    </>
  );
}
