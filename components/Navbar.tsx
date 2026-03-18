'use client'

import { useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import SearchBar from '@/components/SearchBar'
import Link from 'next/link'

interface NavbarProps {
  logoText?: string
  links?: { label: string; href: string }[]
  cartCount?: number
  className?: string
}

export default function Navbar({
  logoText = 'Serene Flow',
  links = [
    { label: 'Classes', href: '/classes' },
    { label: 'Workshops', href: '/workshops' },
    { label: 'Private Sessions', href: '/private-sessions' },
    { label: 'Memberships', href: '/memberships' },
  ],
  cartCount = 2,
  className = '',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <header className={cn('sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur', className)}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-[#1A1A2E]">{logoText}</Link>
        <nav className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm text-[#1A1A2E] hover:text-[#E63946]">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>
        <Button variant="outline" size="sm" className="ml-auto hidden md:inline-flex">
          <ShoppingBag className="mr-2 h-4 w-4" /> Cart ({cartCount})
        </Button>

        <button className="ml-auto md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
          <div className="ml-auto h-full w-[85%] max-w-sm bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-semibold">{logoText}</p>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SearchBar className="mb-4" />
            <div className="space-y-1">
              {links.map((link) => (
                <Link key={link.label} href={link.href} className="block rounded-md px-3 py-2 hover:bg-muted">
                  {link.label}
                </Link>
              ))}
            </div>
            <Button className="mt-4 w-full bg-[#E63946] hover:bg-[#cc2f3b]">
              <ShoppingBag className="mr-2 h-4 w-4" /> Cart ({cartCount})
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
