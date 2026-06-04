"use client";

import HeroSection from "./HeroSection";
import InfoBar from "./InfoBar";
import MenuSection from "./MenuSection";
import SiteFooter from "./SiteFooter";
import VisitSection from "./VisitSection";

export default function HomeClient() {
  return (
    <main className="min-h-screen bg-[#fff1f6] text-[#32111f]">
      <HeroSection />
      <InfoBar />
      <MenuSection />
      <VisitSection />
      <SiteFooter />
    </main>
  );
}
