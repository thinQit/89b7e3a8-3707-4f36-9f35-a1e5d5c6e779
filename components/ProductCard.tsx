'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, Plus, Star } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  title?: string
  description?: string
  price?: string
  tags?: string[]
  imageSrc?: string
}

export default function ProductCard({
  title = 'Sunrise Vinyasa Class',
  description = 'Dynamic flow to build strength, mobility, and calm.',
  price = '$24',
  tags = ['Popular', 'All levels'],
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577107/site-images/ecommerce/29502359.jpg',
}: Partial<ProductCardProps>) {
  const [compare, setCompare] = useState(false)

  return (
    <Card className="overflow-hidden rounded-xl border bg-card shadow-sm transition hover:shadow-md">
      <Image
        src={imageSrc}
        alt={`Class - ${title} photo showing studio space or teacher in action`}
        width={1200}
        height={800}
        unoptimized
        className="h-44 w-full object-cover"
      />
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[#1A1A2E]">{title}</h3>
          <p className="font-bold text-[#1A1A2E]">{price}</p>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-2 py-1 text-xs">{tag}</span>
          ))}
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 bg-[#E63946] hover:bg-[#cc2f3b]">
            <Plus className="mr-2 h-4 w-4" /> Quick add
          </Button>
          <Button variant={compare ? 'default' : 'outline'} onClick={() => setCompare(!compare)}>
            <Heart className="mr-1 h-4 w-4" /> Compare
          </Button>
        </div>
        <div className="flex items-center text-xs text-muted-foreground">
          <Star className="mr-1 h-3.5 w-3.5 fill-current text-yellow-500" /> 4.9 average rating
        </div>
      </div>
    </Card>
  )
}
