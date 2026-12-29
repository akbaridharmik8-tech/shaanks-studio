import { absolute } from "@/lib/search";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return new Response([
    "# " + site.brand + " Studio",
    "",
    "> " + site.tagline + " The studio provides creative services. Jewellery shown in the portfolio illustrates concepts.",
    "",
    "## Services",
    ...services.map(s => "- [" + s.title + "](" + absolute("/#service-" + s.no) + ") — " + s.line),
    "",
    "## Project planning",
    "- [Portfolio concepts](" + absolute("/#work") + ")",
    "- [Frequently asked questions](" + absolute("/#faq") + ")",
    "- [Request a quote](" + absolute("/#contact") + ") — " + site.email + " or WhatsApp " + site.phone,
    "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
