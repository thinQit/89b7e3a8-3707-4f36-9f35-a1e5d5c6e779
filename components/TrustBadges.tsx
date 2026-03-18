"use client";

import { CalendarClock, Lock, ShieldCheck, Users } from 'lucide-react'

interface TrustBadgesProps {
  items?: { title: string; desc: string; icon: string }[]
}

export default function TrustBadges({
  items = [
    { title: 'Secure checkout', desc: 'Encrypted payments for all bookings.', icon: 'Lock' },
    { title: 'Reschedule window', desc: 'Free changes up to 12 hours before class.', icon: 'CalendarClock' },
    { title: 'Waitlist support', desc: 'Auto-notify when a spot opens.', icon: 'Users' },
    { title: 'Trusted studio', desc: 'Top-rated by local wellness community.', icon: 'ShieldCheck' },
  ],
}: Partial<TrustBadgesProps>) {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = { Lock, CalendarClock, Users, ShieldCheck }

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = iconMap[item.icon] || ShieldCheck
        return (
          <div key={item.title} className="rounded-xl border bg-white p-4">
            <Icon className="mb-2 h-5 w-5 text-[#E63946]" />
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        )
      })}
    </section>
  )
}
