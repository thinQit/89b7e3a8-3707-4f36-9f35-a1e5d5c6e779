"use client";

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Tier {
  name: string
  price: string
  features: string[]
  highlighted?: boolean
}
interface PricingTiersProps {
  tiers?: Tier[]
}

export default function PricingTiers({
  tiers = [
    { name: 'Starter', price: '$89', features: ['5 classes', 'Valid 60 days'] },
    { name: 'Flow Unlimited', price: '$149', features: ['Unlimited classes', '2 guest passes', '20% workshops'], highlighted: true },
    { name: 'Private Plus', price: '$299', features: ['4 private sessions', 'Priority scheduling'] },
  ],
}: Partial<PricingTiersProps>) {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-3">
      {tiers.map((tier) => (
        <div key={tier.name} className={'rounded-xl border p-5 ' + (tier.highlighted ? 'border-[#E63946] bg-[#E63946]/5' : 'bg-white')}>
          <p className="font-semibold">{tier.name}</p>
          <p className="mt-2 text-3xl font-bold">{tier.price}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {tier.features.map((f) => (
              <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" />{f}</li>
            ))}
          </ul>
          <Button className="mt-4 w-full bg-[#E63946] hover:bg-[#cc2f3b]">Choose plan</Button>
        </div>
      ))}
    </section>
  )
}
