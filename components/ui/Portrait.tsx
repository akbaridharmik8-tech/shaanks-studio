import type { Img } from "@/lib/images";

export default function Portrait({ photo, sizes, eager = false }: {
  photo: Img & { focus?: string }; sizes: string; eager?: boolean;
}) {
  const base = photo.src.slice(0, -5);
  const srcSet = [400, 640, 960].map(w => base + "-" + w + ".avif " + w + "w").join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <img src={photo.src} alt={photo.alt} loading={eager ? "eager" : "lazy"}
        width={640} height={640} draggable={false} style={{ objectPosition: photo.focus }} />
    </picture>
  );
}
