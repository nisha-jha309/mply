import React, { useState } from "react";
import Navbar from "./components/common/Navbar";
import Hero from "./components/landing page/Hero";
import LogoBar from "./components/landing page/LogoBar";
import ProblemIntro from "./components/landing page/ProblemIntro";
import ProductionFlow from "./components/landing page/ProductionFlow";
import Capabilities from "./components/landing page/Capabilities";
import HumanAiSection from "./components/landing page/HumanAiSection";
import StatsAndQuote from "./components/landing page/StatsAndQuote";
import CtaBanner from "./components/landing page/CtaBanner";
import FaqSection from "./components/landing page/FaqSection";
import Footer from "./components/common/Footer";
import PilotModal from "./components/common/PilotModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <Navbar onOpenModal={openModal} />

      <main>
        <Hero onOpenModal={openModal} />
        <LogoBar />
        <ProblemIntro />
        <ProductionFlow />
        <Capabilities />
        <HumanAiSection />
        <StatsAndQuote />
        <CtaBanner onOpenModal={openModal} />
        <FaqSection />
      </main>

      <Footer />

      {/* Popup form triggered by Navbar, Hero, and CTA Banner buttons */}
      <PilotModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}