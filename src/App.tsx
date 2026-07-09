import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import QuoteForm from "./components/QuoteForm";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [syncedSpecs, setSyncedSpecs] = useState<{
    projectType: string;
    dimensions: string;
    specLevel: string;
    addons: string;
    estimatedCost: string;
  } | null>(null);

  // Monitor element positions to trigger Navbar visual highlights on scroll
  useEffect(() => {
    const handleScrollTracking = () => {
      const sections = ["hero", "services", "portfolio", "quote-booking", "faqs"];
      const scrollPosition = window.scrollY + 200; // Offset for header trigger

      for (const sectId of sections) {
        const el = document.getElementById(sectId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectId === "quote-booking" ? "estimator" : sectId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollTracking);
    return () => window.removeEventListener("scroll", handleScrollTracking);
  }, []);

  const handleSmoothScroll = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  // Sync structural calculator outputs with consultation scheduler
  const handleQuoteWithEstimatorSpecs = (specs: {
    projectType: string;
    dimensions: string;
    specLevel: string;
    addons: string;
    estimatedCost: string;
  }) => {
    setSyncedSpecs(specs);
    // Smoothly scroll straight down to the scheduling module
    handleSmoothScroll("quote-booking");
  };

  const handleClearEstimatorSpecs = () => {
    setSyncedSpecs(null);
  };

  // Pre-select direct service item modal request
  const handleSelectServiceDirect = (serviceId: string) => {
    if (serviceId === "custom") {
      setSyncedSpecs(null);
    } else {
      let titleLabel = "Bespoke Request";
      if (serviceId === "extensions") titleLabel = "Home Extension Layout";
      if (serviceId === "loft-conversions") titleLabel = "Loft Dormer Conversion";
      if (serviceId === "refurbishments") titleLabel = "Renovation Refurbishment";
      if (serviceId === "brickwork") titleLabel = "Structural Brickwork Masonry";
      if (serviceId === "landscaping") titleLabel = "Luxury Garden Patio Paving";

      setSyncedSpecs({
        projectType: titleLabel,
        dimensions: "To be confirmed during consultation",
        specLevel: "CUSTOM PREMIUM TIER",
        addons: "To be discussed",
        estimatedCost: "Calculating customized quote..."
      });
    }

    handleSmoothScroll("quote-booking");
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-bento-bg font-sans select-none antialiased overflow-x-hidden">
      {/* Structural Glassmorphic Navbar */}
      <Navbar 
        onNavigate={handleSmoothScroll} 
        activeSection={activeSection} 
      />

      <main className="w-full flex-grow">
        {/* Hero Segment */}
        <Hero onNavigate={handleSmoothScroll} />

        {/* Services Capability Grid */}
        <Services onSelectService={handleSelectServiceDirect} />

        {/* Portfolio Showcase Filter */}
        <Portfolio />

        {/* Testimonials and verified trustbadges row */}
        <Testimonials />

        {/* FAQ Accordion list */}
        <FAQ onNavigateToQuote={() => handleSmoothScroll("quote-booking")} />

        {/* Free consultation & site scheduler module */}
        <QuoteForm 
          initialSpecs={syncedSpecs} 
          onClearSpecs={handleClearEstimatorSpecs} 
        />
      </main>

      {/* Structured footer */}
      <Footer onNavigate={handleSmoothScroll} />
    </div>
  );
}
