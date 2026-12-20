import Image from "next/image";
import { Wordmark, Glint } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";

export default function OgCard() {
  return (
    <div className="relative isolate flex h-[630px] w-[1200px] items-center overflow-hidden">
      <Image className="hero-silk" src="/images/hero/silk.webp" alt="" fill unoptimized loading="eager" />
      <div className="ml-20">
        <div className="absolute top-12"><Wordmark /></div>
        <p className="hero-kicker mb-6 mt-6"><Glint />{site.descriptor}</p>
        <h1 className="display text-[128px]">Jewellery<br />in <em className="text-[var(--metal)]">motion.</em></h1>
      </div>
      <div className="absolute top-8 right-12 size-[575px]">
        <Image src="/images/hero/solitaire/poster.webp" alt="" fill unoptimized loading="eager" />
        <Image src="/images/hero/facet-15.webp" className="absolute top-14 right-0" alt="" width={88} height={88} unoptimized />
        <Image src="/images/hero/facet-31.webp" className="absolute bottom-36 left-0" alt="" width={60} height={60} unoptimized />
      </div>
    </div>
  );
}
