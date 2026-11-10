"use client";

import React, { useState } from "react";
import { PortfolioData } from "@/types/portfolio";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import EducationSection from "@/components/education/EducationSection";
import CertificationsSection from "@/components/certifications/CertificationsSection";
import ServicesSection from "@/components/services/ServicesSection";
import ResumeSection from "@/components/resume/ResumeSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";
import CommandMenu from "@/components/layout/CommandMenu";
import CustomCursor from "@/components/ui/CustomCursor";
import ResumeModal from "@/components/resume/ResumeModal";

interface PortfolioHomeProps {
  initialData: PortfolioData;
}

export default function PortfolioHome({ initialData }: PortfolioHomeProps) {
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const { profile, skills, projects, experiences, education, certifications, services } =
    initialData;

  return (
    <div className="relative min-h-screen bg-[#080B14] text-[#F8FAFC]">
      {/* Custom Desktop Halo Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar
        onOpenCommandMenu={() => setIsCommandMenuOpen(true)}
        resumeUrl={profile.resume_url}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        <HeroSection
          profile={profile}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <EducationSection education={education} />
        <CertificationsSection certifications={certifications} />
        <ServicesSection services={services} />
        <ResumeSection
          resumeUrl={profile.resume_url}
          updatedAt={profile.resume_updated_at}
        />
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <Footer
        name={profile.name}
        githubUrl={profile.github_url}
        linkedinUrl={profile.linkedin_url}
        email={profile.email}
      />

      {/* Raycast / Linear Style Command Menu (⌘K) */}
      <CommandMenu
        isOpen={isCommandMenuOpen}
        onClose={() => setIsCommandMenuOpen(false)}
        projects={projects}
        resumeUrl={profile.resume_url}
        githubUrl={profile.github_url}
        linkedinUrl={profile.linkedin_url}
      />

      {/* Quick Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        resumeUrl={profile.resume_url}
        updatedAt={profile.resume_updated_at}
      />
    </div>
  );
}

