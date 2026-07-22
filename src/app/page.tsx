import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import CaseStudy from "@/components/CaseStudy";
import MigrationPicker from "@/components/MigrationPicker";
import Features from "@/components/Features";
import Solutions from "@/components/Solutions";
import StatsTestimonials from "@/components/StatsTestimonials";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <CaseStudy />
        <TrustBar />
        <MigrationPicker />
        <Features />
        <Solutions />
        <StatsTestimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
