import { MuseumHeader } from "@/components/layout/MuseumHeader";
import { MuseumFooter } from "@/components/layout/MuseumFooter";
import { HeroExhibition } from "@/components/sections/HeroExhibition";
import { ScrollyTimeline } from "@/components/sections/ScrollyTimeline";
import { AcervoMuseum } from "@/components/sections/AcervoMuseum";
import { ParadigmaMarcoSection } from "@/components/sections/ParadigmaMarcoSection";
import { RedeIfEcosolSection } from "@/components/sections/RedeIfEcosolSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MuseumHeader />
      <main id="conteudo-principal" className="flex-1">
        <HeroExhibition />
        <ScrollyTimeline />
        <AcervoMuseum />
        <ParadigmaMarcoSection />
        <RedeIfEcosolSection />
      </main>
      <MuseumFooter />
    </div>
  );
}
