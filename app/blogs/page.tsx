import { Hero, CtaBand } from '@/components/ui';
import BlogList from './BlogList';
export const metadata = { title: 'Blogs' };
export default function Blogs() {
  return (
    <>
      <Hero image="blogs-hero" title="Stories of Kalārika" text="Indian culture, craftsmanship, wedding traditions and the personal stories of our artisans." />
      <BlogList />
      <CtaBand title="Take a look at the weddings created by us" text="See how we turn traditions into thoughtfully curated wedding experiences." cta="Weddings by Kalārika" href="/weddings/" />
    </>
  );
}
