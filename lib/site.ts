import { images, type Img } from "./images";

export const site = {
  brand: "Shaanks",
  descriptor: "Jewellery Marketing, Websites & Photography",
  tagline: "Launch your jewellery collection with product photography, a mobile store and targeted ads. Get a project quote from Shaanks Studio.",
  url: "",
  whatsapp: "919104125990",
  phone: "+91 91041 25990",
  email: "Shaanksstudio@gmail.com",
  social: { instagram: "", behance: "", youtube: "", linkedin: "" },
};

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const services = [
  {
    no: "01",
    slug: "marketing",
    title: "Digital marketing",
    short: "Marketing",
    line: "Tell us which collection you want to promote and who you want to reach. We plan the posts, produce reels and run ads that lead to your website or WhatsApp.",
    points: ["Social media planning", "Reels & ad creative", "Meta & Google Ads"],
    action: "Plan a campaign",
    layout: "showcase",
    shots: [images.concepts.social],
  },
  {
    no: "02",
    slug: "websites",
    title: "Website design & development",
    short: "Websites",
    line: "We build mobile-friendly websites for jewellers, from a catalogue with WhatsApp enquiries to a full ecommerce store. Customers can browse by collection, request a viewing or order online.",
    points: ["Design & development", "Shopify or Next.js", "Catalogue & checkout"],
    action: "Discuss a website",
    layout: "showcase",
    shots: [images.concepts.web],
  },
  {
    no: "03",
    slug: "photoshoots",
    title: "Jewellery photoshoots",
    short: "Photoshoots",
    line: "We plan each shot around where the image will appear. Get close-ups for product pages, portraits for your campaign and vertical videos for social media.",
    points: ["Product photography", "On-model shoots", "Retouching & video"],
    action: "Plan a photoshoot",
    layout: "gallery",
    shots: [images.hero[1], images.services.photography[1], images.portfolio[7]],
  },
];

export type Media = { type: "image"; src: string } | { type: "video"; src: string; poster?: string };

export type Work = {
  slug: string;
  title: string;
  service: string;
  description: string;
  media: Media;
  alt: string;
};

// These are illustrative briefs. The page labels them as concepts.
function concept(slug: string, title: string, service: string, image: Img, description: string): Work {
  return { slug, title, service, description, alt: image.alt, media: { type: "image", src: image.src } };
}

export const works: Work[] = [
  concept("pearl-website", "The Pearl Edit", "Website design", images.concepts.web,
    "A responsive storefront concept with a collection landing page and a mobile catalogue for browsing pearl jewellery."),
  concept("bridal-launch", "Crimson Vows", "Digital marketing", images.concepts.bridal,
    "A bridal campaign concept for a jeweller looking to book private viewings through Instagram ads."),
  concept("diamond-shoot", "Solitaire Study", "Product photography", images.portfolio[0],
    "A lighting reference for a catalogue shoot. The dark background helps customers see the stone’s cut and the setting in one frame."),
  concept("appointments", "Private Viewings", "Website development", images.concepts.appointment,
    "A boutique website concept that takes visitors from a collection story to an appointment request on desktop or mobile."),
  concept("social", "The Daily Edit", "Social media", images.concepts.social,
    "A sequence of three Instagram Stories pairing product details with styling ideas for an everyday jewellery line."),
  concept("festive-ads", "Gilded Traditions", "Ad creative", images.concepts.festive,
    "A festive campaign concept pairing a styled portrait with an invitation to explore the jeweller’s collection."),
  concept("light", "A Sliver of Light", "Art direction", images.portfolio[5],
    "A campaign photography reference using directional light and negative space to frame a single gold ring."),
  concept("on-model", "Pearls in Blue", "On-model photography", images.portfolio[7],
    "An on-model reference for a product page, showing how a choker fits and how the matching studs look at scale."),
];

export const workStill = (w: Work) => (w.media.type === "video" ? (w.media.poster ?? "") : w.media.src);

export const process = [
  { no: "01", title: "Your brief", line: "Tell us about your brand, your audience and the next collection or business goal you have in mind." },
  { no: "02", title: "Scope & direction", line: "We agree on what you’ll receive, when it’s due and what it will cost. Depending on the brief, we share a campaign plan, site layout or shoot moodboard." },
  { no: "03", title: "Production", line: "Review your ad concepts, website previews or sample edits while there’s still time to refine the details." },
  { no: "04", title: "Launch & handover", line: "We deliver the finished images, launch your website or publish your campaign. For ongoing ads, we track enquiries and review performance with you." },
];

export const faq = [
  { q: "What does Shaanks Studio do for jewellery brands?", a: "Shaanks Studio photographs jewellery, builds catalogue and ecommerce websites, and runs digital campaigns. For a bridal launch, for example, we can photograph the collection, build a page for it and run ads that invite customers to book a showroom visit." },
  { q: "Should I choose a catalogue or an online store?", a: "Choose a catalogue if customers usually ask about custom sizing, request a price or visit your showroom before buying. Choose an online store if you can list prices and stock, take payments and ship orders directly." },
  { q: "Can I hire you for just one service?", a: "Yes. You can commission a photoshoot, a website or a marketing campaign on its own. We can also plan all three around the same collection launch." },
  { q: "Can you build a website without online payments?", a: "Yes. A catalogue can show your collections and direct visitors to WhatsApp or a showroom appointment. For online sales, we can plan product pages, a cart and checkout." },
  { q: "Which marketing channels do you manage?", a: "We can plan your content, create posts and reels, and manage Meta or Google Ads. Together we decide which results to track, such as WhatsApp enquiries, appointments or online orders." },
  { q: "Can you work with photos I already have?", a: "Yes. Share the images you have permission to use. We’ll review their quality and suggest any missing angles or formats for the website and campaign." },
  { q: "What do you need for a jewellery photoshoot?", a: "Send the approximate number of pieces, reference images, where the photos will appear and your target date. We can then discuss styling, models, location and how the pieces will be handled." },
  { q: "How do I get a quote and timeline?", a: "Share your collection size, the services you need and your target date with Shaanks Studio by WhatsApp or email. A website quote depends on features and catalogue size, a shoot on the shot list, and a campaign on the channels and creative work involved." },
];
