import { NextResponse } from "next/server";
import { newsletterSubscribeSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSubscribeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { email } = parsed.data;

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.NEWSLETTER_API_KEY
            ? { Authorization: `Bearer ${process.env.NEWSLETTER_API_KEY}` }
            : {}),
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("Newsletter provider error:", text);
        return NextResponse.json(
          { error: "Unable to subscribe at this time." },
          { status: 502 }
        );
      }
    } else {
      console.info("Newsletter fallback subscription:", { email });
    }

    return NextResponse.json(
      { success: true, message: "Subscribed successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Newsletter subscribe error:", error);
    return NextResponse.json(
      { error: "Failed to process subscription." },
      { status: 500 }
    );
  }
}
