import HeroCopy from "@/components/sections/hero/HeroCopy";
import PortraitWall from "@/components/sections/hero/PortraitWall";
import { Wordmark } from "@/components/ui/Wordmark";

export default function OgCard() {
  return (
    <div className="hero" data-playing="false" style={{ width: 1200, height: 630, minHeight: 0, padding: 0 }}>
      <div className="hero-backdrop">
        <PortraitWall index={0} direction={1} reduced />
      </div>
      <div className="hero-glass" style={{ width: 520 }}>
        <HeroCopy><Wordmark /></HeroCopy>
      </div>
    </div>
  );
}
