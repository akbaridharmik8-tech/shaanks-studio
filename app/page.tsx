import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Atelier from "@/components/sections/Atelier";
import RingStage from "@/components/sections/RingStage";
import ServiceJourney from "@/components/sections/ServiceJourney";
import Results from "@/components/sections/Results";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Atelier />
        <RingStage />
        <ServiceJourney />
        <Process />
        <Results />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
