"use client";

import { CalendarDays, Clock, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScheduleListProps {
  sessions?: { id: string; title: string; date: string; time: string; instructor: string; href: string }[]
}

export default function ScheduleList({
  sessions = [
    { id: '1', title: 'Morning Flow', date: 'Mon, Apr 8', time: '7:00 AM', instructor: 'Ava', href: '/book/morning-flow' },
    { id: '2', title: 'Yin Restore', date: 'Tue, Apr 9', time: '6:30 PM', instructor: 'Noah', href: '/book/yin-restore' },
  ],
}: Partial<ScheduleListProps>) {
  return (
    <div className="mx-auto max-w-5xl space-y-3 px-4">
      {sessions.map((s) => (
        <div key={s.id} className="flex flex-col gap-3 rounded-xl border bg-white p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">{s.title}</p>
            <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" />{s.date}</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{s.time}</span>
              <span className="inline-flex items-center gap-1"><User className="h-4 w-4" />{s.instructor}</span>
            </div>
          </div>
          <Button asChild className="bg-[#E63946] hover:bg-[#cc2f3b]"><a href={s.href}>Book now</a></Button>
        </div>
      ))}
    </div>
  )
}
