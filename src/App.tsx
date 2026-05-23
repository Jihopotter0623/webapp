import React, { useState, useEffect } from 'react';
import { Project } from './types';
import Navbar from './components/Navbar';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Portfolio from './components/Portfolio';
import ProjectDetailModal from './components/ProjectDetailModal';
import AiAssistant from './components/AiAssistant';
import { Terminal } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Intersection observer or scroll spy to track current section
  useEffect(() => {
    const sections = ['about', 'experience', 'skills', 'certifications', 'portfolio'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header trigger point

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-background text-on-background circuit-bg min-h-screen flex flex-col font-body selection:bg-primary-container selection:text-surface-container-lowest relative pb-12">
      
      {/* HUD Watermark background lines for tech aesthetic */}
      <div className="absolute top-1/4 left-10 w-px h-[600px] bg-gradient-to-b from-primary-container/10 via-transparent to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-[600px] bg-gradient-to-b from-primary-container/10 via-transparent to-transparent pointer-events-none hidden lg:block" />

      {/* Floating Header Navigation */}
      <Navbar activeSection={activeSection} />

      <main className="flex-grow pt-16">
        {/* Section 1: About */}
        <About />

        {/* Section 2: Experience */}
        <Experience />

        {/* Section 3: Skills */}
        <Skills selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />

        {/* Section 4: Certifications & Awards */}
        <Certifications />

        {/* Section 5: Portfolio */}
        <Portfolio
          onSelectProject={setSelectedProject}
          selectedSkill={selectedSkill}
        />
      </main>

      {/* Footer conforming to mock specifications */}
      <footer className="w-full mt-24 py-16 bg-surface-container-lowest border-t border-outline-variant/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-container/20 to-transparent" />
        
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile lg:px-gutter max-w-container-max mx-auto gap-8">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-primary-container rounded-full animate-pulse" />
            <span className="font-display text-xl font-bold text-primary">
              My robot Sirius
            </span>
          </div>

          <p className="font-sans text-sm text-[#00daf3]">
            © 2026 My Robot Portfolio. All rights reserved.
          </p>

          <div className="flex gap-6">
            {['Contact', 'LinkedIn', 'GitHub', 'Twitter'].map((site) => (
              <a
                key={site}
                href="#"
                className="font-display font-bold text-[11px] uppercase tracking-wider text-on-surface-variant hover:text-primary-container underline underline-offset-4 hover:translate-y-[-2px] transition-all duration-350"
              >
                {site}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Floating conversational robot assistant */}
      <AiAssistant />

      {/* Project detail viewer panel */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
