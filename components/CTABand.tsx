"use client";

import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface CTABandProps {
  title?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function CTABand({
  title = 'Start your calm, stronger routine this week.',
  primaryLabel = 'Book a class',
  primaryHref = '/schedule',
  secondaryLabel = 'View memberships',
  secondaryHref = '/memberships',
}: Partial<CTABandProps>) {
  return (
    <section className="bg-[#1A1A2E] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-lg font-semibold">{title}</p>
        <div className="flex gap-2">
          <Button asChild className="bg-[#E63946] hover:bg-[#cc2f3b]">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#1A1A2E]">
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
