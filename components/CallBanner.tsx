/** Maroon "Prefer to talk?" banner from Figma, with a gold Call us button. */
export default function CallBanner({ title, text }: { title: string; text: string }) {
  return (
    <section className="qt-talk-wrap">
      <div className="qt-talk">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="btn gold" href="tel:+910878465378"><img src="/figma/phone-maroon.svg" alt="" width={24} height={24} />Call us</a>
      </div>
    </section>
  );
}
