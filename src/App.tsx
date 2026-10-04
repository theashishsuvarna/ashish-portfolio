import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectList } from './components/ProjectList';
import { ProjectDetail } from './components/ProjectDetail';
import { Stack } from './components/Stack';
import { ResumeCTA } from './components/ResumeCTA';
import { LiveDesk } from './components/LiveDesk';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { Command } from 'lucide-react';
import { Project } from './types';
import { PROJECTS } from './data/portfolio';
import { customEase } from './utils/animations';

export default function App() {
  // 1. Robust Theme Initialization & Persistence
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [transitioningProject, setTransitioningProject] = useState<Project | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Sync theme with document element and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage unavailable
    }
  }, [theme]);

  // Deep linking and browser navigation for project detail pages
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#projects/') || hash.startsWith('#project/')) {
        const projectId = hash.replace(/^#(projects|project)\//, '');
        const matched = PROJECTS.find((p) => p.id === projectId);
        if (matched) {
          setSelectedProject(matched);
          return;
        }
      }
      setSelectedProject(null);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Opening choreography (Matched to Reference Recording 00:13)
  const openProjectDetail = (project: Project) => {
    setTransitioningProject(project);
    setTimeout(() => {
      window.location.hash = `#projects/${project.id}`;
      setSelectedProject(project);
      setTransitioningProject(null);
    }, 380);
  };

  const closeProjectDetail = () => {
    window.location.hash = '#work';
    setSelectedProject(null);
    setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Keyboard shortcut for Command Palette (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-400 relative">
      {/* Interactive Custom Cursor (Desktop only, inertia/spring tracking) */}
      <CustomCursor />

      {/* Subtle Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Animated Sticky Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        openCommandPalette={() => setIsCommandOpen(true)}
      />

      {/* Project Opening Transition Screen (Matched to Reference 00:13) */}
      <AnimatePresence>
        {transitioningProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: customEase }}
            className="fixed inset-0 z-50 bg-zinc-950 text-white flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-white mb-6 animate-ping" />
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white font-sans">
              {transitioningProject.name}
            </h2>
            <div className="text-xs font-mono text-zinc-400 mt-2">
              Opening project...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content: Either Dedicated Project Detail Page or Full Portfolio Flow */}
      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail
            key={selectedProject.id}
            project={selectedProject}
            onBack={closeProjectDetail}
            onSelectProject={openProjectDetail}
          />
        ) : (
          <main key="portfolio-main">
            {/* 01 — HERO */}
            <Hero />

            {/* 02 — ABOUT */}
            <About />

            {/* 03 — SELECTED WORK (Minimal Editorial List with Figma-like hover preview) */}
            <ProjectList onSelectProject={openProjectDetail} />

            {/* 04 — TECH & SKILLS */}
            <Stack />

            {/* 06 — DOWNLOAD MY RESUME */}
            <ResumeCTA />

            {/* 07 — SIGNATURE LIVE DESK (Let's Build Something + Real Embedded https://ashish.devs.surf/) */}
            <LiveDesk />
          </main>
        )}
      </AnimatePresence>

      {/* 09 — TINY MINIMAL SIGNATURE FOOTER */}
      <Footer />

      {/* Floating Bottom Quick Command Launcher */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsCommandOpen(true)}
          type="button"
          aria-label="Open Command Menu"
          data-cursor="pointer"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/90 dark:bg-zinc-100/90 text-white dark:text-zinc-950 text-xs font-mono shadow-lg hover:scale-105 active:scale-95 transition-all backdrop-blur-md border border-zinc-700/50 dark:border-zinc-300/50 cursor-pointer"
        >
          <Command className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Commands</span>
          <kbd className="text-[10px] px-1 rounded bg-zinc-800 dark:bg-zinc-200 text-zinc-300 dark:text-zinc-700">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}
