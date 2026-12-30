import DriveGallery from "@/components/sections/DriveGallery";
import ConceptProjects from "./ConceptProjects";

export const metadata = {
  title: "Jewellery portfolio | Shaanks Studio",
  description: "Explore sample jewellery campaigns, online storefronts and on-model photography concepts.",
  alternates: { canonical: "/portfolio" },
};

export default function Page() {
  return (
    <>
      <DriveGallery full />
      <ConceptProjects />
    </>
  );
}
