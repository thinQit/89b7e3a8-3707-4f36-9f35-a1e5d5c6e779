export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ProductGrid from "@/components/ProductGrid";

export default function GiftCardsPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Give a calmer week"
          subtitle="Digital gift cards delivered instantly—use for classes, workshops, or private sessions."
          primaryCta={{ label: "Choose an Amount", href: "/gift-cards#amounts" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <ProductGrid />
      </section>
    </main>
  );
}
