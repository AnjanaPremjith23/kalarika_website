import ContactForm from '@/components/ContactForm';
import { WhatsApp } from '@/components/ui';
import { contact } from '@/lib/data';
export const metadata = { title: 'Contact Us' };
export default function Contact() {
  return (
    <section className="section">
      <div className="wrap stack gap-40">
        <div className="stack gap-12"><h1 className="h1">Contact Us</h1><p className="intro" style={{ maxWidth: 720 }}>Have a question or need guidance for your wedding décor? We’re here to help you choose the right styling and bring your vision to life.</p></div>
        <div className="side">
          <div className="card line" style={{ background: 'var(--white)' }}><ContactForm /></div>
          <div className="card stack gap-16">
            <h2 className="h4">Hi! We are always here to help you.</h2>
            <div className="stack gap-4"><span className="meta">Hotline</span><a className="link" href={contact.phoneHref}>{contact.phone}</a></div>
            <div className="stack gap-4"><span className="meta">WhatsApp</span><span className="b1">{contact.whatsapp}</span></div>
            <div className="stack gap-4"><span className="meta">Email</span><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <span className="meta">{contact.hours}</span>
            <WhatsApp />
          </div>
        </div>
      </div>
    </section>
  );
}
