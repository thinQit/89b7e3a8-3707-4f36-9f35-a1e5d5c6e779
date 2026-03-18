export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import PricingTiers from "@/components/PricingTiers";

export default function MembershipsPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Memberships that make consistency effortless"
          subtitle="Unlimited practice, simple perks, and a calm routine you can rely on."
          primaryCta={{ label: "Choose a Membership", href: "/memberships#pricing" }}
          secondaryCta={{ label: "Compare Options", href: "/classes#compare" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <PricingTiers />
      </section>
    </main>
  );
}
