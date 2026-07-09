import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Industries } from "./components/Industries";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { TechStack } from "./components/TechStack";
import { WhyChoose } from "./components/WhyChoose";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { AIChatbot } from "./components/AIChatbot";
import { WhatsAppIcon } from "./components/ui/WhatsAppIcon";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { TermsConditions } from "./components/TermsConditions";

function PageWrapper({ children, isHome = false }: { children: React.ReactNode; isHome?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={isHome ? "" : "pt-24 md:pt-28 pb-10"}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || "#/");

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#/");
      // Smooth scroll to top on page switch
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderContent = () => {
    switch (currentHash) {
      case "#/":
      case "#/home":
      case "":
        return (
          <PageWrapper key="home" isHome>
            <Hero />
            <WhyChoose />
            <TechStack />
            <Testimonials />
          </PageWrapper>
        );
      case "#/about":
        return (
          <PageWrapper key="about">
            <About />
          </PageWrapper>
        );
      case "#/industries":
        return (
          <PageWrapper key="industries">
            <Industries />
          </PageWrapper>
        );
      case "#/services":
        return (
          <PageWrapper key="services">
            <Services />
          </PageWrapper>
        );
      case "#/work":
        return (
          <PageWrapper key="work">
            <Portfolio />
          </PageWrapper>
        );
      case "#/process":
        return (
          <PageWrapper key="process">
            <Process />
          </PageWrapper>
        );
      case "#/faq":
        return (
          <PageWrapper key="faq">
            <FAQ />
          </PageWrapper>
        );
      case "#/contact":
        return (
          <PageWrapper key="contact">
            <Contact />
          </PageWrapper>
        );
      case "#/privacy":
        return (
          <PageWrapper key="privacy">
            <PrivacyPolicy />
          </PageWrapper>
        );
      case "#/terms":
        return (
          <PageWrapper key="terms">
            <TermsConditions />
          </PageWrapper>
        );
      default:
        return (
          <PageWrapper key="home-fallback" isHome>
            <Hero />
            <WhyChoose />
            <TechStack />
            <Testimonials />
          </PageWrapper>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-ink text-white flex flex-col justify-between">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,rgba(47,107,255,0.08),transparent_55%)]" />
      <ScrollProgress />
      <Navbar currentHash={currentHash} />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-[92px] right-6 z-[60]">
        <a
          href="https://wa.me/917058061264"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_32px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] blur-md opacity-40 group-hover:opacity-75 transition-opacity" />
          <span className="relative z-10">
            <WhatsAppIcon size={24} />
          </span>
        </a>
      </div>

      <AIChatbot />
    </div>
  );
}
