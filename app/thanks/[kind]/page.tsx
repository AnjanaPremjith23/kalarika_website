import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NextSteps, Tick, WhatsApp } from '@/components/ui';

const pages: Record<string, { title: string; text: string; steps: [string, string][]; buttons: [string, string][] }> = {
  quote: { title: 'Thank you! Your quote request is in.', text: 'A copy is on its way to your email.', steps: [['We call you', 'Within 24 hours, the way you asked.'], ['We talk through your ideas', 'A free first chat, with no commitment.'], ['You get your quote', 'A clear price in 3 to 5 days.']], buttons: [['Back to home', '/'], ['Explore our work', '/weddings/']] },
  contact: { title: 'Thanks for reaching out!', text: 'We have your message and will reply within one working day.', steps: [['We read your message', 'Someone from our team looks at it today.'], ['We reply', 'By email or phone, whichever you chose.'], ['We help you plan', 'If it is about a wedding, we set up a free first chat.']], buttons: [['Back to home', '/'], ['Take the questionnaire', '/plan-wedding/']] },
  career: { title: 'Application sent!', text: 'Thank you for applying to Kalārika. We have emailed you a copy of your application.', steps: [['We review it', 'Our team reads every application within a week.'], ['We get in touch', 'If your profile fits, we call you for a short chat.'], ['You meet the team', 'An interview, online or at our studio.']], buttons: [['Back to careers', '/careers/'], ['Back to home', '/']] },
};
export function generateStaticParams() { return Object.keys(pages).map((kind) => ({ kind })); }

export default async function Thanks({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const p = pages[kind];
  if (!p) notFound();
  return (
    <section className="section">
      <div className="wrap stack gap-32" style={{ maxWidth: 1000 }}>
        <div className="stack gap-16 center"><Tick /><h1 className="h1">{p.title}</h1><p className="intro">{p.text}</p></div>
        <h2 className="h3 ink">What happens next</h2>
        <NextSteps steps={p.steps} />
        <div className="row gap-16 wrap-row" style={{ justifyContent: 'center' }}>
          <Link className="btn out" href={p.buttons[0][1]}>{p.buttons[0][0]}</Link>
          <Link className="btn" href={p.buttons[1][1]}>{p.buttons[1][0]}</Link>
          <WhatsApp className="btn out" />
        </div>
      </div>
    </section>
  );
}
