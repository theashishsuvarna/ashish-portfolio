import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolio';
import { customEase } from '../utils/animations';

interface ProjectListProps {
  onSelectProject: (p: Project) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ onSelectProject }) => {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="work"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200/80 dark:border-zinc-800/80 select-none"
    >
      {/* Editorial Section Header */}
      <div className="flex items-baseline justify-between mb-16 border-b border-zinc-200/80 dark:border-zinc-800/80 pb-6">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
          Selected work
        </h2>
        <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
          6 projects
        </div>
      </div>

      {/* Editorial Rows */}
      <div className="relative divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
        {PROJECTS.map((project) => {
          const isHovered = hoveredProject?.id === project.id;

          return (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              data-cursor="project"
              className="group py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-all duration-300 relative"
            >
              {/* Left Column: Number & Name (shifts slightly on hover) */}
              <div className="flex items-baseline gap-4 sm:gap-8 transition-transform duration-300 group-hover:translate-x-3">
                <span className="text-xs sm:text-sm font-mono text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  {project.number}
                </span>

                <div className="flex items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                    {project.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-zinc-400 dark:text-zinc-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>

              {/* Right Column: Tags & Year */}
              <div className="flex items-center gap-6 text-xs font-mono text-zinc-400 dark:text-zinc-500 pl-8 md:pl-0 transition-transform duration-300 group-hover:-translate-x-2">
                <div className="hidden sm:flex items-center gap-2">
                  {project.tech.slice(0, 3).map((tag, idx) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-800/80 text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="tabular-nums font-medium text-zinc-600 dark:text-zinc-400">
                  {project.year}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FLOATING BLACK PROJECT PREVIEW BOX (Matched to Reference Recording 00:11 - 00:12) */}
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              // Smoothly follow mouse with bounds check
              x: Math.min(Math.max(mousePos.x - 170, 30), (containerRef.current?.clientWidth || 1000) - 360),
              top: mousePos.y - 140,
            }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 350, mass: 0.5 }}
            className="hidden lg:block absolute pointer-events-none z-30 w-84 bg-zinc-950 text-white rounded-xl p-4 shadow-2xl border border-zinc-800 font-sans"
          >
            {/* Header: Name + View pill */}
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <span className="font-bold text-sm text-white">
                {hoveredProject.name}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] font-mono font-medium text-zinc-200">
                View
              </span>
            </div>

            {/* Middle: Short punchy overview */}
            <p className="py-2.5 text-xs text-zinc-300 leading-relaxed">
              {hoveredProject.description}
            </p>

            {/* Bottom: Stack tags */}
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span className="truncate pr-2">
                {hoveredProject.tech.slice(0, 3).join(' · ')}
              </span>
              <span className="text-zinc-500 shrink-0">
                {hoveredProject.year}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
