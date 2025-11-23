import React from "react";
import { NavbarDemo } from "../src/components/Navbar/NavbarDemo";
import HeroContent from "../src/components/Hero.jsx";
import { AboutSection } from "../src/components/Sections/AboutSection.jsx";
import { OurStorySection } from "../src/components/Sections/OurStorySection.jsx";
import { UnibotHighlightsSection } from "../src/components/Sections/UnibotHighlightsSection.jsx";
import { PastelFooter } from "../src/components/Sections/PastelFooter.jsx";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-[#FFF9F6] text-[#3A1F47] selection:bg-[#FFCBDD]/40 relative overflow-hidden">

      <NavbarDemo />
      <HeroContent />
      <UnibotHighlightsSection />
      <AboutSection />
      <OurStorySection />
      <PastelFooter />

    </div>
  );
}