import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createCheckoutSessionSchema } from "@/lib/validators";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

const SKU_PRICE_MAP: Record<string, number> = {
  "SF-CLASS-VIN-01": 24,
  "SF-CLASS-YIN-01": 32,
  "SF-CLASS-SLOW-01": 24,
  "SF-CLASS-REST-01": 26,
  "SF-PACK-INTRO-03": 39,
  "SF-PACK-05": 110,
  "SF-PACK-10": 200,
  "SF-WS-BREATH-01": 45,
  "SF-WS-HIPS-01": 55,
  "SF-WS-RUN-01": 55,
  "SF-PRIV-60-01": 120,
  "SF-PRIV-90-01": 165,
  "SF-PRIV-3PK-01": 330,
  "SF-MEM-FLOW-01": 129,
  "SF-MEM-RESTORE-01": 159,
  "SF-MEM-FOUNDERS-01": 199,
  "SF-GC-50": 50,
  "SF-GC-100": 100,
  "SF-GC-150": 150,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createCheckoutSessionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (!stripe) {
      return NextResponse.json(
        { error: "Stripe is not configured." },
        { status: 500 }
      );
    }

    const origin = new URL(request.url).origin;
    const successUrl = parsed.data.successUrl ?? `${origin}/checkout/success`;
    const cancelUrl = parsed.data.cancelUrl ?? `${origin}/checkout?canceled=true`;

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = parsed.data.items.map(
      (item) => {
        const amount = SKU_PRICE_MAP[item.sku];

        if (!amount) {
          throw new Error(`Unknown SKU: ${item.sku}`);
        }

        return {
          quantity: item.quantity,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(amount * 100),
            product_data: {
              name: item.sku,
              metadata: { sku: item.sku },
            },
          },
        };
      }
    );

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: parsed.data.customer.email,
      metadata: {
        firstName: parsed.data.customer.firstName,
        lastName: parsed.data.customer.lastName,
        phone: parsed.data.customer.phone ?? "",
      },
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Failed to create checkout session URL." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        id: session.id,
        url: session.url,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Create checkout session error:", error);

    if (error instanceof Error && error.message.startsWith("Unknown SKU:")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 }
    );
  }
}
