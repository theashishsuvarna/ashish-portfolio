import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolio';
import { ProjectVisualizer } from './ProjectVisualizer';
import { customEase } from '../utils/animations';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onSelectProject: (p: Project) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      } else if (e.key === 'ArrowLeft') {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight') {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onBack, onSelectProject, prevProject, nextProject]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: customEase }}
      className="min-h-screen pt-12 pb-24 px-6 sm:px-8 max-w-5xl mx-auto relative select-none"
    >
      {/* Floating Top Pill (Matched to Reference Recording 00:14) */}
      <div className="sticky top-6 z-40 flex justify-center mb-14">
        <div className="flex items-center gap-6 px-4 py-2 rounded-full bg-zinc-950 text-white border border-zinc-800 shadow-2xl text-xs font-mono backdrop-blur-md">
          <span className="font-semibold text-zinc-100">{project.name}</span>
          <button
            onClick={onBack}
            data-cursor="pointer"
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer pl-3 border-l border-zinc-800"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Title & Hero (Reference 00:14 - 00:15) */}
      <div className="space-y-6 mb-12">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: customEase }}
          className="text-4xl sm:text-7xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.05]"
        >
          {project.name}
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: customEase }}
          className="text-base sm:text-xl text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed max-w-3xl"
        >
          {project.overview || project.description}
        </motion.p>

        {/* Metadata Row (Reference 00:15) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: customEase }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 text-xs font-mono"
        >
          <div className="space-y-1">
            <span className="text-zinc-400 uppercase text-[10px]">Year</span>
            <div className="font-medium text-zinc-800 dark:text-zinc-200">{project.year}</div>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-400 uppercase text-[10px]">Stack</span>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Interface Simulation (Reference 00:15) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: customEase }}
        className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl mb-16"
      >
        <div className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>{project.name.toUpperCase()} // INTERACTIVE SPEC</span>
          <span className="text-emerald-500">● LIVE DEMO PREVIEW</span>
        </div>
        <ProjectVisualizer type={project.previewType} />
      </motion.div>

      {/* Case Study Problem & Solution Breakdown */}
      <div className="space-y-12 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Problem */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              The Problem
            </h3>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Solution */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              The Solution
            </h3>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Capabilities */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Key Architecture & Features
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.keyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed"
              >
                <span className="text-emerald-500 font-mono mr-1.5 font-bold">✓</span>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons (Matched to Reference 00:15: "Visit site" + "Back to work") */}
      <div className="pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-mono font-medium hover:opacity-90 transition-opacity"
          >
            <span>Visit site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onBack}
            data-cursor="pointer"
            className="px-4 py-2.5 text-xs font-mono text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            Back to work
          </button>
        </div>

        {/* Pagination Prev / Next */}
        <div className="flex items-center gap-6 text-xs font-mono text-zinc-500">
          <button
            onClick={() => onSelectProject(prevProject)}
            data-cursor="pointer"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <span>{project.number} / 06</span>
          <button
            onClick={() => onSelectProject(nextProject)}
            data-cursor="pointer"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
