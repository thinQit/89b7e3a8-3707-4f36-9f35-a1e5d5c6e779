import { z } from "zod";

export const checkoutItemSchema = z.object({
  sku: z.string().min(1, "SKU is required"),
  quantity: z.number().int().min(1).max(20).default(1),
});

export const createCheckoutSessionSchema = z.object({
  items: z.array(checkoutItemSchema).min(1, "At least one item is required"),
  successUrl: z.string().url().optional(),
  cancelUrl: z.string().url().optional(),
  customer: z.object({
    email: z.string().email(),
    firstName: z.string().min(1).max(100),
    lastName: z.string().min(1).max(100),
    phone: z.string().max(30).optional(),
  }),
});

export const newsletterSubscribeSchema = z.object({
  email: z.string().email(),
});

export const contactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  topic: z.enum(
    [
      "Class recommendation",
      "Workshops",
      "Private sessions",
      "Memberships",
      "Booking help",
      "Other",
    ],
    {
      errorMap: () => ({ message: "Invalid topic selected" }),
    }
  ),
  message: z.string().min(10).max(5000),
});

export type CreateCheckoutSessionInput = z.infer<typeof createCheckoutSessionSchema>;
export type NewsletterSubscribeInput = z.infer<typeof newsletterSubscribeSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
