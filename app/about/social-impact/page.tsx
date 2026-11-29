import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
export const metadata = { title: 'Our Social Impact' };
const blocks = [
  ['People', 'Empowering Artisan Communities', 'We create skill-based opportunities through real wedding projects. With fair collaboration and long-term partnerships, artisans sustain their livelihoods while bringing their craft into contemporary celebrations.', 'impact-people'],
  ['Sustainability', 'Designing Responsibly', 'Weddings often create unnecessary waste. We choose natural materials, modular installations and reusable elements to reduce environmental impact, without compromising on beauty.', 'impact-sustainability'],
  ['Culture', 'Keeping Traditions Alive', 'Traditions should be lived, not just displayed. By integrating regional art forms into modern weddings, heritage stays relevant and meaningful today.', 'impact-culture'],
];
export default function Impact() {
  return (
    <>
      <Hero image="impact-hero" title="Social Impact" text="Shaped through the weddings we design: supporting artisan livelihoods, using materials responsibly and keeping traditions alive." />
      {blocks.map(([k, t, d, img], i) => (
        <section key={k} className={'section' + (i % 2 ? ' band-soft' : '')}>
          <div className="wrap grid g2" style={{ alignItems: 'center' }}>
            <div className="stack gap-12" style={{ order: i % 2 ? 2 : 1 }}><span className="label">{k}</span><h2 className="h2">{t}</h2><p className="intro">{d}</p></div>
            <div style={{ order: i % 2 ? 1 : 2 }}><Pic name={img} alt={t} ratio="4/3" /></div>
          </div>
        </section>
      ))}
      <CtaBand title="Plan a wedding that gives back" text="Every Kalārika wedding supports artisan families and responsible design." cta="Plan your wedding" href="/plan-wedding/" />
    </>
  );
}
