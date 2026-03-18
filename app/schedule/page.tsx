export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ScheduleList from "@/components/ScheduleList";
import CTABand from "@/components/CTABand";

export default function SchedulePage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Your week, made calmer"
          subtitle="Browse upcoming classes and workshops, then book in a few clicks."
          primaryCta={{ label: "Jump to Calendar", href: "/schedule#calendar" }}
          secondaryCta={{ label: "New Student Offer", href: "/classes/intro-pack-3" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <ScheduleList />
      </section>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <CTABand />
      </section>
    </main>
  );
}
