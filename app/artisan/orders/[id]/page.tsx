import { orders } from '@/lib/demo';
import OrderView from './OrderView';
export const generateStaticParams = () => orders.map((o) => ({ id: o.id }));
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderView id={id} />;
}
