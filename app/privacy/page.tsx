import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  description: "How Shaanks Studio prepares your enquiry on your device and shares drafts through WhatsApp or email.",
  title: `Privacy | ${site.brand} Studio`,
};

export default function Privacy() {
  return (
    <LegalPage title="Enquiry privacy" sections={[
      { heading: "Preparing your brief", body: "This website builds a draft on your device using the details you enter. These may include your name, business, contact details, website or social profile, selected services, project goals, timeline, budget and message. The form has no submission database." },
      { heading: "WhatsApp and email", body: "When you choose WhatsApp, your brief is included in a link to WhatsApp. Choosing email opens a draft in your email app. Those services handle the draft under their own privacy policies. Please leave out passwords, payment details and other sensitive information." },
      { heading: "Contacting the studio", body: `Shaanks Studio receives the enquiry when you send the message. For questions about the information you shared, including correction or deletion requests, contact ${site.email}.` },
    ]} />
  );
}
