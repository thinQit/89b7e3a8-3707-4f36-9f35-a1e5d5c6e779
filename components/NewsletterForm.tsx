'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface NewsletterFormProps {
  title?: string
  incentive?: string
  apiEndpoint?: string
}

export default function NewsletterForm({
  title = 'Join the Serene Flow newsletter',
  incentive = 'Get 10% off your first workshop booking.',
  apiEndpoint = '/api/newsletter',
}: Partial<NewsletterFormProps>) {
  const [email, setEmail] = useState('')

  return (
    <section className="mx-auto max-w-3xl rounded-xl border bg-muted/30 p-6 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{incentive}</p>
      <form action={apiEndpoint} method="post" className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" />
        <Button type="submit" className="bg-[#E63946] hover:bg-[#cc2f3b]">Subscribe</Button>
      </form>
      <p className="mt-2 text-xs text-muted-foreground">We respect your privacy. Unsubscribe anytime.</p>
    </section>
  )
}
