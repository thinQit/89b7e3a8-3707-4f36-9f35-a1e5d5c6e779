import { NextResponse } from "next/server";

type CatalogCategory = "classes" | "workshops" | "private-sessions" | "memberships" | "gift-cards";

type CatalogItem = {
  sku: string;
  name: string;
  category: CatalogCategory;
  price: number;
  currency: "USD";
  href: string;
  description: string;
  metadata?: Record<string, string | number | boolean>;
};

const catalog: CatalogItem[] = [
  {
    sku: "SF-CLASS-VIN-01",
    name: "Vinyasa Flow (60 min) — Drop-In",
    category: "classes",
    price: 24,
    currency: "USD",
    href: "/classes/vinyasa-flow-drop-in",
    description: "A steady, breath-led flow to build strength and focus.",
  },
  {
    sku: "SF-CLASS-YIN-01",
    name: "Yin + Sound (75 min) — Drop-In",
    category: "classes",
    price: 32,
    currency: "USD",
    href: "/classes/yin-sound-drop-in",
    description: "Long holds + sound bath to downshift your nervous system.",
  },
  {
    sku: "SF-CLASS-SLOW-01",
    name: "Slow Flow (60 min) — Drop-In",
    category: "classes",
    price: 24,
    currency: "USD",
    href: "/classes/slow-flow-drop-in",
    description: "Low–moderate intensity flow for mobility and stress relief.",
  },
  {
    sku: "SF-CLASS-REST-01",
    name: "Restorative (60 min) — Drop-In",
    category: "classes",
    price: 26,
    currency: "USD",
    href: "/classes/restorative-drop-in",
    description: "Gentle restorative practice focused on recovery and sleep.",
  },
  {
    sku: "SF-PACK-INTRO-03",
    name: "New Student 3-Class Intro Pack",
    category: "classes",
    price: 39,
    currency: "USD",
    href: "/classes/intro-pack-3",
    description: "Try three classes in 14 days.",
  },
  {
    sku: "SF-PACK-05",
    name: "5-Class Pack",
    category: "classes",
    price: 110,
    currency: "USD",
    href: "/classes/5-class-pack",
    description: "Build consistency with a flexible class pack.",
  },
  {
    sku: "SF-PACK-10",
    name: "10-Class Pack",
    category: "classes",
    price: 200,
    currency: "USD",
    href: "/classes/10-class-pack",
    description: "Best-value class pack for routine practice.",
  },
  {
    sku: "SF-WS-BREATH-01",
    name: "Breathwork + Sound Reset (90 min)",
    category: "workshops",
    price: 45,
    currency: "USD",
    href: "/workshops/breathwork-sound-reset",
    description: "Downshift stress and build a repeatable breath practice.",
  },
  {
    sku: "SF-WS-HIPS-01",
    name: "Hip Mobility Lab (2 hours)",
    category: "workshops",
    price: 55,
    currency: "USD",
    href: "/workshops/hip-mobility-lab",
    description: "Strength + mobility drills for hips, knees, and low back.",
  },
  {
    sku: "SF-WS-RUN-01",
    name: "Yoga for Runners (2 hours)",
    category: "workshops",
    price: 55,
    currency: "USD",
    href: "/workshops/yoga-for-runners",
    description: "Targeted recovery and mobility for runners.",
  },
  {
    sku: "SF-PRIV-60-01",
    name: "Private Session — 60 minutes",
    category: "private-sessions",
    price: 120,
    currency: "USD",
    href: "/private-sessions/60-min",
    description: "Assessment + personalized practice + take-home plan.",
  },
  {
    sku: "SF-PRIV-90-01",
    name: "Private Session — 90 minutes",
    category: "private-sessions",
    price: 165,
    currency: "USD",
    href: "/private-sessions/90-min",
    description: "Extended private for deeper technique and mobility work.",
  },
  {
    sku: "SF-PRIV-3PK-01",
    name: "Private Session Pack — 3 x 60 minutes",
    category: "private-sessions",
    price: 330,
    currency: "USD",
    href: "/private-sessions/3-pack",
    description: "Structured three-session plan for faster progress.",
  },
  {
    sku: "SF-MEM-FLOW-01",
    name: "Flow Membership (Monthly)",
    category: "memberships",
    price: 129,
    currency: "USD",
    href: "/memberships#pricing",
    description: "Unlimited standard classes + 1 guest pass/month.",
  },
  {
    sku: "SF-MEM-RESTORE-01",
    name: "Restore Membership (Monthly)",
    category: "memberships",
    price: 159,
    currency: "USD",
    href: "/memberships#pricing",
    description: "Unlimited classes + priority waitlist + 2 guest passes.",
  },
  {
    sku: "SF-MEM-FOUNDERS-01",
    name: "Founders Membership (Monthly)",
    category: "memberships",
    price: 199,
    currency: "USD",
    href: "/memberships#pricing",
    description: "Unlimited classes + monthly private credit.",
  },
  {
    sku: "SF-GC-50",
    name: "Gift Card — $50",
    category: "gift-cards",
    price: 50,
    currency: "USD",
    href: "/checkout?sku=SF-GC-50",
    description: "Digital gift card delivered instantly.",
  },
  {
    sku: "SF-GC-100",
    name: "Gift Card — $100",
    category: "gift-cards",
    price: 100,
    currency: "USD",
    href: "/checkout?sku=SF-GC-100",
    description: "Digital gift card delivered instantly.",
  },
  {
    sku: "SF-GC-150",
    name: "Gift Card — $150",
    category: "gift-cards",
    price: 150,
    currency: "USD",
    href: "/checkout?sku=SF-GC-150",
    description: "Digital gift card delivered instantly.",
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.toLowerCase().trim() ?? "";
    const category = searchParams.get("category");

    const filtered = catalog.filter((item) => {
      const categoryMatch =
        !category ||
        item.category === category ||
        (category === "all" && true);

      if (!categoryMatch) return false;

      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query)
      );
    });

    return NextResponse.json(
      {
        items: filtered,
        total: filtered.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Catalog fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch catalog." },
      { status: 500 }
    );
  }
}
