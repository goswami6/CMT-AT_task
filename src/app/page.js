import AboutSection from "@/components/AboutSection";
import Hero from "../components/Hero";
import WaterCrisisPage from "@/components/WaterCrisisPage";
import EmpireBluePage from "@/components/EmpireBluePage";
import HealthBenefitsPage from "@/components/HealthBenefitsPage";
import CompetitiveAdvantagePage from "@/components/CompetitiveAdvantagePage";
import WaterInnovationSection from "@/components/WaterInnovationSection";
import MilestonePage from "@/components/MilestonePage";
import StatsSection from "@/components/StatsSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TakeNextStepPage from "@/components/TakeNextStepPage";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <WaterCrisisPage />
      <EmpireBluePage />
      <HealthBenefitsPage />
      <CompetitiveAdvantagePage />
      <WaterInnovationSection />
      <MilestonePage/>
      <StatsSection/>
      <TeamSection />
      <TestimonialsSection />
      <TakeNextStepPage />
      <Footer />
    </div>
  );
}
