export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ProductGrid from "@/components/ProductGrid";
import CTABand from "@/components/CTABand";

export default function PrivateSessionsPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Private yoga sessions built around your body"
          subtitle="Alignment, mobility, strength, and recovery—guided 1:1 with a plan you can repeat at home."
          primaryCta={{ label: "Book a Private", href: "/private-sessions#options" }}
          secondaryCta={{ label: "Ask a Question", href: "/contact?topic=private" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <ProductGrid />
      </section>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <CTABand />
      </section>
    </main>
  );
}
