import Faq from "@/components/sections/Faq";

export const metadata = {
  title: "Frequently asked questions | Shaanks Studio",
  description: "Find answers about planning a jewellery shoot, building a catalogue and getting a project quote.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return <Faq standalone />;
}
