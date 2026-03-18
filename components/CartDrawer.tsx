'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CartItem {
  id: string
  name: string
  price: number
  qty: number
  imageSrc: string
}
interface CartDrawerProps {
  items?: CartItem[]
  checkoutHref?: string
}

export default function CartDrawer({
  items = [
    {
      id: '1',
      name: '5-Class Pack',
      price: 89,
      qty: 1,
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577158/site-images/ecommerce/10330120.jpg',
    },
  ],
  checkoutHref = '/checkout',
}: Partial<CartDrawerProps>) {
  const [open, setOpen] = useState(false)
  const [cart, setCart] = useState(items)

  const subtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart])

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <ShoppingBag className="mr-2 h-4 w-4" /> Cart
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <aside className="ml-auto h-full w-full max-w-md bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-lg border p-2">
                  <Image src={item.imageSrc} alt={item.name} width={80} height={60} unoptimized className="rounded-md object-cover" />
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">${item.price}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() =>
                          setCart((prev) => prev.map((p) => (p.id === item.id ? { ...p, qty: Math.max(1, p.qty - 1) } : p)))
                        }
                        className="rounded border p-1"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => setCart((prev) => prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p)))}
                        className="rounded border p-1"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t pt-4">
              <div className="mb-3 flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <Button asChild className="w-full bg-[#E63946] hover:bg-[#cc2f3b]">
                <a href={checkoutHref}>Proceed to checkout</a>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
