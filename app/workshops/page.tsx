export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ProductGrid from "@/components/ProductGrid";
import CTABand from "@/components/CTABand";

export default function WorkshopsPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Workshops for deeper change"
          subtitle="Longer sessions that blend education, practice, and recovery—ideal for breakthroughs."
          primaryCta={{ label: "Browse Workshops", href: "/workshops#list" }}
          secondaryCta={{ label: "Join Newsletter", href: "/newsletter" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <ProductGrid />
      </section>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <CTABand />
      </section>
    </main>
  );
}
