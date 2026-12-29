// Photography and original design concepts used throughout the agency portfolio.
export type Img = { src: string; alt: string };

export const images = {
  carousel: [
    { src: "/images/carousel/01.webp", focus: "49% 47%", alt: "A gold maang tikka and earrings in a shaft of sunlight" },
    { src: "/images/carousel/02.webp", focus: "50% 40%", alt: "A portrait with gold jhumkas and a stack of bangles" },
    { src: "/images/carousel/03.webp", focus: "52% 42%", alt: "A diamond ring and henna framing a sunlit face" },
    { src: "/images/carousel/04.webp", focus: "54% 41%", alt: "A gold earring beneath a brocade veil" },
    { src: "/images/carousel/05.webp", focus: "51% 41%", alt: "A seated portrait with layers of pearls and a red brocade shawl" },
    { src: "/images/carousel/06.webp", focus: "58% 44%", alt: "A close-up of a gold ring in light filtered through a veil" },
    { src: "/images/carousel/07.webp", focus: "50% 42%", alt: "A model wearing an intricate gold earring and bangles" },
    { src: "/images/carousel/08.webp", focus: "47% 40%", alt: "Dappled light across a gold headpiece and ring" },
  ],
  concepts: {
    web: { src: "/images/concepts/web.webp", alt: "Desktop and phone layouts for a pearl collection website" },
    bridal: { src: "/images/concepts/bridal.webp", alt: "Crimson Vows social ad for a bridal jeweller" },
    social: { src: "/images/concepts/social.webp", alt: "Three Instagram Story designs for a jewellery campaign" },
    appointment: { src: "/images/concepts/appointment.webp", alt: "Desktop and mobile previews of a showroom booking page" },
    festive: { src: "/images/concepts/festive.webp", alt: "Festive campaign ad featuring a gold necklace and matching earrings" },
  },
  hero: [
    { src: "/images/hero/studio.webp", alt: "Camera monitor framing a model’s gold earring during a jewellery photoshoot" },
    { src: "/images/hero/brilliance.webp", alt: "A diamond bow necklace catching warm light" },
    { src: "/images/hero/profile.webp", alt: "Pearl earrings and a strand of pearls in amber light" },
  ] as Img[],
  portfolio: [
    { src: "/images/portfolio/01.webp", alt: "Diamond solitaire and pavé band on polished black wood" },
    { src: "/images/portfolio/02.webp", alt: "Model wearing a statement gemstone necklace in crimson light" },
    { src: "/images/hero/butterfly.webp", alt: "A diamond butterfly ring framed by the model’s hand" },
    { src: "/images/hero/profile.webp", alt: "A pearl necklace in golden side light" },
    { src: "/images/portfolio/05.webp", alt: "Model in a matching heritage necklace and earrings" },
    { src: "/images/portfolio/06.webp", alt: "A gold ring splitting a shaft of white light" },
    { src: "/images/portfolio/07.webp", alt: "Black and white portrait of a model wearing a diamond necklace" },
    { src: "/images/portfolio/08.webp", alt: "Pearl choker and stud earrings against deep blue" },
  ] as Img[],
  services: {
    photography: [
      { src: "/images/services/photography-1.webp", alt: "Diamond necklace with blue stone drops" },
      { src: "/images/services/photography-2.webp", alt: "Solitaire on black ridges" },
      { src: "/images/services/photography-3.webp", alt: "A gold ring on a crimson surface" },
    ] as Img[],
    reels: [
      { src: "/images/services/reels-1.webp", alt: "Sunlight on a chain necklace" },
      { src: "/images/services/reels-2.webp", alt: "Gold statement earring in profile" },
      { src: "/images/services/reels-3.webp", alt: "Bridal portrait with a choker and maang tikka" },
    ] as Img[],
    social: [
      { src: "/images/services/social-1.webp", alt: "Adjusting a gold hoop earring" },
      { src: "/images/services/social-2.webp", alt: "Gold rings on smooth pebbles" },
      { src: "/images/services/social-3.webp", alt: "Vintage gold jewellery in sunlight" },
      { src: "/images/services/social-4.webp", alt: "Pearls on shells" },
      { src: "/images/services/social-5.webp", alt: "Model holding a ring" },
      { src: "/images/services/social-6.webp", alt: "Jewellery on a blush backdrop" },
      { src: "/images/services/social-7.webp", alt: "Gold earrings and a strand of pearls" },
      { src: "/images/services/social-8.webp", alt: "A still life of rings and flowers" },
      { src: "/images/services/social-9.webp", alt: "A pair of small gold hoops" },
    ] as Img[],
    ads: [
      { src: "/images/services/ads-1.webp", alt: "Emerald and diamond rings" },
      { src: "/images/services/ads-2.webp", alt: "Rose gold pendant and matching earrings" },
    ] as Img[],
    website: [
      { src: "/images/services/website-1.webp", alt: "Portrait with a pearl choker on blue" },
      { src: "/images/services/website-2.webp", alt: "Jewelled bracelet on an outstretched arm" },
    ] as Img[],
  },
};
