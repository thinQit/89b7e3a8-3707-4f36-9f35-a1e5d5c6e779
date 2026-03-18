"use client";

import Image from 'next/image'
import { Star } from 'lucide-react'

interface TestimonialsGridProps {
  testimonials?: { name: string; quote: string; rating: number; avatar: string }[]
  showAggregate?: boolean
}

export default function TestimonialsGrid({
  testimonials = [
    {
      name: 'Maya R.',
      quote: 'Serene Flow helped me stay consistent and grounded each week.',
      rating: 5,
      avatar: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577358/site-images/team-people/1181401.jpg',
    },
  ],
  showAggregate = true,
}: Partial<TestimonialsGridProps>) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      {showAggregate && <p className="mb-4 text-sm text-muted-foreground">Rated 4.9/5 from 300+ student reviews</p>}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-xl border bg-white p-4">
            <div className="mb-2 flex items-center gap-2">
              <Image src={t.avatar} alt={t.name} width={40} height={40} unoptimized className="h-10 w-10 rounded-full object-cover" />
              <p className="font-medium">{t.name}</p>
            </div>
            <p className="text-sm text-muted-foreground">{t.quote}</p>
            <div className="mt-2 flex">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
