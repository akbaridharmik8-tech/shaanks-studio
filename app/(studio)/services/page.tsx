import ServiceJourney from "@/components/sections/ServiceJourney";
import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "Jewellery marketing, photography and web services | Shaanks Studio",
  description: "Compare campaign planning, website development and photography services for your jewellery collection.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <><ServiceJourney standalone /><Contact /></>;
}
