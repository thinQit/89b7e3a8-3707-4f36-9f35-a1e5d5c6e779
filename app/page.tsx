export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import CategoryNav from "@/components/CategoryNav";
import ProductGrid from "@/components/ProductGrid";
import TrustBadges from "@/components/TrustBadges";
import TestimonialsGrid from "@/components/TestimonialsGrid";
import NewsletterForm from "@/components/NewsletterForm";
import StatsCounter from "@/components/StatsCounter";

export default function HomePage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Find your calm—then book it in minutes."
          subtitle="Serene Flow is a modern yoga studio offering grounding classes, restorative workshops, and 1:1 private sessions. Browse by goal, compare options, and reserve your spot with confidence."
          primaryCta={{ label: "Shop Classes", href: "/classes" }}
          secondaryCta={{ label: "View Schedule", href: "/schedule" }}
        />
      </div>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <CategoryNav />
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <ProductGrid />
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <TrustBadges />
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <TestimonialsGrid />
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <StatsCounter
          stats={[
            { value: "4.9", label: "Google Rating" },
            { value: "186+", label: "Student Reviews" },
            { value: "18", label: "Max Class Size" },
            { value: "6:30am", label: "Weekday Start" },
          ]}
        />
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <NewsletterForm />
      </section>
    </main>
  );
}
