import { Toaster } from "@/components/ui/sonner";
import { AboutSection } from "./components/AboutSection";
import { ConsultationSection } from "./components/ConsultationSection";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { OutsourcingSection } from "./components/OutsourcingSection";
import { StatsBar } from "./components/StatsBar";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { WhoWeServeSection } from "./components/WhoWeServeSection";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <ExpertiseSection />
        <AboutSection />
        <WhoWeServeSection />
        <OutsourcingSection />
        <TestimonialsSection />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}
