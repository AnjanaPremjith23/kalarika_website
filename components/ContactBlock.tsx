import { HomeContactForm } from '@/app/HomeParts';
import { contact } from '@/lib/data';

/** The "Contact Us" block with the enquiry form, as on the homepage and Weddings page in Figma. */
export default function ContactBlock() {
  return (
    <section className="home-contact">
      <div className="hc-left">
        <div className="stack gap-32">
          <h2 className="h2">Contact Us</h2>
          <p className="intro">We’re here to listen and help!<br />Every great celebration begins with a simple conversation.<br />Reach out to us, and together we’ll bring your traditions to life.</p>
        </div>
        <div className="stack gap-24">
          <a className="hc-line" href={`mailto:${contact.email}`}><img src="/figma/mail.svg" alt="" width={20} height={16} />{contact.email}</a>
          <span className="hc-line"><img src="/figma/phone.svg" alt="" width={18} height={18} /><a href="tel:+919999444450">+919999444450</a> | <a href="tel:+918889444450">+918889444450</a></span>
        </div>
        <a className="btn out" href={contact.whatsappHref} target="_blank" rel="noreferrer" style={{ width: 'fit-content' }}>Chat on Whatsapp <img src="/figma/whatsapp-b.svg" alt="" width={15} height={15} /></a>
      </div>
      <HomeContactForm />
    </section>
  );
}
