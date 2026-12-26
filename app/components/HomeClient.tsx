"use client";

import { useEffect } from "react";
import { ContactSection } from "./ContactSection";
import { DoorsSection } from "./DoorsSection";
import { HeroSection } from "./HeroSection";
import { HomeSectionId, usePortfolio } from "./PortfolioProvider";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import { StorySection } from "./StorySection";

export function HomeClient() {
  const { setActiveHomeSection } = usePortfolio();

  useEffect(() => {
    const updateActiveSection = () => {
      const mid = window.innerHeight * 0.45;
      const ordered: { id: string; key: HomeSectionId }[] = [
        { id: "contact", key: "contact" },
        { id: "skills", key: "skills" },
        { id: "about", key: "story" },
        { id: "projects", key: "projects" },
        { id: "works", key: "works" },
      ];

      for (const item of ordered) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= mid) {
          setActiveHomeSection(item.key);
          return;
        }
      }
      setActiveHomeSection("home");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [setActiveHomeSection]);

  return (
    <>
      <HeroSection />
      <DoorsSection />
      <ProjectsSection />
      <StorySection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
