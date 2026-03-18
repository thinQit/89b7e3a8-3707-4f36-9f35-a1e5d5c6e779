export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface ProductItem {
  sku: string;
  name: string;
  price: number;
  currency: string;
  shortDescription?: string;
  href: string;
  tags?: string[];
}

export interface Testimonial {
  name: string;
  title: string;
  rating: number;
  quote: string;
}

export interface ScheduleItem {
  date: string;
  time: string;
  title: string;
  instructor: string;
  priceLabel: string;
  href: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface NewsletterInput {
  email: string;
}
