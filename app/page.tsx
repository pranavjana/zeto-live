import HeroSection from "@/components/hero-section";
import Features from "@/components/features-10";
import FeaturesSection from "@/components/features-7";
import CallToAction from "@/components/call-to-action";

export default function Home() {
  return (
    <div className="relative">
      {/* Content scrolls over the CTA */}
      <div className="relative z-10 bg-background">
        <HeroSection />
        <Features />
        <FeaturesSection />
      </div>
      {/* CTA is fixed behind, revealed as content scrolls away */}
      <div className="sticky bottom-0 z-0">
        <CallToAction />
      </div>
    </div>
  );
}
