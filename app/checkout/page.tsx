export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import CheckoutForm from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Checkout"
          subtitle="Secure payment and a clear summary—then you’re booked."
          primaryCta={{ label: "Complete Purchase", href: "/checkout#form" }}
          secondaryCta={{ label: "Continue Shopping", href: "/classes" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <CheckoutForm />
      </section>
    </main>
  );
}
