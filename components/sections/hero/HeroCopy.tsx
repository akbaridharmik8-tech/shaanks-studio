import type { ReactNode } from "react";
import { Glint } from "@/components/ui/Wordmark";

export default function HeroCopy({ children }: { children: ReactNode }) {
  return (
    <div className="hero-copy">
      <p className="label"><Glint /> Creative &amp; digital agency</p>
      <h1 className="display hero-directory">
        <span><a href="#service-01">Marketing,</a></span>{" "}
        <span><a href="#service-02">websites</a> &amp;</span>{" "}
        <span><a href="#service-03">photoshoots</a> for</span>{" "}
        <span><em>jewellery brands.</em></span>
      </h1>
      {children}
    </div>
  );
}
