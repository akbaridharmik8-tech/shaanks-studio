import Image from "next/image";
import { Wordmark } from "@/components/ui/Wordmark";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function OgCard() {
  return (
    <div className="relative isolate flex h-[630px] w-[1200px] flex-col justify-between overflow-hidden bg-black p-12 text-white">
      <Image className="-z-20 object-cover object-bottom" src={images.hero[0].src} alt="" fill unoptimized loading="eager" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/45 to-transparent" />
      <div className="origin-top-left scale-180"><Wordmark /></div>
      <div>
        <p className="label mb-8 text-lg">{site.descriptor}</p>
        <h1 className="display text-[110px]">Jewellery<br />in <em>motion.</em></h1>
      </div>
    </div>
  );
}
