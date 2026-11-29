import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuoteCallStep, QuoteTitle } from './QuoteHead';

type Page = { title: React.ReactNode; text: string; steps: [string, React.ReactNode][]; buttons: [string, string][] };
const pages: Record<string, Page> = {
  quote: { title: <QuoteTitle />, text: 'Your quote request has been sent. A copy is on its way to your email.', steps: [['We call you', <QuoteCallStep key="c" />], ['We talk through your ideas', 'A free first chat, with no commitment.'], ['You get your quote', 'A clear price in 3 to 5 days.']], buttons: [['Back to home', '/'], ['Explore our work', '/weddings/']] },
  contact: { title: 'Thanks for reaching out!', text: 'We have your message and will reply within one working day.', steps: [['We read your message', 'Someone from our team looks at it today.'], ['We reply', 'By email or phone, whichever you chose.'], ['We help you plan', 'If it is about a wedding, we set up a free first chat.']], buttons: [['Back to home', '/'], ['Take the questionnaire', '/plan-wedding/']] },
  career: { title: 'Application sent!', text: 'Thank you for applying to Kalārika. We have emailed you a copy of your application.', steps: [['We review it', 'Our team reads every application within a week.'], ['We get in touch', 'If your profile fits, we call you for a short chat.'], ['You meet the team', 'An interview, online or at our studio.']], buttons: [['Back to careers', '/careers/'], ['Back to home', '/']] },
};
export function generateStaticParams() { return Object.keys(pages).map((kind) => ({ kind })); }

export default async function Thanks({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const p = pages[kind];
  if (!p) notFound();
  return (
    <section className="sent">
      <div className="tick" aria-hidden>✓</div>
      {typeof p.title === 'string' ? <h1 className="h1 maroon">{p.title}</h1> : p.title}
      <p className="intro" style={{ color: 'var(--muted)', maxWidth: 760 }}>{p.text}</p>
      <div className="sent-next">
        <h2 className="h3 ink">What happens next</h2>
        <div className="sent-steps">
          {p.steps.map(([t, d], i) => <div key={t} className="sent-step"><span className="sent-num">{i + 1}</span><h3 className="h4 maroon">{t}</h3><p className="b1">{d}</p></div>)}
        </div>
      </div>
      <div className="sent-btns">
        <Link className="btn out" href={p.buttons[0][1]}>{p.buttons[0][0]}</Link>
        <Link className="btn" href={p.buttons[1][1]}>{p.buttons[1][0]}</Link>
      </div>
    </section>
  );
}
