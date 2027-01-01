import Image from "next/image";
import { ArrowDownRightIcon, ArrowUpRightIcon, DownloadSimpleIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Glint } from "@/components/ui/Wordmark";
import { SectionLabel } from "@/components/ui/Reveal";
import { images } from "@/lib/images";
import { absolute } from "@/lib/search";
import { site, waLink } from "@/lib/site";
import { BriefExample, ShotPlanner, WorkflowStep } from "./PlanningTools";
import s from "./about.module.css";

const title = "About Shaanks Studio | Creative studio for jewellery brands";
const description = "Get to know Shaanks Studio. See how to plan a jewellery shoot, website or campaign remotely, from the first brief and quote to approvals and handover.";
const portrait = "/images/carousel/05-960.avif";

export const metadata = {
  title, description, alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", images: [portrait] },
  twitter: { card: "summary_large_image", title, description, images: [portrait] },
};

const studio = { "@id": absolute("/#studio") };
const graph = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": absolute("/about#page"),
  url: absolute("/about"), name: title, description, inLanguage: "en-IN",
  isPartOf: { "@id": absolute("/#website") },
  mainEntity: {
    ...studio, "@type": "Organization", name: site.brand + " Studio",
    url: absolute("/"), description: site.tagline, email: site.email, telephone: "+" + site.whatsapp,
  },
  publisher: studio,
  breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
    { "@type": "ListItem", position: 2, name: "About", item: absolute("/about") },
  ] },
};

const chapters = [
  ["expertise", "Our services"], ["example", "Sample launch"], ["remote", "Remote workflow"],
  ["planning", "Costs & care"], ["handover", "Handover"],
];

const services = [
  {
    title: "Photography", image: images.services.reels[1],
    question: "“How big is it when worn?”",
    reason: "A close-up shows the setting. An on-ear portrait shows the drop. We plan each frame around a question your buyer needs answered.",
    bring: "Product codes, piece count, measurements, references and where the images will appear.",
    scope: "Catalogue photos, styled shots, model portraits or short videos. Agree on angles, crops and final file sizes.",
    href: "/photoshoot-checklist", link: "See a sample shot list",
  },
  {
    title: "Websites", image: { src: "/images/studies/tide-preview.webp", alt: "Mobile design concept for a pearl collection and a bracelet enquiry page" },
    question: "“Can I try it on or order it?”",
    reason: "We build catalogues for personalised quotes and showroom visits, and online stores for pieces with a known size, price and stock level.",
    bring: "Logo, product data, prices or quote rules, stock, shipping terms, return policy and enquiry number.",
    scope: "Collection and product pages, WhatsApp enquiries, appointment requests or checkout. Specify which integrations you need.",
    href: "/jewellery-website-guide", link: "Compare website options",
  },
  {
    title: "Marketing", image: { src: "/images/studies/after-hours-preview.webp", alt: "After Hours campaign poster inviting buyers to a private ruby collection preview" },
    question: "“Why should I visit now?”",
    reason: "We match the message to the occasion. A bridal preview might invite local buyers to a fitting. A gifting campaign might highlight an order deadline.",
    bring: "Audience, locations, offers, available inventory, campaign dates and a separate budget for ads.",
    scope: "A content calendar, social posts, reels or Meta and Google campaigns. Agree on publishing, tracking and reporting.",
    href: "/services/marketing", link: "Explore campaigns",
  },
];

const example = [
  ["The photograph", "Show both rings on the same hand so a buyer can compare the round and square settings at a glance."],
  ["The campaign", "Ask a specific question in the ad. A buyer who prefers the square setting can tap through to see that ring."],
  ["The website", "Show the product code, available sizes and viewing options. Carry the code into the WhatsApp draft so the showroom knows which piece to prepare."],
];

const stages = [
  {
    title: "Send a short brief",
    client: "Share your brand, city, collection, ideal customer, deadline and budget range. A website or Instagram link helps.",
    studio: "We clarify the goal and suggest what to make first. Tell us if you already have photos, a website or an ad account.",
  },
  {
    title: "Confirm scope and price",
    client: "Check the itemised quote, payment dates, milestones, usage rights, revision rounds and exclusions before you commit.",
    studio: "We define what each fee covers, what we need from you and which dates depend on products, approvals or third parties.",
  },
  {
    title: "Agree on a direction",
    client: "Choose one decision-maker. Share brand files and examples you like, with a note on what you would change.",
    studio: "Depending on the work, we share a visual reference board and shot list, a page layout or a campaign plan for approval.",
  },
  {
    title: "Review the first version",
    client: "Check colour, scale, product codes, prices and claims. Tie each change to a file or screenshot, for example, “E02, side view — show the full setting.”",
    studio: "We share sample edits, a preview link or ad drafts. We apply agreed revisions and flag any new work that affects the cost or date.",
  },
  {
    title: "Give the final sign-off",
    client: "Confirm the final version in writing. For a launch, check stock, timing and who will answer incoming enquiries.",
    studio: "We check the approved files and, where relevant, test mobile pages, forms, payment steps and ad destinations before release.",
  },
  {
    title: "Receive the work",
    client: "Open the files, verify account access and confirm that test messages or orders arrive. Keep a copy of the approved version.",
    studio: "We deliver the agreed exports or publish the approved work. We confirm who handles updates, support and reporting after launch.",
  },
];

const questions = [
  ["How do we handle valuable pieces without meeting?",
    "Agree on the shoot location and whether a representative needs to attend. Before dispatch, confirm the inventory, condition photos, declared value, insurance, authorised recipients and return arrangements in writing. Check the carrier’s jewellery restrictions. At each handover, match the pieces to the list and record who received them."],
  ["What determines the quote?",
    "Shoots depend on the number of pieces, angles, styling, models and retouching. Websites depend on page types, catalogue size, data entry and integrations. Campaigns depend on formats, channels and management time. Ask for a breakdown of studio fees, taxes, ad spend and outside costs such as talent, hosting or paid apps."],
  ["When can we launch, and how do payments work?",
    "Share your fixed event date and work backwards through testing, revisions, production and approvals. Confirm the schedule, any advance, payment milestones and cancellation terms in the written proposal. A brief alone does not reserve a shoot date or authorise spending."],
  ["Can we use existing images and accounts?",
    "Yes, if the quality, formats and permissions suit the intended use. Share a few original files first. For a website or ad account, invite the studio with the minimum role needed. Keep ownership, billing and recovery details with your business. Never share passwords, OTPs or payment details in a brief."],
  ["What if we need another round of changes?",
    "Define what counts as a revision and how many rounds are included. A new model, extra product, reshoot or new checkout feature can change the scope. Ask for the extra fee and revised delivery date before approving an addition."],
  ["Who can use the photos and creative files?",
    "Confirm the permitted channels, territories and duration, especially for paid ads, print and model images. Ask whether raw files, editable designs, source code and third-party licences are included. Record any restrictions on the studio showing your collection publicly."],
  ["What happens after the handover?",
    "Agree on a contact for issues, any support period, ongoing fees and who renews the domain, hosting or apps. Decide how long files will be stored. For managed ads, confirm the reporting dates and who can approve changes to the spend."],
];

function Download() {
  return <a className={s.download} href="/Shaanks-Studio-Client-Guide.pdf" download>
    <DownloadSimpleIcon aria-hidden /> Download client guide <span className="label">PDF</span>
  </a>;
}

function LaunchExample() {
  return (
    <section id="example" className={s.example} aria-labelledby="example-heading">
      <div className={s.exampleIntro}>
        <SectionLabel no="02" dark>Illustrative launch</SectionLabel>
        <h2 className="display" id="example-heading">Two rings. <em>One viewing.</em></h2>
        <p>Imagine a jeweller introducing two emerald rings by appointment. Here’s how one collection can carry through a shoot, an ad and a website.</p>
      </div>
      <fieldset className={s.sequence}>
        <legend className="sr-only">Explore each part of this example</legend>
        {example.map(([name, text], i) => (
          <label className={s.frame} key={name}>
            <input type="radio" name="frame" className="sr-only" defaultChecked={i === 0} value={name} />
            <span className={s.frameCopy}>
              <span className="label">0{i+1}</span>
              <span><strong>{name}</strong><span className={s.shortName}>{["Photo", "Campaign", "Website"][i]}</span><span className={s.frameText}>{text}</span></span>
              <ArrowDownRightIcon aria-hidden />
            </span>
            <span className={s.art} aria-hidden>
              {i === 0 && <Image {...images.services.ads[0]} alt="" width={1250} height={1250} />}
              {i === 1 && <span className={s.ad}>
                <span>V E R R A</span>
                <Image src={images.services.ads[0].src} alt="" width={1250} height={1250} />
                <em>Which cut feels like you?</em>
                <span className="label">Explore the emerald edit</span>
              </span>}
              {i === 2 && <Image src="/images/studies/emerald-preview.webp" alt="" width={1120} height={800} />}
            </span>
          </label>
        ))}
      </fieldset>
      <figure className={s.quote}>
        <figcaption className="label">Example enquiry</figcaption>
        <blockquote>“Can I try on the square emerald ring, E02, in size 12 this Saturday?”</blockquote>
        <p>The team can check that size and offer a time. Count confirmed visits separately from ad clicks and messages.</p>
      </figure>
    </section>
  );
}

export default function Page() {
  return (
    <article className={s.about}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
      <header className={s.hero}>
        <div className={s.introduction}>
          <p className={`label ${s.eyebrow}`}><Glint /> About the studio</p>
          <h1 className="display">Shaanks <em>Studio.</em></h1>
          <p>We’re a creative studio for jewellery brands. We photograph collections, build websites and run campaigns for independent jewellers, showrooms and online stores.</p>
          <p>Work with us on one service or a full launch. You can share a brief, review previews and approve the work by email or WhatsApp.</p>
          <div className={s.actions}>
            <a className="btn btn-primary" href="#expertise">Explore the guide <ArrowDownRightIcon aria-hidden /></a>
            <a className={s.link} href="/portfolio">View portfolio <ArrowUpRightIcon aria-hidden /></a>
          </div>
        </div>
        <figure className={s.cover}>
          <Image src={portrait} alt={images.carousel[4].alt} width={960} height={960} loading="eager" fetchPriority="high" />
          <div><Image src="/images/carousel/06-400.avif" alt={images.carousel[5].alt} width={400} height={531} loading="eager" /></div>
        </figure>
        <nav className={s.contents} aria-label="Client guide chapters">
          {chapters.map(([id,label],i) => <a key={id} href={"#" + id}>
            <span className="label">0{i+1}</span>{label}<ArrowDownRightIcon aria-hidden />
          </a>)}
          <Download />
        </nav>
      </header>

      <section id="expertise" className={s.expertise} aria-labelledby="services-heading">
        <SectionLabel no="01">What we do</SectionLabel>
        <h2 className="display" id="services-heading">Questions from the <em>jewellery counter.</em></h2>
        <p>Start with the question buyers ask most. If they can’t judge scale, start with photos. If they can’t book a viewing, improve the website. If the collection is ready and needs an audience, plan a campaign.</p>
        <div className={s.services} role="group" aria-label="Explore services">
          {services.map((service, i) => (
            <div className={s.service} key={service.title}>
              <label className={s.choice}>
                <input type="radio" className="sr-only" name="service-preview" aria-label={service.title} defaultChecked={i === 0} value={service.title} />
                <span className={s.photo}><Image {...service.image} fill sizes="30vw" /></span>
                <span className={s.choiceName}>{service.title}</span>
              </label>
              <div>
                <h3 className="display">{service.title}</h3>
                <p className={s.question}><em>{service.question}</em></p>
                <p>{service.reason}</p>
                <dl>
                  <dt>What to share</dt><dd>{service.bring}</dd>
                  <dt>What we can deliver</dt><dd>{service.scope}</dd>
                </dl>
              </div>
              <a className={s.link} href={service.href}>{service.link}<ArrowUpRightIcon aria-hidden /></a>
            </div>
          ))}
        </div>
      </section>

      <LaunchExample />

      <section id="remote" className={s.remote} aria-labelledby="remote-heading">
        <div className={s.processIntro}>
          <SectionLabel no="03">Working remotely</SectionLabel>
          <h2 id="remote-heading" className="display">From your <em>first message.</em></h2>
          <p>Use one email thread or WhatsApp conversation for decisions. Name a contact on each side and keep a shared folder for files and versioned previews.</p>
          <Image {...images.hero[0]} width={1672} height={941} />
          <a className={s.link} href="/process">See the bridal shoot process <ArrowUpRightIcon aria-hidden /></a>
        </div>
        <ol className={s.stages}>
          {stages.map((step, i) => <WorkflowStep key={step.title} index={i} {...step} />)}
        </ol>
        <BriefExample />
      </section>

      <section className={s.planning} id="planning" aria-labelledby="planning-heading">
        <div className={s.planningIntro}>
          <SectionLabel no="04">Costs &amp; care</SectionLabel>
          <h2 id="planning-heading" className="display">Before you <em>commit.</em></h2>
          <p>Use these questions to compare proposals. Costs, dates and rights depend on your written agreement.</p>
          <ShotPlanner />
        </div>
        <div className={s.questions}>
          {questions.map(([q,a], i) => <details key={q} open={i === 0}>
            <summary><h3>{q}</h3><PlusIcon aria-hidden /></summary>
            <p>{a}</p>
          </details>)}
          <a className={s.link} href="/terms">Website terms <ArrowUpRightIcon aria-hidden /></a>
        </div>
      </section>

      <section className={s.handover} id="handover" aria-labelledby="handover-heading">
        <SectionLabel no="05">Handover</SectionLabel>
        <h2 className="display" id="handover-heading">What you <em>take away.</em></h2>
        <p>Match the final delivery to the agreed scope. These are the checks to make before closing a project.</p>
        <div className={s.delivery}>
          <Image src="/images/carousel/02-960.avif" alt={images.carousel[1].alt} width={960} height={960} />
          <div>
            <h3 className="display">Photography files</h3>
            <p>Match the file list to your product codes and shot list. Open a full-resolution file and a web export, check colour and crops, then back up your approved set and usage terms.</p>
            <h3 className="display">Website access</h3>
            <p>Check that your business can manage the domain, hosting and store. Try editing a product, sending an enquiry and placing a test order if checkout is included. Confirm where alerts go.</p>
            <h3 className="display">Campaign records</h3>
            <p>Keep the approved copy, creative files, dates and spend summary. Compare qualified enquiries, booked visits or paid orders with the original goal. Use that result to decide what to test next.</p>
          </div>
        </div>
        <div className={s.end}>
          <Download />
          <a href={waLink("Hi Shaanks Studio, I have a question about the client guide.")}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </section>
    </article>
  );
}
