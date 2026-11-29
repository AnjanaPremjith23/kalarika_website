import Link from 'next/link';
import Crop from '@/components/Crop';
export const metadata = { title: 'Enroll as an Artisan' };

// Icons built from Figma parts: [file, left, top, size w, size h]
const groupIcon: [string, number, number, number, number][] = [['ja-g305', 16.43, 9.29, 11.743, 13.104], ['ja-g304', 8.19, 19.42, 15.288, 15.289], ['ja-g303', 20.53, 19.42, 15.288, 15.289]];
const ngoIcon: [string, number, number, number, number][] = [['ja-g306', 17.05, 10.69, 10.444, 11.654], ['ja-g307', 9.71, 19.71, 13.597, 13.596], ['ja-g308', 20.69, 19.71, 13.597, 13.596], ['ja-ring', 5.55, 5.95, 32.889, 32.889]];

function Icon({ src, parts }: { src?: string; parts?: [string, number, number, number, number][] }) {
  if (src) return <img className="ja-icon" src={`/figma/${src}.svg`} alt="" width={44} height={44} />;
  return (
    <span className="ja-icon">
      <img src="/figma/ja-circle.svg" alt="" style={{ left: 0, top: 0, width: 44, height: 44 }} />
      {parts!.map(([f, l, t, w, h]) => <img key={f} src={`/figma/${f}.svg`} alt="" style={{ left: l, top: t, width: w, height: h }} />)}
    </span>
  );
}

const who = [
  { icon: <Icon src="ja-indep" />, title: 'Indpendant Artisan', text: ['Individual craftsmen and craftswomen practicing traditional art forms independently.', 'If you work directly from your workshop or studio and wish to showcase your skill on larger platforms.'] },
  { icon: <Icon parts={groupIcon} />, title: 'Artisan Groups', text: ['Clusters, collectives, or family-led craft units working together to preserve shared traditions. We collaborate with organized groups to scale their impact while maintaining authenticity and quality.'] },
  { icon: <Icon parts={ngoIcon} />, title: 'NGO Referred Artisans', text: ['Artisans supported or represented by NGOs and social organizations. We partner with mission-driven institutions to create sustainable opportunities and fair recognition for talented craft communities.'] },
];
const why = [
  ['ja-reach', 'Expand Your Reach', 'Connect directly with clients who value handmade craft and are willing to pay fair prices for quality work.'],
  ['ja-regular', 'Regular Work', 'Receive project-based assignments throughout the year, not just seasonal demand.'],
  ['ja-recog', 'Recognition', 'Your name, your story, your craft fully credited and celebrated in every project you contribute to.'],
  ['ja-fair', 'Fair Payment', 'Transparent pricing discussions from the start. Payments made on time, every time.'],
];
const steps = [
  ['Share Your Craft Details', 'Tell us about your craft, experience, and regional specialization. Share basic contact information so we can reach you.', ['Art form and specialization', 'Location and workshop details', 'Years of experience', 'Contact information (phone/email)']],
  ['Verification & Understanding', 'Our team reviews your details and reaches out for a conversation by phone or in-person if nearby—to understand your work better.', ['Our team reviews your submission', 'Discuss your craft, capacity, and preferences', 'We schedule a call or visit']],
  ['Onboarding & Profile Creation', 'Once verified, we create your artisan profile with photos of your work and craft story. You receive dashboard access to manage projects.', ['Artisan profile is created', 'Dashboard access provided', 'Photos and story documented', 'Training and support offered']],
  ['Project Assignment & Collaboration', 'You start receiving project invitations based on your craft. Accept projects that suit your capacity, with clear timelines and expectations.', ['Receive project notifications', 'Work with clear communication and support', 'Review requirements and timelines']],
] as const;
const after = [
  ['ja-comm', 'Clear Communication', 'You’ll always know what’s expected, when it’s due, and who to contact if you have questions.'],
  ['ja-fair2', 'Fair Pricing', 'We discuss pricing openly before any project begins. Your skill and time are valued fairly.'],
  ['ja-timely', 'Timely Payments', 'Payments are made on schedule without delays. Your work is respected with prompt payment.'],
  ['ja-support', 'Ongoing Support', 'Our team is available to help with project questions, material needs, or any challenges you face.'],
];

export default function Join() {
  return (
    <div>
      <section className="ab-hero ja-hero">
        <Crop src="/figma/ja-hero.jpg" h={222.57} l={0} t={-73.59} w={100} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
        <div className="ab-hero-in">
          <h1 className="h1">Enroll as Artisan</h1>
          <p className="tagline">Join Kalārika and become part of a curated collective that celebrates heritage, empowers skill, and transforms traditional art into meaningful wedding experiences.</p>
          <Link href="/artisan/join/" className="btn gold" style={{ padding: 16 }}>Enroll as an Artisan</Link>
        </div>
      </section>

      <div className="ja">
        <section className="ja-sec" style={{ paddingTop: 80 }}>
          <h2 className="h2">Who can Enroll with us?</h2>
          <p className="b1 ink" style={{ margin: 0 }}>We welcome skilled creators who carry forward traditional art forms and believe in preserving craft through collaboration, innovation, and excellence.</p>
          <div className="ja-row three">
            {who.map((c) => <div key={c.title} className="ja-card">{c.icon}<h3 className="h4">{c.title}</h3><div className="b1">{c.text.map((t) => <p key={t}>{t}</p>)}</div></div>)}
          </div>
        </section>

        <section className="ja-sec">
          <div className="ja-matters"><h2>What Matters to us?</h2><p>At Kalārika, craft is more than design, it is dignity, identity, and living heritage. We value authenticity, fair collaboration, and excellence in every detail, ensuring artisans are respected as creative partners, not just contributors. Our commitment lies in preserving cultural traditions while creating meaningful growth, visibility, and opportunity for the hands that keep them alive.</p></div>
        </section>

        <section className="ja-sec">
          <h2 className="h2">Why Join Kalārika?</h2>
          <div className="ja-row four">{why.map(([i, t, d]) => <div key={t} className="ja-card tall"><Icon src={i} /><h3 className="h4">{t}</h3><div className="b1"><p>{d}</p></div></div>)}</div>
        </section>

        <section className="ja-sec">
          <h2 className="h2">Steps to Enroll</h2>
          <div className="ja-steps">
            {steps.map(([t, d, list], i) => (
              <div key={t} className="ja-step">
                <span className="ja-num">0{i + 1}</span>
                <h3 className="h4">{t}</h3>
                <p className="b1">{d}</p>
                <ul>{list.map((l) => <li key={l}><img src="/figma/ja-tick.svg" alt="" width={20} height={20} />{l}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="ja-sec">
          <h2 className="h2">What Happens After You Join</h2>
          <div className="ja-row four">{after.map(([i, t, d]) => <div key={t} className="ja-card"><Icon src={i} /><h3 className="h4">{t}</h3><div className="b1"><p>{d}</p></div></div>)}</div>
        </section>

        <section className="ja-sec" style={{ paddingBottom: 80 }}>
          <div className="q-banner tall">
            <h2 className="h2">Ready to join Kalārika?</h2>
            <p className="intro">Become part of a curated platform that connects traditional craft with contemporary celebrations. Collaborate with our design studio, work on premium wedding projects, and gain structured visibility. Apply to join our artisan network and grow with long-term creative opportunities.</p>
            <Link href="/artisan/join/" className="btn gold">Enroll as an Artisan</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
