import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "Get in touch | Shaanks Studio",
  description: "Tell Shaanks Studio about your next project and request a quote by WhatsApp or email.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <Contact standalone />;
}
