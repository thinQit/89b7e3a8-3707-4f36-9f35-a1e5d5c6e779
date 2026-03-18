export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import FeaturesGrid from "@/components/FeaturesGrid";

export default function PoliciesPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Policies designed to be fair and simple"
          subtitle="Clear expectations help everyone have a calm experience—before, during, and after class."
          primaryCta={{ label: "Read Policies", href: "/policies#details" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <FeaturesGrid
          headline="Booking, cancellations, and studio guidelines"
          subheadline="The essentials, in plain language."
          features={[
            { icon: "Clock", title: "Cancellation Window", description: "Cancel or reschedule up to 6 hours before class." },
            { icon: "Bell", title: "Waitlist", description: "You’ll be notified when a spot opens." },
            { icon: "Package", title: "What to Bring", description: "Comfortable clothes and water; mats + props provided." },
            { icon: "DoorOpen", title: "Arrival", description: "Arrive 10 minutes early. Doors open 15 minutes before class." },
          ]}
        />
      </section>
    </main>
  );
}
