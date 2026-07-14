"use client";

import { useState } from "react";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsGrid from "@/components/ProjectsGrid";
import SkillsGrid from "@/components/SkillsGrid";
import CertificationsGrid from "@/components/CertificationsGrid";
import Profiles from "@/components/Profiles";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {/* 3D background WebGL canvas particles */}
      <BackgroundCanvas />

      {/* Mouse trailing follower dots */}
      <CustomCursor />

      {/* Main Sections */}
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <About />
      <ExperienceTimeline />
      <ProjectsGrid />
      <SkillsGrid />
      <CertificationsGrid />
      <Profiles />
      <ContactForm />
      <Footer />

      {/* Resume Viewer Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
