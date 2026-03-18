'use client'

import { useState } from 'react'
import { X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface AnnouncementBarProps {
  message?: string
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

export default function AnnouncementBar({
  message = 'New student offer: 2 weeks unlimited classes for $39',
  ctaLabel = 'View intro pass',
  ctaHref = '/pricing',
  className = '',
}: Partial<AnnouncementBarProps>) {
  const [open, setOpen] = useState(true)

  if (!open) return null

  return (
    <div className={cn('w-full border-b bg-[#1A1A2E] text-white', className)}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#E63946]" />
          <p className="line-clamp-1">{message}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="h-8 bg-[#E63946] px-3 text-xs hover:bg-[#cc2f3b]">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          <button
            aria-label="Close announcement"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
