"use client";

import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Glint } from "../ui/Wordmark";
import WorkImage from "../ui/WorkImage";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import ServiceFan from "./ServiceFan";

const first = `At ${site.brand} Studio, we help jewellers launch new collections. We shoot the pieces, build the website and run campaigns that bring customers to`;
const ending = "your store or showroom.";
const subjects = ["Digital marketing", "Website design", "Product photography", "Social media", "Ecommerce", "Campaign films", "Paid ads"];

export default function Statement({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const portrait = images.concepts.social;
  return (
    <section id="studio" className="container-x intro">
      <div className="studio-strip" aria-hidden>
        <div>{[0, 1].map(copy => (
          <div key={copy}>{subjects.map(subject => <span key={subject}><Glint />{subject}</span>)}</div>
        ))}</div>
      </div>
      <div className="mx-auto max-w-3xl pt-14">
        <Heading className="display text-3xl">{standalone ? "About Shaanks Studio" : "What is jewellery marketing?"}</Heading>
        <p className="mt-4 text-lg leading-relaxed text-taupe">Jewellery marketing helps buyers discover a collection and decide what to try on or buy. Shaanks Studio helps jewellery retailers and designers launch collections with photography, websites and ads that lead to showroom visits or online orders.</p>
      </div>
      <ServiceFan />
      <div className="statement">
        <div className="studio-line">
          <a href="/portfolio" className="label">View portfolio <ArrowDownRightIcon /></a>
          <div className="studio-inset">
            <span>Choose one service or bring us in for the whole launch.</span>
            <div><WorkImage {...portrait} sizes="12vw" /></div>
          </div>
        </div>
        <p className="display">{first} <em>{ending}</em></p>
      </div>
    </section>
  );
}
