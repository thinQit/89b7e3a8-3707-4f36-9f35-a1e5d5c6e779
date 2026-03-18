'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface SearchBarProps {
  items?: string[]
  placeholder?: string
  className?: string
  onSearch?: (value: string) => void
}

export default function SearchBar({
  items = ['Vinyasa Flow', 'Beginner Yoga', 'Sound Bath Workshop', 'Private Session', 'Monthly Membership'],
  placeholder = 'Search classes, workshops, memberships...',
  className = '',
  onSearch,
}: Partial<SearchBarProps>) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') setQuery('')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const filtered = items.filter((item) => item.toLowerCase().includes(query.toLowerCase())).slice(0, 5)

  return (
    <div className={cn('relative w-full', className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          onSearch?.(e.target.value)
        }}
        placeholder={placeholder}
        className="pl-9 pr-20"
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
        {query && (
          <Button type="button" variant="ghost" size="sm" onClick={() => setQuery('')} className="h-7 px-2">
            <X className="h-4 w-4" />
          </Button>
        )}
        <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground md:inline-block">
          ⌘K
        </kbd>
      </div>
      {query && (
        <div className="absolute z-20 mt-2 w-full rounded-xl border bg-background p-2 shadow-md">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
              >
                {item}
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-sm text-muted-foreground">No matches found.</p>
          )}
        </div>
      )}
    </div>
  )
}
