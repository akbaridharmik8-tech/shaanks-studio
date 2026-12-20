import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "../ui/Wordmark";
import { site } from "@/lib/site";

const links = [
  ["#studio", "Studio"], ["#work", "Work"], ["#motion", "3D showcase"],
  ["#services", "Services"], ["#process", "Process"], ["#faq", "FAQ"],
];

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="studio-footer container-x">
      <div className="footer-grid">
        <nav aria-label="Footer">
          <p className="label">Explore</p>
          {links.map(([href, title]) => <a href={href} key={href}>{title}</a>)}
        </nav>
        <div className="footer-contact">
          <p className="label">Contact</p>
          <a href={`mailto:${site.email}`}>{site.email} <ArrowUpRightIcon aria-hidden /></a>
          <p>{site.phone}</p>
          {socials.map(([title, href]) => (
            <a key={href} href={href} className="capitalize" target="_blank" rel="noopener">{title} <ArrowUpRightIcon aria-hidden /></a>
          ))}
        </div>
        <div className="footer-stone" aria-hidden>
          <Image src="/images/hero/facet-23.webp" alt="" fill unoptimized />
        </div>
      </div>
      <a className="footer-title" href="#top"><Wordmark /></a>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} {site.brand} Studio</p>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/brand">Brand colours</Link>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
