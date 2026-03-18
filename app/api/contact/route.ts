import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, topic, message } = parsed.data;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CONTACT_API_KEY
            ? { Authorization: `Bearer ${process.env.CONTACT_API_KEY}` }
            : {}),
        },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          source: "serene-flow-website",
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("Contact forwarding error:", text);
        return NextResponse.json(
          { error: "Unable to submit message right now." },
          { status: 502 }
        );
      }
    } else {
      console.info("Contact fallback submission:", {
        name,
        email,
        topic,
        message,
      });
    }

    return NextResponse.json(
      { success: true, message: "Your message has been received." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to submit message." },
      { status: 500 }
    );
  }
}
