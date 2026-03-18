"use client";

import { Check } from 'lucide-react'

interface ComparisonTableProps {
  className?: string
}

export default function ComparisonTable({ className = '' }: Partial<ComparisonTableProps>) {
  const rows = [
    ['Price', '$24/class', '$89 / 5 classes', '$149/month'],
    ['Booking priority', 'Standard', 'Priority 48h', 'Priority + waitlist'],
    ['Guest passes', '—', '1 / month', '2 / month'],
    ['Workshops discount', '—', '10%', '20%'],
  ]

  return (
    <div className={'mx-auto max-w-7xl px-4 ' + className}>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Feature</th>
              <th className="p-3 text-left">Drop-in</th>
              <th className="p-3 text-left">Class Pack</th>
              <th className="p-3 text-left">Membership</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t">
                <td className="p-3 font-medium">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
                <td className="p-3 flex items-center gap-2">{row[3]} <Check className="h-4 w-4 text-emerald-600" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
