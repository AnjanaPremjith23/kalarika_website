import { contact } from '@/lib/data';
import ContactPageForm from './ContactPageForm';
export const metadata = { title: 'Contact Us' };

const Msg = () => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B0204" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>;

export default function Contact() {
  return (
    <section className="ct">
      <h1 className="h1 maroon">Contact Us</h1>
      <div className="ct-box">
        <div className="ct-left">
          <div className="ct-head">
            <h2 className="h2">Send Us A Message</h2>
            <p className="b1 ink">Have a question or need guidance for your wedding decor?<br />We’re here to help you choose the perfect styling and bring your vision to life. Feel free to reach out to Kalārika anytime.</p>
          </div>
          <ContactPageForm />
        </div>
        <aside className="ct-help">
          <p className="ct-hi">Hi ! We are always here to help you .</p>
          <div className="ct-lines">
            <a className="ct-line" href="tel:+918889444450"><img src="/figma/ct-phone.svg" alt="" width={21} height={20} /><span className="ct-t">Hotline: +918889444450</span></a>
            <a className="ct-line" href={contact.whatsappHref} target="_blank" rel="noreferrer" style={{ gap: 15, paddingLeft: 28 }}><Msg /><span className="ct-t">WhatsApp: +918889444460</span></a>
            <a className="ct-line" href={`mailto:${contact.email}`}><img src="/figma/ct-mail.svg" alt="" width={25} height={20} /><span className="ct-t">Email: {contact.email}</span></a>
          </div>
          <div className="ct-social">
            <p className="ct-hi" style={{ textAlign: 'center' }}>Connect with us</p>
            <div className="row" style={{ gap: 13.33 }}>
              {[['YouTube', 'yt'], ['Instagram', 'ig'], ['X', 'x'], ['Facebook', 'fb']].map(([n, f]) => <a key={f} href="#" aria-label={n}><img src={`/figma/ct-${f}.svg`} alt="" width={40} height={40} /></a>)}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
