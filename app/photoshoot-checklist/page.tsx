import Guide from "@/components/Guide";

const path = "/photoshoot-checklist";
const title = "Jewellery photoshoot checklist";
export const metadata = {
  title: title + " | Shaanks Studio", alternates: {canonical:path},
  description: "Plan a jewellery shoot with a sample shot list for earrings, a product preparation checklist and a brief for catalogue and campaign photography.",
};

export default function Page() {
  return <Guide path={path} title={title}>
    <p>List each piece by product code, then match each photograph to a customer question. A close-up shows the setting. A portrait shows how far the earrings drop below the ear.</p>
    <h2>Which shots should I request for earrings?</h2>
    <ol className="list-decimal space-y-3 pl-6">
      <li>Front view of the pair against a consistent background for the collection grid.</li>
      <li>Side view showing the clasp, post and depth of the setting.</li>
      <li>On-ear portrait showing scale and movement.</li>
      <li>Vertical campaign frame with space above the earrings for the launch message.</li>
    </ol>
    <h2>How many finished images will I need?</h2>
    <p>For example, six pairs with three catalogue views per pair need 18 final images. Add two campaign portraits of the featured pair for 20 edits. Agree on any additional crops before the shoot.</p>
    <h2>What should I send the photographer?</h2>
    <p>Share the product list, reference images, intended placements and delivery date. Confirm who cleans, transports and checks the pieces on return. Agree on model permissions and paid advertising rights before booking.</p>
    <a className="underline" href="/jewellery-website-guide">Choose a website for your collection</a>
  </Guide>;
}
