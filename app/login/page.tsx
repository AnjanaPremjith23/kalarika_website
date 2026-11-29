import Link from 'next/link';
import { HelpBanner } from '@/components/ui';
export const metadata = { title: 'Log in' };
export default function Login() {
  return (
    <>
      <section className="section">
        <div className="wrap stack gap-32" style={{ maxWidth: 1000 }}>
          <div className="stack gap-12 center"><h1 className="h1">Log in to Kalārika</h1><p className="intro">Choose who you are, so we can take you to the right place.</p></div>
          <div className="grid g2">
            <div className="card line stack gap-16 pad-lg"><span className="label">For couples</span><h2 className="h3">I am planning a wedding</h2><p className="b1 muted grow">Track your wedding, payments and updates, and see your moodboard.</p><Link className="btn" href="/login/couple/" style={{ width: 'fit-content' }}>Log in as a couple</Link><Link className="link b2" href="/plan-wedding/">Not a customer yet? Plan your wedding →</Link></div>
            <div className="card line stack gap-16 pad-lg"><span className="label">For artisans</span><h2 className="h3">I am an artisan</h2><p className="b1 muted grow">See your orders, delivery dates and payments. Log in with your phone number.</p><Link className="btn" href="/login/artisan/" style={{ width: 'fit-content' }}>Log in as an artisan</Link><Link className="link b2" href="/artisan/join/">New here? Join as an artisan →</Link></div>
          </div>
        </div>
      </section>
      <section className="section tight"><HelpBanner title="Need help logging in?" text="Call us and we will help you." cta="Call us" /></section>
    </>
  );
}
