import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "../ui/Wordmark";
import { site, waLink } from "@/lib/site";

const links = [
  ["/about", "About"], ["/portfolio", "Portfolio"],
  ["/services", "Services"], ["/process", "Process"], ["/faq", "FAQ"],
];

export default function Footer({ showProject = false }: { showProject?: boolean }) {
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
          <a href={waLink("Hi Shaanks Studio, I’d like to discuss a project for my jewellery brand.")} target="_blank" rel="noopener">{site.phone} <ArrowUpRightIcon aria-hidden /></a>
          {socials.map(([title, href]) => (
            <a key={href} href={href} className="capitalize" target="_blank" rel="noopener">{title} <ArrowUpRightIcon aria-hidden /></a>
          ))}
        </div>
        {showProject && <a className="footer-project display" href="/contact">Start a <em>project.<ArrowUpRightIcon aria-hidden /></em></a>}
      </div>
      <a className="footer-title" href="/"><Wordmark /></a>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} {site.brand} Studio</p>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
