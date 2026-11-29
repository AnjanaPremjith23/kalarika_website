'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Shell, { useOrders } from '../../Shell';
import LangPill from '@/components/LangPill';
import { artisan, rupees } from '@/lib/demo';
import { useStored } from '@/lib/store';

const short = (d: string) => d.replace(/(\d+ )(\w{3})\w*( \d{4})?/, '$1$2');

export default function OrderView({ id }: { id: string }) {
  const router = useRouter();
  const { list, accept, decline } = useOrders();
  const [ready, setReady] = useStored<string[]>('ready-orders', []);
  const o = list.find((x) => x.id === id);
  if (!o) return <Shell><h1 className="h1">Order not found</h1><Link className="btn" href="/artisan/home/" style={{ alignSelf: 'flex-start' }}>Back to my orders</Link></Shell>;
  const isReady = ready.includes(o.id);
  // 0 = waiting for reply, 1 = making (stage 2 now), 3 = delivered, 4 = paid in full
  const done = o.status === 'new' ? 0 : o.status === 'done' ? 4 : 1;
  const stages = [
    ['Order accepted', o.status === 'new' ? 'Waiting for you' : '2 Jan'],
    ['Making', o.status === 'making' ? (isReady ? 'Ready for pickup' : 'Now') : o.status === 'done' ? 'Done' : 'Next'],
    ['Delivered', o.status === 'done' ? short(o.date) : o.date.includes('confirmed') ? 'Date to be confirmed' : `By ${short(o.date)}`],
    ['Paid in full', 'After delivery'],
  ];
  const chip = o.status === 'new' ? ['reply', 'Needs your reply'] : o.status === 'making' ? ['making', 'Making now'] : ['done', 'Delivered and paid'];
  const first = artisan.coordinator.split(' ')[0];
  return (
    <Shell>
      <div className="ad-title" style={{ gap: 16 }}>
        <Link className="ad-back" href="/artisan/home/">← Back to my orders</Link>
        <div className="ad-head" style={{ width: '100%', alignItems: 'center' }}>
          <div className="od-title"><h1 className="h1">{o.name}</h1><span className={'ad-status ' + chip[0]}>{chip[1]}</span></div>
          <LangPill />
        </div>
        <span className="od-num">Order number {o.code}</span>
      </div>

      <div className="od-stages">
        {stages.map(([t, w], i) => {
          const state = i < done ? 'done' : i === done && o.status === 'making' ? 'now' : 'todo';
          return (
            <div key={t} className="od-stage-wrap">
              {i > 0 && <i className={'od-link' + (i <= done ? ' on' : '')} />}
              <div className={'od-stage ' + state}>
                <span className="od-dot">{state === 'done' ? '✓' : i + 1}</span>
                <span className="od-t">{t}</span>
                <span className="od-w">{w}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="od-cols">
        <div className="od-make">
          <h2 className="od-h">What to make</h2>
          {o.items.map((i) => (
            <div key={i.what} className="od-item"><span className="od-photo">Photo</span><div><strong>{i.what}</strong>{i.note && <span>{i.note}</span>}</div></div>
          ))}
          <hr />
          <div className="od-fact"><img src="/figma/date-today.svg" alt="" width={24} height={24} /><div><span>Deliver by</span><strong>{o.date}</strong></div></div>
          <div className="od-fact"><img src="/figma/pin.svg" alt="" width={24} height={24} /><div><span>Pickup</span><strong>The Kalārika team will collect it from you</strong></div></div>
        </div>
        <div className="od-side">
          {o.status === 'new' ? (
            <div className="ad-req">
              <h3 className="od-h" style={{ fontSize: 24, lineHeight: '32px', fontWeight: 500 }}>Can you take this order?</h3>
              <p>{first} will call you to agree the design, price and delivery date before work starts.</p>
              <div className="ad-btns"><button className="btn" onClick={() => { accept(o.id); router.push('/artisan/accepted/'); }}>Yes, I can make it</button><button className="btn out" onClick={() => { decline(o.id); router.push('/artisan/home/'); }}>No, not this time</button></div>
            </div>
          ) : (
            <div className="od-pay">
              <div className="ad-money-top"><img src="/figma/rupee.png" alt="" width={24} height={24} /><strong>Payment</strong></div>
              <span className="od-pay-l">{rupees(o.paid)} of {rupees(o.total)} received</span>
              <div className="od-bar"><i style={{ width: `${o.total ? (o.paid / o.total) * 100 : 0}%` }} /></div>
              <p>{o.paid >= o.total ? 'Fully paid. Thank you!' : `${rupees(o.total - o.paid)} will be paid to your bank after delivery.`}</p>
            </div>
          )}
          <div className="od-coord">
            <h3 className="od-h" style={{ fontSize: 24, lineHeight: '32px', fontWeight: 500 }}>Your coordinator</h3>
            <div className="od-who"><span className="od-avatar"><img src="/figma/user-alt.svg" alt="" width={24} height={24} /></span><div><strong>{artisan.coordinator}</strong><span>Speaks {artisan.coordinatorLangs}</span></div></div>
            <div className="ad-btns" style={{ gap: 12 }}>
              <a className="btn out" href={`tel:${artisan.phone.replace(/\s/g, '')}`}>Call {first}</a>
              <a className="btn" href="https://wa.me/918889444460" target="_blank" rel="noreferrer">Chat on Whatsapp <img src="/figma/whatsapp-gold.svg" alt="" width={18} height={18} /></a>
            </div>
          </div>
        </div>
      </div>

      {o.status === 'making' && (
        <div className="od-ready">
          <div><h3>{isReady ? 'Thank you! Pickup is being arranged.' : 'Is the order ready?'}</h3><p>{isReady ? `${first} will call you to fix a pickup time.` : 'Tell us and we will arrange the pickup.'}</p></div>
          {!isReady && <button className="btn gold" onClick={() => setReady([...ready, o.id])}>Yes, it is ready for pickup</button>}
        </div>
      )}
    </Shell>
  );
}
