export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import ContactForm from "@/components/ContactForm";
import FeaturesGrid from "@/components/FeaturesGrid";

export default function ContactPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="Questions? We’re here."
          subtitle="Ask about class recommendations, private sessions, accessibility, or booking help."
          primaryCta={{ label: "Send a Message", href: "/contact#form" }}
          secondaryCta={{ label: "Call the Studio", href: "tel:+15125550138" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <ContactForm />
      </section>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <FeaturesGrid
          headline="Visit Serene Flow"
          subheadline="Easy to find in East Austin—arrive a few minutes early to settle in."
          features={[
            { icon: "MapPin", title: "Address", description: "214 Willow Street, Suite B, Austin, TX 78702" },
            { icon: "Car", title: "Parking", description: "Free street parking on Willow St. + paid lot behind the building." },
            { icon: "Accessibility", title: "Accessibility", description: "Ground-floor entry and inclusive support on request." },
          ]}
        />
      </section>
    </main>
  );
}
