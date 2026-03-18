"use client";

import Link from "next/link";

interface FooterProps {
  brand?: string;
}

export default function Footer({ brand = "Serene Flow" }: Partial<FooterProps>) {
  return (
    <footer className="border-t bg-[#F8F9FA]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="font-bold text-[#1A1A2E]">{brand}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Yoga classes, workshops, and private sessions.
          </p>
        </div>
        <div>
          <p className="font-semibold">Shop</p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              <Link href="/classes">Classes</Link>
            </li>
            <li>
              <Link href="/workshops">Workshops</Link>
            </li>
            <li>
              <Link href="/memberships">Memberships</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Studio</p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/schedule">Schedule</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Legal</p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
            <li>
              <Link href="/refunds">Cancellation policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
