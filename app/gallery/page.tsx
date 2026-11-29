import Pic from '@/components/Pic';
import { CtaBand, Hero } from '@/components/ui';
import { galleryImages } from '@/lib/data';
export const metadata = { title: 'Gallery' };
export default function Gallery() {
  return (
    <>
      <Hero image="gallery-hero" title="Gallery" text="From intricate artisan details to grand cultural moments, each wedding reflects tradition, creativity and care." />
      <section className="section">
        <div className="wrap" style={{ columns: '3 280px', columnGap: 24 }}>
          {galleryImages.map((g, i) => <div key={g} style={{ breakInside: 'avoid', marginBottom: 24 }}><Pic name={g} alt={`Kalārika wedding ${i + 1}`} ratio={['4/5', '1/1', '3/4', '4/3'][i % 4]} /></div>)}
        </div>
      </section>
      <CtaBand title="Looking for the perfect wedding setup?" text="Answer a few questions and discover a design direction crafted around you." cta="Take Questionnaire" href="/plan-wedding/" />
    </>
  );
}
