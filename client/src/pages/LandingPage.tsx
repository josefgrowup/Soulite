import StickyHeader from "@/components/landing/StickyHeader";
import HeroSection from "@/components/landing/HeroSection";
import SocialProofSection from "@/components/landing/SocialProofSection";
import ProblemsSection from "@/components/landing/ProblemsSection";
import TrustSection from "@/components/landing/TrustSection";
import ComparisonSection from "@/components/landing/ComparisonSection";
import SystemSection from "@/components/landing/SystemSection";
import ServicesSection from "@/components/landing/ServicesSection";
import HebelsSection from "@/components/landing/HebelsSection";
import ResultsSection from "@/components/landing/ResultsSection";
import OffersSection from "@/components/landing/OffersSection";
import FAQSection from "@/components/landing/FAQSection";
import ContactSection from "@/components/landing/ContactSection";
import FooterSection from "@/components/landing/FooterSection";
import CookieConsent from "@/components/CookieConsent";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <StickyHeader />
      <main>
        <HeroSection />
        <SocialProofSection />
        <ProblemsSection />
        <TrustSection />
        <ComparisonSection />
        <SystemSection />
        <ServicesSection />
        <HebelsSection />
        <ResultsSection />
        <OffersSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
      <CookieConsent />
    </div>
  );
}
