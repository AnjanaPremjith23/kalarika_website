'use client';
import Link from 'next/link';
import Shell, { useOrders } from '../Shell';
import { HelpBanner } from '@/components/ui';
import { artisan, rupees } from '@/lib/demo';

const label = { making: 'Making now', new: 'New order', done: 'Delivered' } as const;
const chip = { making: 'now', new: 'due', done: 'done' } as const;

export default function ArtisanHome() {
  const { list } = useOrders();
  const groups: [string, typeof list][] = [['New orders', list.filter((o) => o.status === 'new')], ['Making now', list.filter((o) => o.status === 'making')], ['Delivered', list.filter((o) => o.status === 'done')]];
  return (
    <Shell>
      {groups.filter(([, g]) => g.length).map(([title, g]) => (
        <div key={title} className="stack gap-16">
          <h2 className="h3 ink">{title} ({g.length})</h2>
          <div className="grid g2">
            {g.map((o) => (
              <Link key={o.id} href={`/artisan/orders/${o.id}/`} className={'card stack gap-12' + (o.status === 'new' ? ' strong' : ' line')} style={{ background: o.status === 'new' ? 'var(--p2-l20)' : 'var(--white)', color: 'inherit', textDecoration: 'none' }}>
                <div className="row between gap-12"><strong className="h4">{o.name}</strong><span className={'chip ' + chip[o.status]}>{label[o.status]}</span></div>
                <span className="meta">{o.code}</span>
                <span className="b1">{o.items.map((i) => i.what).join(' · ')}</span>
                <div className="row between gap-12 wrap-row"><span className="b2">{o.deliver}</span>{o.total > 0 && <b>{rupees(o.paid)} of {rupees(o.total)} paid</b>}</div>
                <span className="link">{o.status === 'new' ? 'See order and accept →' : 'See details →'}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
      <HelpBanner title={`Your coordinator: ${artisan.coordinator}`} text={`Speaks ${artisan.coordinatorLangs}. Call any time about an order.`} cta="Call Riya" />
    </Shell>
  );
}
