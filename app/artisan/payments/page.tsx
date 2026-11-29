'use client';
import Shell, { ArtisanHead, ArtisanHelp } from '../Shell';
import { artisan, rupees } from '@/lib/demo';

// Payment list from the Figma "My payments" screen
const payments = [
  { name: "Patel's Wedding", kind: 'Advance', when: 'Received 3 Jan 2026', amount: 4000, coming: false },
  { name: "Patel's Wedding", kind: 'Coming', when: 'After delivery', amount: 6000, coming: true },
  { name: "Kumar's Wedding", kind: 'Full payment', when: 'Received 28 Jan 2026', amount: 30000, coming: false },
  { name: "Sharma's Wedding", kind: 'Full payment', when: 'Received 8 Jan 2026', amount: 40000, coming: false },
];

export default function ArtisanPayments() {
  const coming = payments.filter((p) => p.coming).reduce((s, p) => s + p.amount, 0);
  const got = payments.filter((p) => !p.coming).reduce((s, p) => s + p.amount, 0);
  return (
    <Shell>
      <ArtisanHead title="My payments" back />
      <div className="ad-stats">
        <div className="ad-stat hl"><span>Money to receive</span><strong>{rupees(coming)}</strong><em>After Patel&apos;s Wedding is delivered</em></div>
        <div className="ad-stat"><span>Received this season</span><strong>{rupees(got)}</strong><em>From 3 orders</em></div>
        <div className="ad-stat"><span>Paid into</span><strong className="sm">{artisan.bank}</strong><a href={`tel:${artisan.phone.replace(/\s/g, '')}`}>Change bank account</a></div>
      </div>
      <div className="ad-orders">
        <h2 className="ad-sec-t">All payments</h2>
        {payments.map((p, i) => (
          <div key={i} className={'ad-order' + (p.coming ? ' hl' : '')}>
            <div className="ad-order-name"><strong>{p.name}</strong><span>{p.kind}</span></div>
            <span className="ad-when">{p.when}</span>
            <span className="ad-amt">{rupees(p.amount)}</span>
            <span className="ad-st"><span className={'ad-status ' + (p.coming ? 'reply' : 'done')}>{p.coming ? 'Coming' : 'Received'}</span></span>
          </div>
        ))}
      </div>
      <ArtisanHelp title="A payment looks wrong?" text="Call Riya, your coordinator, and she will check it with you." />
    </Shell>
  );
}
