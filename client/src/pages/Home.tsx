import AcceptedDocuments from "@/components/AcceptedDocuments";
import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import InteractiveTest from "@/components/InteractiveTest";
import Metrics from "@/components/Metrics";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-white selection:bg-primary/30">
      <main>
        <Hero />
        <Metrics />
        <Features />
        <Integrations />
        <AcceptedDocuments />
        <HowItWorks />
        <InteractiveTest />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
