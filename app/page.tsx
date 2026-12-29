import { ProjectBrief } from "@/components/ui/ProjectBrief";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Atelier from "@/components/sections/Atelier";
import ServiceJourney from "@/components/sections/ServiceJourney";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

import type { Metadata } from "next";
import { absolute } from "@/lib/search";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

const studio = { "@id": absolute("/#studio") };
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...studio, "@type": "Organization", name: site.brand + " Studio",
      url: absolute("/"), description: site.tagline, email: site.email,
      telephone: "+" + site.whatsapp, image: absolute("/opengraph-image.jpg"),
    },
    { "@type": "WebSite", name: site.brand + " Studio", url: absolute("/"), publisher: studio, inLanguage: "en-IN" },
    ...services.map(service => ({
      "@type": "Service", "@id": absolute("/#service-" + service.no),
      name: service.title, serviceType: service.points, description: service.line,
      provider: studio, audience: { "@type": "BusinessAudience", audienceType: "Jewellery brands" },
      image: service.shots.map(shot => absolute(shot.src)),
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <Header />
      <ProjectBrief>
        <main id="main">
          <Hero />
          <Statement />
          <Atelier />
          <ServiceJourney />
          <Process />
          <Faq />
          <Contact />
        </main>
      </ProjectBrief>
      <Footer />
    </>
  );
}
