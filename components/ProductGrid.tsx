'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import ProductCard from '@/components/ProductCard'

interface Product {
  title: string
  description: string
  price: string
  tags: string[]
  imageSrc: string
}
interface ProductGridProps {
  products?: Product[]
  className?: string
}

export default function ProductGrid({
  products = [
    {
      title: 'Drop-in Class',
      description: 'Flexible single-class booking.',
      price: '$24',
      tags: ['Flexible'],
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577128/site-images/ecommerce/32831065.jpg',
    },
    {
      title: 'Weekend Workshop',
      description: 'Deep-dive breath + mobility session.',
      price: '$79',
      tags: ['Workshop'],
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577158/site-images/ecommerce/29502357.jpg',
    },
  ],
  className = '',
}: Partial<ProductGridProps>) {
  return (
    <section className={cn('mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6', className)}>
      {products.map((product, idx) => (
        <motion.div
          key={product.title + idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.08 }}
        >
          <ProductCard {...product} />
        </motion.div>
      ))}
    </section>
  )
}
