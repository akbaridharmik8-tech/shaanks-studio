/* ==========================================================================
   PORTFOLIO AND SERVICE IMAGES — change photos here.

   EASY WAY (no code): every image is a file in /public/images/. To change one,
   upload your photo with the SAME file name and it replaces the old one.
     public/images/portfolio/01.webp … 08   → photos in the scrolling gallery
                                               (and the full-screen work viewer)
     public/images/services/…               → photos beside each service

   If your photo is a .jpg or .png, either rename the file, or change ".webp"
   to ".jpg"/".png" on that line below. Also update `alt` (a short description
   of the photo, read by Google and screen readers).

   Portfolio and services: any shape, about 1600–2000px on the long side.
   ========================================================================== */

export type Img = { src: string; alt: string };

export const images = {
  /** Portfolio order matches the scrolling gallery.
      Titles, clients and results for each are in lib/site.ts → works. */
  portfolio: [
    { src: "/images/portfolio/01.webp", alt: "Diamond solitaire ring on a dark stand" }, // 01 · The Solitaire Edit
    { src: "/images/portfolio/02.webp", alt: "Bride in red with kundan necklace, nath and maang tikka" }, // 02 · Nisha Bridal Reels
    { src: "/images/portfolio/03.webp", alt: "Rose gold diamond drop earrings on blue paper" }, // 03 · Rose Gold Edit
    { src: "/images/portfolio/04.webp", alt: "Woman in window light wearing a gold collar necklace" }, // 04 · Golden Hour Campaign
    { src: "/images/portfolio/05.webp", alt: "Kundan choker and maang tikka with red and green stones" }, // 05 · Kundan Heritage Story
    { src: "/images/portfolio/06.webp", alt: "Hands wearing layered gold bracelets" }, // 06 · Festive Bangles Edit
    { src: "/images/portfolio/07.webp", alt: "Diamond necklace, bracelet, ring and earrings set on pale blue" }, // 07 · Diamond Line Online Store
    { src: "/images/portfolio/08.webp", alt: "Pearl necklace and earrings in an open jewellery box" }, // 08 · Pearl Season
  ] as Img[],

  /** Photos shown beside each service in the "Services & work" section. */
  services: {
    // Jewellery photography: 3 photos
    photography: [
      { src: "/images/services/photography-1.webp", alt: "Solitaire · macro" },
      { src: "/images/services/photography-2.webp", alt: "Pear diamond" },
      { src: "/images/services/photography-3.webp", alt: "Two tone band" },
    ] as Img[],
    // Reels & campaign films: 3 phone screens
    reels: [
      { src: "/images/services/reels-1.webp", alt: "Gold necklace on a model in a floral dress" },
      { src: "/images/services/reels-2.webp", alt: "Gold jhumka earrings and jasmine in a bridal hairstyle" },
      { src: "/images/services/reels-3.webp", alt: "Bride wearing layered gold jewellery and a purple sari" },
    ] as Img[],
    // Social media: 9 photos in the phone feed
    social: [
      { src: "/images/services/social-1.webp", alt: "Woman in window light wearing a gold collar necklace" },
      { src: "/images/services/social-2.webp", alt: "Gold hoop earrings resting on an open book" },
      { src: "/images/services/social-3.webp", alt: "Pearl necklace and earrings in an open jewellery box" },
      { src: "/images/services/social-4.webp", alt: "Rose gold diamond drop earrings on blue paper" },
      { src: "/images/services/social-5.webp", alt: "Woman in a cream blazer wearing a gold chain necklace" },
      { src: "/images/services/social-6.webp", alt: "Pearl stud earrings in a black box on a wooden table" },
      { src: "/images/services/social-7.webp", alt: "Bride in red with kundan necklace, nath and maang tikka" },
      { src: "/images/services/social-8.webp", alt: "Rose gold cuff bracelet on embroidered fabric" },
      { src: "/images/services/social-9.webp", alt: "Kundan choker and maang tikka with red and green stones" },
    ] as Img[],
    // Performance ads: 2 ad cards
    ads: [
      { src: "/images/services/ads-1.webp", alt: "Rose Gold Cuff" },
      { src: "/images/services/ads-2.webp", alt: "Festive Bangles" },
    ] as Img[],
    // Websites: 1 = big browser photo, 2 = phone photo
    website: [
      { src: "/images/services/website-1.webp", alt: "Emerald pendant on a diamond necklace and matching ring" },
      { src: "/images/services/website-2.webp", alt: "Coordinated diamond jewellery set on pale blue" },
    ] as Img[],
  },
};
