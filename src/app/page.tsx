import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import ProductOverview from "@/components/ProductOverview";
import LiveDemo from "@/components/LiveDemo";
import AISection from "@/components/AISection";
import Security from "@/components/Security";
import PatientPortal from "@/components/PatientPortal";
import Analytics from "@/components/Analytics";
import Integrations from "@/components/Integrations";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <SocialProof />
        <ProductOverview />
        <LiveDemo />
        <AISection />
        <Security />
        <PatientPortal />
        <Analytics />
        <Integrations />
        <Pricing />
        <Testimonials />
        <About />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
