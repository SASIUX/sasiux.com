import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Section } from "@/components/Section";
import { Hero } from "@/components/Hero";
import { CredibilityBar } from "@/components/CredibilityBar";
import { SelectedWork } from "@/components/SelectedWork";
import { TenProducts } from "@/components/TenProducts";
import { WebsiteComparison } from "@/components/WebsiteComparison";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export function Home() {
  return (
    <div className="relative selection:bg-[#0A0A0A] selection:text-white">
      <ScrollProgress />
      <Navbar />

      <main>
        <Section id="home" theme="dark">
          <Hero />
        </Section>
        
        <Section theme="dark">
          <CredibilityBar />
        </Section>

        <Section theme="light">
          <SelectedWork />
        </Section>

        <Section theme="dark">
          <TenProducts />
        </Section>

        <Section theme="cream">
          <WebsiteComparison />
        </Section>

        <Section theme="dark">
          <SkillsMarquee />
        </Section>

        <Section theme="light">
          <About />
        </Section>

        <Section theme="dark">
          <Contact />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
