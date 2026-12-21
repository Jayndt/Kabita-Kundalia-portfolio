import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ProfessionalJourney } from "@/components/ProfessionalJourney";
import { Research } from "@/components/Research";
import { Publications } from "@/components/Publications";
import { Achievements } from "@/components/Achievements";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#242424]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <ProfessionalJourney />
        <Research />
        <Publications />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
