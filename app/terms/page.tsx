import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  description: "What to confirm before commissioning a website, campaign or jewellery shoot, including usage rights and delivery terms.",
  title: `Terms | ${site.brand} Studio`,
};

export default function Terms() {
  return (
    <LegalPage title="Website terms" sections={[
      { heading: "Studio services", body: "Shaanks Studio provides marketing, website development and photography services for jewellery businesses. The jewellery pictured here illustrates creative work. This site does not take orders for jewellery." },
      { heading: "Concept projects", body: "The portfolio and showreel contain illustrative designs and sample photography. The brand names and interfaces in the mockups are creative examples. They do not represent client endorsements or performance guarantees." },
      { heading: "Project enquiries", body: "Sending a brief starts a conversation. Before commissioning work, confirm the scope, price, schedule, revisions and usage rights with the studio. For shoots, agree on the handling of any pieces before sending them." },
      { heading: "Content and permissions", body: `Images and designs may be subject to third-party rights. Contact ${site.email} about permission to use material from this site.` },
    ]} />
  );
}
