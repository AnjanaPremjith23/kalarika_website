import Link from 'next/link';
const items = [['privacy', 'Privacy Policy'], ['terms', 'Terms of Service'], ['cancellation', 'Cancellation Policy'], ['refund', 'Refund Policy']];
export default function Legal() {
  return (
    <section className="section"><div className="narrow stack gap-32">
      <h1 className="h1">Legal</h1>
      {items.map(([id, t]) => <div key={id} id={id} className="stack gap-8"><h2 className="h3">{t}</h2><p className="b1">This policy is being finalised. For any question, please <Link className="link" href="/contact/">contact us</Link>.</p></div>)}
    </div></section>
  );
}
