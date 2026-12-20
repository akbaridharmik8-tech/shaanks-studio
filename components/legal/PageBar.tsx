import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "../ui/Wordmark";

/** Simple top bar for secondary pages, with a clear way back to the site. */
export default function PageBar() {
  return (
    <header className="border-b border-line-light">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/"><Wordmark /></Link>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-taupe">
          <ArrowLeftIcon className="h-4 w-4" aria-hidden />
          Back to site
        </Link>
      </div>
    </header>
  );
}
