'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface CheckoutFormProps {
  apiEndpoint?: string
  itemName?: string
  itemPrice?: string
}

export default function CheckoutForm({
  apiEndpoint = '/api/stripe/create-checkout-session',
  itemName = 'Flow Unlimited Membership',
  itemPrice = '$149 / month',
}: Partial<CheckoutFormProps>) {
  return (
    <form action={apiEndpoint} method="post" className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-3">
      <div className="space-y-3 rounded-xl border bg-white p-4 md:col-span-2">
        <Input name="firstName" placeholder="First name" required />
        <Input name="lastName" placeholder="Last name" required />
        <Input name="email" type="email" placeholder="Email" required />
        <Input name="phone" placeholder="Phone" />
      </div>
      <div className="rounded-xl border bg-muted/20 p-4">
        <p className="font-semibold">Order summary</p>
        <div className="mt-2 flex justify-between text-sm">
          <span>{itemName}</span>
          <span>{itemPrice}</span>
        </div>
        <Button type="submit" className="mt-4 w-full bg-[#E63946] hover:bg-[#cc2f3b]">Continue to payment</Button>
      </div>
    </form>
  )
}
