// src/pages/Home.jsx
import { Navbar } from "../components/Navbar/Navbar";
import { ThemeToggle } from "../components/ThemeToggle/ThemeToggle";
import { StarBackground } from "../components/StarBackground";
import { HeroSection } from "../components/HeroSection/HeroSection";
import { AboutSection } from "../components/AboutSection/AboutSection";
import { SkillsSection } from "../components/SkillsSection/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection/ProjectsSection";
import { ContactSection } from "../components/ContactSection/ContactSection";
import { Footer } from "../components/Footer/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};