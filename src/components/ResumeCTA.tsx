import React from 'react';
import { motion } from 'motion/react';
import { FileText, X, ExternalLink } from 'lucide-react';
import { customEase } from '../utils/animations';

export const ResumeCTA: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = React.useState(false);

  React.useEffect(() => {
    if (!isResumeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsResumeOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isResumeOpen]);

  return (
    <section
      id="resume"
      className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200/80 dark:border-zinc-800/80 select-none"
    >
      <div className="space-y-12">
        {/* Section Marker */}
        <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
          <span>05</span>
          <span>·</span>
          <span>Resume</span>
        </div>

        {/* Large Editorial Typography */}
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: customEase }}
            className="text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold tracking-tight leading-[1.05] text-zinc-950 dark:text-white"
          >
            DOWNLOAD MY RESUME<br />
            <span className="text-zinc-400 dark:text-zinc-600">projects, skills and work.</span>
          </motion.h2>
        </div>

        {/* Thin Animated Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: customEase }}
          className="w-full h-px bg-zinc-200 dark:bg-zinc-800 origin-left"
        />

        {/* Prominent Editorial Button & Supporting Meta */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-500" />
              <span>Ashish Suvarna — Resume</span>
            </div>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              View my projects, skills and work in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-mono font-semibold tracking-wider uppercase shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            DOWNLOAD MY RESUME
          </button>
        </div>
      </div>

      {isResumeOpen && (
      <div
        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        role="dialog"
        aria-modal="true"
        aria-label="Ashish Suvarna resume"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsResumeOpen(false);
        }}
      >
        <div className="relative w-full h-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3 bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-200 dark:border-zinc-800">
            <span className="text-xs font-mono font-semibold tracking-wider uppercase text-zinc-900 dark:text-white">
              Ashish Suvarna — Resume
            </span>
            <div className="flex items-center gap-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open PDF
              </a>
              <button
                type="button"
                onClick={() => setIsResumeOpen(false)}
                aria-label="Close resume"
                className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <iframe
            src="/resume.pdf#view=FitH"
            title="Ashish Suvarna Resume"
            className="w-full h-full pt-14"
          />
        </div>
      </div>
      )}
    </section>
  );
};
