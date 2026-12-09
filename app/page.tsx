import { HomeHero } from "@/components/hero/HomeHero";
import { Philosophy } from "@/components/sections/Philosophy";
import { ApproachPreview } from "@/components/sections/ApproachPreview";
import { SignatureCta } from "@/components/sections/SignatureCta";
import { Marquee } from "@/components/sections/Marquee";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <Marquee />
      <Philosophy />
      <ApproachPreview />
      <SignatureCta />
    </main>
  );
}
