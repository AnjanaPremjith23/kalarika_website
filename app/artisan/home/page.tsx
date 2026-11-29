'use client';
import Link from 'next/link';
import { useState } from 'react';
import Shell, { ArtisanHead, ArtisanHelp, useOrders } from '../Shell';
import { artisan, Order, rupees } from '@/lib/demo';

const status = {
  new: ['reply', 'Needs your reply'],
  making: ['making', 'Making now'],
  done: ['done', 'Delivered and paid'],
} as const;
const short = (d: string) => d.replace(/(\d+ )(\w{3})\w*( \d{4})?/, '$1$2');

export default function ArtisanHome() {
  const { list, accept, decline } = useOrders();
  const [tab, setTab] = useState<'all' | Order['status']>('all');
  const next = list.find((o) => o.status === 'making');
  const req = list.find((o) => o.status === 'new');
  const toCome = next ? next.total - next.paid : 0;
  const count = (s: Order['status']) => list.filter((o) => o.status === s).length;
  const tabs: [typeof tab, string][] = [['all', `All (${list.length})`], ['making', `Making now (${count('making')})`], ['new', `New (${count('new')})`], ['done', `Finished (${count('done')})`]];
  const shown = tab === 'all' ? list : list.filter((o) => o.status === tab);
  const first = artisan.coordinator.split(' ')[0];
  return (
    <Shell>
      <ArtisanHead title={`Namaste, ${artisan.name.split(' ')[0]}`} sub="Here is what needs your attention today." />

      {next && (
        <div className="ad-next">
          <div className="ad-next-t">
            <span className="ad-kick">YOUR NEXT DELIVERY</span>
            <h2>{next.name}</h2>
            <p>{next.items.map((i) => i.what).join(' and ')}</p>
            <div className="ad-btns"><Link className="btn gold" href={`/artisan/orders/${next.id}/`}>See order details</Link><a className="btn gold-out" href={`tel:${artisan.phone.replace(/\s/g, '')}`}>Call coordinator</a></div>
          </div>
          <div className="ad-date"><span>Deliver by</span><strong>{short(next.date)}</strong><span>12 days left</span></div>
        </div>
      )}

      <div className="ad-row">
        {req ? (
          <div className="ad-req">
            <span className="ad-status reply">Needs your reply</span>
            <h3>{req.name}</h3>
            <p>{req.items.map((i) => i.what).join(' and ')}. Wedding date to be confirmed.</p>
            <h4>Can you take this order?</h4>
            <div className="ad-btns"><button className="btn" onClick={() => accept(req.id)}>Yes, I can make it</button><button className="btn out" onClick={() => decline(req.id)}>No, not this time</button></div>
          </div>
        ) : (
          <div className="ad-req"><h3>No new requests</h3><p>When a couple needs your craft, the order will appear here for you to accept.</p></div>
        )}
        <div className="ad-money">
          <div className="ad-money-top"><img src="/figma/rupee.png" alt="" width={24} height={24} />Money to receive</div>
          <span className="ad-big">{rupees(toCome)}</span>
          <p>{next ? `Paid to your bank after ${next.name} is delivered.` : 'Nothing pending right now.'}</p>
          <Link className="ad-link" href="/artisan/payments/">See all payments →</Link>
        </div>
      </div>

      <div className="ad-orders">
        <div className="ad-orders-head">
          <h2>My orders</h2>
          <div className="ad-tabs">{tabs.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
        </div>
        {shown.map((o) => (
          <Link key={o.id} href={`/artisan/orders/${o.id}/`} className="ad-order">
            <div className="ad-order-name"><strong>{o.name}</strong><span>{o.items.map((i) => i.what).join(', ')}</span></div>
            <span className="ad-when">{o.deliver}</span>
            <span className="ad-st"><span className={'ad-status ' + status[o.status][0]}>{status[o.status][1]}</span></span>
            <span className="ad-open">Open →</span>
          </Link>
        ))}
      </div>

      <ArtisanHelp title="Need help with an order?" text={`Call or message your coordinator, ${first}, in your language.`} />
    </Shell>
  );
}
