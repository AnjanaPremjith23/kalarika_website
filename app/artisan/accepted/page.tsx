'use client';
import Link from 'next/link';
import Shell from '../Shell';
import { NextSteps, Tick } from '@/components/ui';
export default function Accepted() {
  return (
    <Shell tabs={false}>
      <div className="stack gap-24 center" style={{ alignItems: 'center' }}>
        <Tick /><h1 className="h1">Order accepted, thank you!</h1><p className="intro">Riya will call you within one day to agree the design, price and delivery date.</p>
        <div style={{ width: 'min(640px,100%)', textAlign: 'left' }}><NextSteps steps={[['Riya calls you', 'To agree the design, price and date.'], ['You get the first payment', 'Sent to your bank before work starts.'], ['You start making', 'Update your progress here any time.']]} /></div>
        <Link className="btn" href="/artisan/home/">Back to my orders</Link>
      </div>
    </Shell>
  );
}
