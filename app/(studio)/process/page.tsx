import Image from "next/image";
import { ArrowDownRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { images } from "@/lib/images";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import ShotViewer from "./ShotViewer";
import styles from "./process.module.css";

export const metadata = {
  title: "Our jewellery creative process | Shaanks Studio",
  description: "Follow a jewellery launch from the first brief to the final campaign. See a sample moodboard, on-model photos and a showroom booking page.",
  alternates: { canonical: "/process" },
};

const chapters = [
  {
    id: "brief", name: "Your brief", title: "Start with", emphasis: "the goal.",
    intro: "We start by asking which pieces you want to feature, who wears them and what you want customers to do next.",
    example: "For a bridal collection, the goal might be to book private fittings. That gives us a starting point for every photo, ad and page we make.",
    action: "What to send", detail: "Share your collection list, launch date, budget range and a link to your store or Instagram.",
    href: "/contact", link: "Share your brief",
  },
  {
    id: "direction", name: "Creative direction", title: "Set the", emphasis: "look.",
    intro: "We agree on the scope, cost and review dates. For a shoot, we plan the styling and shot list. For a website or campaign, we map out the pages or ads.",
    example: "For this bridal concept, we pair antique gold with deep red silk. Warm side lighting brings out the texture of the metal against the fabric.",
    action: "What you approve", detail: "Review the visual direction, deliverables, quote and timeline before production begins.",
    href: "/photoshoot-checklist", link: "See the shoot checklist",
  },
  {
    id: "production", name: "Production", title: "Refine the", emphasis: "details.",
    intro: "We share sample edits, ad drafts or a working website preview while there’s still time to make changes.",
    example: "Compare three frames from the bridal shoot. A portrait shows how the earrings sit, a close-up reveals the setting and a wider shot brings the full set together.",
    action: "What to check", detail: "Check stone colour, metal finish and product names. On a website, try the enquiry flow on your phone. Send us one set of notes.",
    href: "/portfolio", link: "Explore the portfolio",
  },
  {
    id: "launch", name: "Launch & handover", title: "Go", emphasis: "live.",
    intro: "After your sign-off, we deliver the final images, publish your website or launch the approved ads, depending on your brief.",
    example: "Before the bridal campaign goes live, we test the ad link, request a fitting on a phone and confirm the enquiry reaches the showroom.",
    action: "What you receive", detail: "Your handover includes the agreed files or site access. For ongoing campaigns, we review enquiries and bookings with you.",
    href: "/services/websites", link: "Explore jewellery websites",
  },
];

function Moodboard() {
  return (
    <figure className={styles.board}>
      <figcaption><em>Bridal edit</em><span className="label">Moodboard</span></figcaption>
      <div className={styles.tiles}>
        {[1, 3, 0].map(i => (
          <div key={i}>
            <Image src={images.carousel[i].src.replace(".webp", "-640.avif")} alt={images.carousel[i].alt}
              fill sizes="(max-width: 760px) 50vw, 25vw" />
          </div>
        ))}
      </div>
      <div className={styles.palette} aria-label="Colour palette" role="list">
        {["Onyx", "Brocade", "Amber", "Gold", "Silk"].map(shade =>
          <span role="listitem" key={shade}>{shade}</span>)}
      </div>
    </figure>
  );
}

export default function Page() {
  const artwork = [
    <div key="brief" className={styles.pair}>
      {[4, 1].map(i => <Image key={i} {...images.services.social[i]} width={453} height={680} />)}
    </div>,
    <Moodboard key="direction" />,
    <ShotViewer key="production" />,
    <figure key="launch" className={styles.site}>
      <Image {...images.concepts.appointment} width={1800} height={1150} />
      <figcaption>Website concept <span>Private appointments</span></figcaption>
    </figure>,
  ];

  return (
    <article className={styles.story} id="process-guide">
      <header className={styles.hero}>
        <Image {...images.hero[0]} fill sizes="100vw" loading="eager" fetchPriority="high" />
        <div className={styles.lead}>
          <p className={`label ${styles.label}`}>Our process</p>
          <h1 className="display">
            <MaskLines animateOnMount lines={["From brief", <span key="launch">to <em>launch.</em></span>]} />
          </h1>
          <p>Follow a bridal collection from the first shoot plan to a showroom booking, through photography, web design and marketing.</p>
        </div>
        <nav aria-label="Process steps">
          {chapters.map((step, i) => (
            <a key={step.id} href={`#${step.id}`}>
              <span className="label">0{i + 1}</span>{step.name}<ArrowDownRightIcon aria-hidden />
            </a>
          ))}
        </nav>
      </header>
      <div className={styles.steps}>
        {chapters.map((step, i) => (
          <section key={step.id} id={step.id} className={styles.chapter} aria-labelledby={step.id + "-title"}>
            <Reveal className={styles.copy}>
              <p className={`label ${styles.label}`}><span>0{i + 1}</span>{step.name}</p>
              <h2 className="display" id={step.id + "-title"}>{step.title} <em>{step.emphasis}</em></h2>
              <p>{step.intro}</p>
              <p>{step.example}</p>
              <h3>{step.action}</h3>
              <p>{step.detail}</p>
              <a href={step.href}>{step.link} <ArrowUpRightIcon aria-hidden /></a>
            </Reveal>
            <div className={styles.visual}>{artwork[i]}</div>
          </section>
        ))}
      </div>
      <section className={styles.closing}>
        <h2 className="display">What are you <em>planning?</em></h2>
        <p>Start with a single photoshoot, a website or a full collection launch. Tell us what you have in mind and when you need it.</p>
        <a className="btn btn-primary" href="/contact">Start a project <ArrowUpRightIcon aria-hidden /></a>
      </section>
    </article>
  );
}
