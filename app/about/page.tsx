export const dynamic = 'force-dynamic';

import HeroSpotlight from "@/components/HeroSpotlight";
import FeaturesGrid from "@/components/FeaturesGrid";
import GalleryMasonry from "@/components/GalleryMasonry";
import CTABand from "@/components/CTABand";

export default function AboutPage() {
  return (
    <main>
      <div className="animate-fade-in-up">
        <HeroSpotlight
          title="A studio designed for calm, clarity, and consistency"
          subtitle="Serene Flow blends modern movement science with traditional yoga—so you feel better in your body and steadier in your mind."
          primaryCta={{ label: "Meet the Team", href: "/about#team" }}
          secondaryCta={{ label: "Book a Class", href: "/classes" }}
        />
      </div>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <FeaturesGrid
          headline="Our approach"
          subheadline="Breath-led movement, smart alignment, and options for every body."
          features={[
            { icon: "Heart", title: "Beginner-Friendly", description: "Clear cueing and modifications in every class." },
            { icon: "Shield", title: "Props Included", description: "Mats, blocks, straps, and bolsters at no extra cost." },
            { icon: "Users", title: "Small Groups", description: "Class sizes capped for personal guidance." },
          ]}
        />
      </section>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <GalleryMasonry
          headline="Studio moments"
          images={[
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577132/site-images/ecommerce/16675631.jpg", alt: "Yoga studio scene" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577154/site-images/ecommerce/10330119.jpg", alt: "Calm class setup" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577103/site-images/ecommerce/29502370.jpg", alt: "Teacher assisting student" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577128/site-images/ecommerce/16675634.jpg", alt: "Props and mats arranged" },
          ]}
        />
      </section>
      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <CTABand />
      </section>
    </main>
  );
}
