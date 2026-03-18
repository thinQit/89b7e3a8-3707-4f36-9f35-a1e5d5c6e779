'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface ContactFormProps {
  apiEndpoint?: string
}

export default function ContactForm({ apiEndpoint = '/api/contact' }: Partial<ContactFormProps>) {
  const [topic, setTopic] = useState('General question')

  return (
    <form action={apiEndpoint} method="post" className="mx-auto max-w-2xl space-y-3 rounded-xl border bg-white p-6">
      <Input name="name" placeholder="Full name" required />
      <Input name="email" type="email" placeholder="Email address" required />
      <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full rounded-md border px-3 py-2">
        <option>General question</option>
        <option>Membership help</option>
        <option>Private sessions</option>
        <option>Corporate wellness</option>
      </select>
      <textarea name="message" required className="min-h-28 w-full rounded-md border px-3 py-2" placeholder="How can we help?" />
      <Button type="submit" className="bg-[#E63946] hover:bg-[#cc2f3b]">Send message</Button>
    </form>
  )
}
