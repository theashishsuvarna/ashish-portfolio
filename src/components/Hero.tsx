import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { customEase } from '../utils/animations';

const NOUNS = ["Interfaces", "Software", "Products", "Systems"];
const ADJECTIVES = ["effortless.", "intentional.", "obvious.", "scalable."];

export const Hero: React.FC = () => {
  const [nounIndex, setNounIndex] = useState(0);
  const [adjIndex, setAdjIndex] = useState(0);
  const [fps, setFps] = useState(60);

  // Subtle morphing cycle similar to reference recording (00:00 - 00:10)
  useEffect(() => {
    const interval = setInterval(() => {
      setAdjIndex((prev) => (prev + 1) % ADJECTIVES.length);
      if (Math.random() > 0.5) {
        setNounIndex((prev) => (prev + 1) % NOUNS.length);
      }
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  // Simulated live FPS counter from reference
  useEffect(() => {
    const fpsInterval = setInterval(() => {
      setFps(Math.floor(58 + Math.random() * 4));
    }, 2000);
    return () => clearInterval(fpsInterval);
  }, []);

  const cycleHeadline = () => {
    setNounIndex((prev) => (prev + 1) % NOUNS.length);
    setAdjIndex((prev) => (prev + 1) % ADJECTIVES.length);
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-36 pb-16 px-6 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Center Main Stage */}
      <div className="my-auto py-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Animated Headline (Columns 1-9) */}
          <div className="lg:col-span-9 space-y-4">
            {/* Interactive Morphing Headline */}
            <div
              onClick={cycleHeadline}
              className="cursor-pointer group relative inline-block"
            >
              {/* Line 1: Noun + "that" */}
              <div className="overflow-hidden flex items-baseline gap-3 flex-wrap">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={NOUNS[nounIndex]}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -70, opacity: 0 }}
                    transition={{ duration: 0.65, ease: customEase }}
                    className="text-[clamp(3.4rem,8.5vw,7.8rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-zinc-950 dark:text-white"
                  >
                    {NOUNS[nounIndex]}
                  </motion.h1>
                </AnimatePresence>

                <h1 className="text-[clamp(3.4rem,8.5vw,7.8rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-zinc-950 dark:text-white relative">
                  that
                  {/* Floating Collaborator Tag 1 (Guest) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="hidden sm:flex absolute -top-5 left-1/2 -translate-x-1/2 items-center gap-1 pointer-events-none"
                  >
                    <span className="w-0.5 h-6 bg-blue-500 animate-pulse" />
                    <span className="bg-blue-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded shadow-sm">
                      Guest
                    </span>
                  </motion.div>
                </h1>
              </div>

              {/* Line 2: "feel" + Adjective */}
              <div className="overflow-hidden flex items-baseline gap-3 flex-wrap relative mt-1 sm:mt-2">
                <h1 className="text-[clamp(3.4rem,8.5vw,7.8rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-zinc-950 dark:text-white">
                  feel
                </h1>

                <AnimatePresence mode="wait">
                  <motion.h1
                    key={ADJECTIVES[adjIndex]}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -70, opacity: 0 }}
                    transition={{ duration: 0.65, delay: 0.05, ease: customEase }}
                    className="text-[clamp(3.4rem,8.5vw,7.8rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-zinc-400 dark:text-zinc-500 italic relative font-serif"
                  >
                    {ADJECTIVES[adjIndex]}
                    {/* Floating Collaborator Tag 2 (Ashish) */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1, duration: 0.4 }}
                      className="hidden sm:flex absolute -bottom-5 right-4 items-center gap-1 pointer-events-none not-italic font-sans"
                    >
                      <span className="w-0.5 h-6 bg-emerald-500 animate-pulse" />
                      <span className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[9px] font-mono px-1.5 py-0.5 rounded shadow-sm">
                        Ashish
                      </span>
                    </motion.div>
                  </motion.h1>
                </AnimatePresence>
              </div>
            </div>

            {/* Subtitle / Positioning text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: customEase }}
              className="pt-6 max-w-2xl"
            >
              <p className="text-base sm:text-xl text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
                Software engineer and product builder in Navi Mumbai. Combining full-stack engineering, AI workflows, and product design.
              </p>
            </motion.div>
          </div>

          {/* Right Floating Collaborative Status Box (Columns 10-12, from Reference 00:00 - 00:10) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: customEase }}
            className="lg:col-span-3 hidden lg:flex flex-col space-y-3 font-mono text-xs text-zinc-500 dark:text-zinc-400 pl-6 border-l border-zinc-200/80 dark:border-zinc-800/80"
          >
            <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>2 editing</span>
            </div>

            <div className="space-y-1 text-[11px] text-zinc-500">
              <div className="truncate">
                • guest <span className="text-blue-500">"{NOUNS[nounIndex]}"</span>
              </div>
              <div className="truncate">
                • ashish <span className="text-emerald-500">"{ADJECTIVES[adjIndex]}"</span>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-zinc-400 dark:text-zinc-600 border-t border-zinc-200 dark:border-zinc-800 flex justify-between">
              <span>{fps} fps</span>
              <span>IST (UTC+5:30)</span>
            </div>
          </motion.div>
        </div>

        {/* Action CTAs & Bottom Meta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: customEase }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-12 mt-12 border-t border-zinc-200/80 dark:border-zinc-800/80"
        >
          <div className="flex items-center gap-6">
            <a
              href="#work"
              data-cursor="pointer"
              className="group inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <span>View work</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#live-desk"
              data-cursor="pointer"
              className="group inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <span>Get in touch</span>
              <ArrowDownRight className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
            Available for engineering & product roles
          </div>
        </motion.div>
      </div>
    </section>
  );
};
