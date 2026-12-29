import { absolute } from "@/lib/search";
import PageBar from "./legal/PageBar";

export default function Guide({title,path,children}:{title:string;path:string;children:React.ReactNode}) {
  const crumbs = {
    "@context":"https://schema.org", "@type":"BreadcrumbList",
    itemListElement: [
      {"@type":"ListItem", position:1, name:"Home", item:absolute("/")},
      {"@type":"ListItem", position:2, name:title, item:absolute(path)},
    ],
  };
  return <div className="min-h-svh bg-ivory text-ink">
    <PageBar />
    <main id="main" className="container-x max-w-3xl py-16 md:py-24">
      <nav aria-label="Breadcrumb" className="text-sm text-taupe"><a href="/" className="underline">Home</a> / {title}</nav>
      <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4rem)]">{title}</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold">{children}</div>
      <a className="btn btn-primary mt-10" href="/#contact">Request a project quote</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumbs).replace(/</g,'\\u003c')}} />
    </main>
  </div>;
}
