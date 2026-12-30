import { site } from "./site";

export const budgets = ["Undecided", "Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 lakh – ₹5 lakh", "₹5 lakh+"];
export const intro = "Hi Shaanks Studio, I’d like to discuss a project for my jewellery brand.";

export function validPhone(phone: string) {
  return /^\+?[\d\s().-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, ""));
}

export function emailDraft(sender: string, brief: string) {
  const subject = encodeURIComponent(`Project enquiry from ${sender}`);
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(brief)}`;
}
