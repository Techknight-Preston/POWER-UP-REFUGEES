import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/landing/Hero";
import PipelineBento from "@/components/landing/PipelineBento";
import ProblemSection from "@/components/landing/ProblemSection";
import ImpactSection from "@/components/landing/ImpactSection";
import SdgSection from "@/components/landing/SdgSection";
import ClosingCta from "@/components/landing/ClosingCta";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "POWER UP REFUGEES — Your Skills Have No Borders" },
      {
        name: "description",
        content:
          "Unlocking displaced talent: submit qualifications, prove competencies through skills assessment and find the shortest route to recognised work.",
      },
    ],
  }),
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <PipelineBento />
        <ProblemSection />
        <ImpactSection />
        <SdgSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}