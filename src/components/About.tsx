import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles, Sliders, Palette, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { customEase } from '../utils/animations';

export const About: React.FC = () => {
  const pillars = [
    {
      title: "Full-Stack Engineering",
      description:
        "Building responsive, reliable applications with Next.js, React, TypeScript, and relational databases like PostgreSQL.",
      icon: Terminal,
    },
    {
      title: "AI Workflows & Automation",
      description:
        "Integrating AI models into real-world business logic—procurement comparison, market vector analysis, and family OS systems.",
      icon: Sparkles,
    },
    {
      title: "Product & UI/UX Design",
      description:
        "Designing deliberate layouts, typography scales, and intuitive user interfaces and digital products using Figma, FigJam, and Framer.",
      icon: Palette,
    },
    {
      title: "End-to-End Execution",
      description:
        "Translating product requirements from initial wireframe to production architecture with speed and usability.",
      icon: Sliders,
    },
  ];

  return (
    <section id="about" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200/80 dark:border-zinc-800/80 select-none">
      {/* 1. Large Typography Transition (Requested in Prompt Section 11) */}
      <div className="mb-20 space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
          <span>02</span>
          <span>·</span>
          <span>About</span>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: customEase }}
            className="text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold tracking-tight leading-[1.05] text-zinc-950 dark:text-white"
          >
            "Building useful<br />
            things for people<br />
            <span className="text-zinc-400 dark:text-zinc-600">and products."</span>
          </motion.h2>
        </div>

        {/* Floating subtle coordinates tag */}
        <div className="pt-2 flex items-center gap-4 text-xs font-mono text-zinc-400 dark:text-zinc-500">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-emerald-500" />
            <span>19.0330° N, 73.0297° E · Navi Mumbai</span>
          </span>
          <span>·</span>
          <span>Full-Stack & Product Builder</span>
        </div>
      </div>

      {/* Animated Horizontal Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: customEase }}
        className="w-full h-px bg-zinc-200 dark:bg-zinc-800 origin-left mb-16"
      />

      {/* 2. Overview Paragraph & Core Execution Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Obsessed with interfaces that work effortlessly.
          </h3>
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {PERSONAL_INFO.overview}
          </p>
          <div className="pt-4 text-xs font-mono text-zinc-500 space-y-1.5">
            <div>STATUS: Available for engineering & product work</div>
            <div>DISCIPLINE: Full-Stack · AI Systems · UI/UX</div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: customEase }}
                className="p-5 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/20 space-y-2 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200">
                  <Icon className="w-4 h-4 text-emerald-500" />
                </div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {pillar.title}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
