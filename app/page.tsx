import { Suspense } from "react";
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
    {
      "@type": "WebPage", "@id": absolute("/#page"), url: absolute("/"),
      name: site.descriptor + " | Shaanks Studio", description: site.tagline,
      publisher: studio, about: studio, isPartOf: { "@id": absolute("/#website") },
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Shaanks Studio", item: absolute("/") },
      ] },
    },
    { "@type": "WebSite", "@id": absolute("/#website"), name: site.brand + " Studio", url: absolute("/"), publisher: studio, inLanguage: "en-IN" },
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
      <link rel="preload" as="image" href="/images/hero/glints.svg" fetchPriority="high" />
      <Header />
      <ProjectBrief>
        <main id="main">
          <Hero />
          <Suspense fallback={null}><Statement /></Suspense>
          <Suspense fallback={null}><Atelier /></Suspense>
          <Suspense fallback={null}><ServiceJourney /></Suspense>
          <section className="container-x section" aria-labelledby="planning">
            <h2 id="planning" className="display display-xl">Where should you <em>start?</em></h2>
            <p className="mt-6 max-w-2xl text-lg">Start with the buying decision your customers find hardest. Compare these three examples before choosing a service.</p>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              <div>
                <h3 className="display text-3xl">Do buyers need a fitting?</h3>
                <p className="my-4 leading-relaxed text-taupe">Choose a catalogue with appointment requests for custom bridal sets. Choose checkout for pieces with fixed prices and available sizes.</p>
                <a className="underline underline-offset-4" href="/jewellery-website-guide">Compare catalogue and store websites</a>
              </div>
              <div>
                <h3 className="display text-3xl">Is the size hard to judge?</h3>
                <p className="my-4 leading-relaxed text-taupe">Pair a close-up with an on-model photograph. For example, show the clasp of a jhumka in detail and its drop against the jawline.</p>
                <a className="underline underline-offset-4" href="/photoshoot-checklist">Use the jewellery photoshoot checklist</a>
              </div>
              <div>
                <h3 className="display text-3xl">Ready to promote a launch?</h3>
                <p className="my-4 leading-relaxed text-taupe">Choose a campaign when the photos and collection page are ready. For a showroom event, measure confirmed bookings from each ad.</p>
                <a className="underline underline-offset-4" href="#service-01">Explore campaign planning</a>
              </div>
            </div>
          </section>
          <Suspense fallback={null}><Process /></Suspense>
          <Suspense fallback={null}><Faq /></Suspense>
          <Suspense fallback={null}><Contact /></Suspense>
        </main>
      </ProjectBrief>
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}
