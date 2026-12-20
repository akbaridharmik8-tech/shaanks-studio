import Image from "next/image";
import { Wordmark } from "@/components/ui/Wordmark";
import { images } from "@/lib/images";

export default function OgCard() {
  return (
    <div className="relative isolate flex h-[630px] w-[1200px] flex-col justify-between overflow-hidden bg-black p-12 text-white">
      <Image className="-z-20 object-cover object-center" src={images.hero[0].src} alt="" fill unoptimized loading="eager" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/35 to-black/25" />
      <div className="origin-top-left scale-180"><Wordmark /></div>
      <div>
        <h1 className="display text-[67px]">Marketing, websites &amp; photoshoots<br /><em>for jewellery brands.</em></h1>
      </div>
    </div>
  );
}
