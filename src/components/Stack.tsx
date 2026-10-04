import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { fadeUp, customEase } from '../utils/animations';

export const Stack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(SKILL_CATEGORIES[0].id);

  const currentCategory = SKILL_CATEGORIES.find((c) => c.id === activeTab) || SKILL_CATEGORIES[0];

  return (
    <section id="stack" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200/80 dark:border-zinc-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-4 space-y-4"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
            <span>04</span>
            <span>·</span>
            <span>Tech & Skills</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Stack
          </h2>

          <p className="text-sm font-mono text-zinc-500 dark:text-zinc-400">
            Switch between groups using the segmented controls.
          </p>

          {/* Segmented controls (Allowed interactive buttons) */}
          <div className="pt-6 flex flex-col gap-2">
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`text-left px-4 py-3 rounded-lg text-xs font-mono transition-all border cursor-pointer ${
                  activeTab === category.id
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100 font-semibold shadow-xs'
                    : 'bg-zinc-100/70 dark:bg-zinc-900/40 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800/80 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="text-[10px] opacity-70">CATEGORY</div>
                <div className="text-sm font-medium mt-0.5">{category.title}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Right Stack List with smooth blur & transition */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-6 flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 pb-3">
            <span>{currentCategory.tagline}</span>
            <span>{currentCategory.skills.length} TECHNOLOGIES</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, filter: 'blur(8px)', y: 15 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(8px)', y: -15 }}
              transition={{ duration: 0.35, ease: customEase }}
              className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80"
            >
              {currentCategory.skills.map((skill, index) => (
                <div
                  key={skill}
                  className="py-5 flex items-center justify-between group hover:pl-3 transition-all duration-200 cursor-default"
                >
                  <div className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                    {skill}
                  </div>
                  <div className="text-xs font-mono text-zinc-400 dark:text-zinc-600">
                    0{index + 1}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Verified with modern development workflows</span>
            <span>React · Next.js · TypeScript</span>
          </div>
        </div>
      </div>
    </section>
  );
};
