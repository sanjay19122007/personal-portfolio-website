import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceAndCertsSection } from './components/ExperienceAndCertsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ScrollReveal } from './components/ScrollReveal';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main>
          <Hero onOpenResumePreview={() => setResumeOpen(true)} />
          <ScrollReveal>
            <AboutSection />
          </ScrollReveal>
          <ScrollReveal>
            <EducationSection />
          </ScrollReveal>
          <ScrollReveal>
            <SkillsSection />
          </ScrollReveal>
          <ScrollReveal>
            <ProjectsSection />
          </ScrollReveal>
          <ScrollReveal>
            <ExperienceAndCertsSection />
          </ScrollReveal>
          <ScrollReveal>
            <ContactSection />
          </ScrollReveal>
        </main>
        <Footer />
        <BackToTop />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
