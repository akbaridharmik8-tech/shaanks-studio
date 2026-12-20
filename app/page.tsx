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

export default function Home() {
  return (
    <>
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
