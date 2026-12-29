import Guide from "@/components/Guide";

const path = "/jewellery-website-guide";
const title = "Jewellery websites for enquiries or online sales";
export const metadata = {
  title: title + " | Shaanks Studio", alternates: {canonical:path},
  description: "Compare a WhatsApp catalogue with an ecommerce store for your jewellery business. See which product details and buying steps each needs.",
};

export default function Page() {
  return <Guide path={path} title={title}>
    <p>Start with the last step in a typical sale. If customers need a fitting or a custom quote, build a catalogue around that conversation. If they can choose a size and pay immediately, build a store.</p>
    <h2>What should a bridal catalogue include?</h2>
    <p>Show each set on a model and list exactly which pieces are included. Give every set a reference number. A WhatsApp button can open a draft with the reference and a request for a viewing.</p>
    <blockquote className="border-l border-metal pl-5 italic">Example enquiry — Can I try on bridal set B12 this Saturday? I’d like to see the matching earrings too.</blockquote>
    <h2>What does a ready-to-ship store need?</h2>
    <p>For a ring, show the band width, metal, finish and size guide beside the size selector. Check stock for the chosen size before checkout. Show the delivery estimate and resizing policy before payment.</p>
    <h2>Can one website support both?</h2>
    <p>Yes. A jeweller can offer checkout for stocked rings and appointment booking for bespoke sets. Track completed orders and confirmed appointments separately to see which collections generate each outcome.</p>
    <a className="underline" href="/photoshoot-checklist">Plan your product photographs</a>
  </Guide>;
}
