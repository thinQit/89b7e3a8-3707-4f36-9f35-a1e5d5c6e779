"use client";

import { cn } from '@/lib/utils'
import Link from 'next/link'

interface CategoryNavProps {
  categories?: { name: string; href: string; badge?: string }[]
  className?: string
}

export default function CategoryNav({
  categories = [
    { name: 'Beginner', href: '/classes/beginner', badge: 'Best value' },
    { name: 'Vinyasa', href: '/classes/vinyasa' },
    { name: 'Workshops', href: '/workshops', badge: 'New' },
    { name: 'Private', href: '/private-sessions' },
    { name: 'Memberships', href: '/memberships' },
  ],
  className = '',
}: Partial<CategoryNavProps>) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <div className="mx-auto flex max-w-7xl gap-3 px-4 py-4">
        {categories.map((cat) => (
          <Link key={cat.name} href={cat.href} className="whitespace-nowrap rounded-full border bg-white px-4 py-2 text-sm hover:border-[#E63946]">
            {cat.name}
            {cat.badge ? <span className="ml-2 rounded-full bg-[#E63946]/10 px-2 py-0.5 text-xs text-[#E63946]">{cat.badge}</span> : null}
          </Link>
        ))}
      </div>
    </div>
  )
}
