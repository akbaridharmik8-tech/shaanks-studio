import type { MetadataRoute } from "next";
import { absolute } from "@/lib/search";
import { services } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), images: services.flatMap(s => s.shots.map(shot => absolute(shot.src))) },
    { url: absolute("/jewellery-website-guide") },
    { url: absolute("/photoshoot-checklist") },
    { url: absolute("/privacy") },
    { url: absolute("/terms") },
  ];
}
