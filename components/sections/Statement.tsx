"use client";

import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Glint } from "../ui/Wordmark";
import ServiceFan from "./ServiceFan";

const subjects = ["Digital marketing", "Website design", "Product photography", "Social media", "Ecommerce", "Campaign films", "Paid ads"];

export default function Statement() {
  return (
    <section id="studio" className="container-x intro">
      <div className="studio-strip" aria-hidden>
        <div>{[0, 1].map(copy => (
          <div key={copy}>{subjects.map(subject => <span key={subject}><Glint />{subject}</span>)}</div>
        ))}</div>
      </div>
      <div className="studio-summary">
        <h2 className="display">
          What is <em>jewellery marketing?</em>
        </h2>
        <p>Jewellery marketing helps people discover a collection and decide what to try on or buy. At Shaanks Studio, we photograph your pieces, build your website and run campaigns for your showroom or online store.</p>
      </div>
      <ServiceFan />
      <div className="statement">
        <p className="display">A bridal launch might start with a portrait, lead to a collection page and end with a <em>private viewing.</em></p>
        <a className="btn btn-secondary" href="/portfolio">View portfolio <ArrowDownRightIcon aria-hidden /></a>
      </div>
    </section>
  );
}
