import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Maximize2, Move } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { customEase } from '../utils/animations';

export const LiveDesk: React.FC = () => {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <section id="live-desk" className="relative w-full pt-28 pb-0 select-none overflow-hidden bg-[#0a0a0c] text-zinc-100">
      {/* 1. Transition Section Before Desk */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: customEase }}
          className="space-y-6"
        >
          {/* Section Marker */}
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
            <span>06</span>
            <span>·</span>
            <span>Live Workspace</span>
          </div>

          {/* Large Typography: LET'S BUILD SOMETHING. */}
          <h2 className="text-[clamp(3.2rem,9.5vw,8.5rem)] font-extrabold tracking-[-0.04em] leading-[0.9] text-zinc-100">
            LET'S BUILD<br />
            <span className="text-zinc-500">SOMETHING.</span>
          </h2>

          {/* Desk Transition Line */}
          <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1.5">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LIVE DESK</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-300">MY WORKSPACE</span>
              </div>
              <p className="text-base sm:text-lg text-zinc-400 font-sans italic">
                "Take a look around."
              </p>
            </div>

            {/* Quick Link to original tab */}
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5 text-zinc-400">
                <Move className="w-3.5 h-3.5 text-emerald-400" />
                <span>Draggable interactive board</span>
              </div>
              <span>·</span>
              <a
                href={PERSONAL_INFO.deskRef}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-zinc-300"
              >
                <span>Full tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Embedded Real Live Website: https://ashish.devs.surf/ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.99 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: customEase }}
        className="relative w-full h-[95vh] min-h-[750px] max-h-[1050px] border-t border-b border-zinc-800 bg-[#121c17] overflow-hidden"
      >
        {/* Loading placeholder skeleton */}
        {!iframeLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c1611] text-zinc-400 font-mono text-xs space-y-3 z-10 pointer-events-none">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Connecting to Ashish's Live Desk...</span>
            </div>
            <div className="text-[11px] text-zinc-500">ashish.devs.surf</div>
          </div>
        )}

        {/* Real Live Iframe Embed */}
        <iframe
          src="https://ashish.devs.surf/"
          title="Ashish Suvarna — Real Live Desk Workspace"
          onLoad={() => setIframeLoaded(true)}
          className="w-full h-full border-0 relative z-20"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock"
        />

        {/* Floating discrete full-screen button */}
        <div className="absolute top-4 right-4 z-30">
          <a
            href="https://ashish.devs.surf/"
            target="_blank"
            rel="noopener noreferrer"
            title="Open Live Desk in full window"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/80 hover:bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-700/60 shadow-lg text-[11px] font-mono backdrop-blur-md transition-colors"
          >
            <span>Launch window</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
