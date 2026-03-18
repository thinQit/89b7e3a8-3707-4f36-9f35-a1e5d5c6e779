export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ProductGrid from "@/components/ProductGrid";
import ComparisonTable from "@/components/ComparisonTable";
import CTABand from "@/components/CTABand";

export default function ClassesPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Classes that meet you where you are"
          subtitle="Choose drop-ins or packs. Filter by intensity, goal, and time—then book instantly."
          primaryCta={{ label: "Search Classes", href: "/classes#catalog" }}
          secondaryCta={{ label: "New Student Intro Pack", href: "/classes/intro-pack-3" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <ProductGrid />
      </section>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <ComparisonTable />
      </section>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <CTABand />
      </section>
    </main>
  );
}
