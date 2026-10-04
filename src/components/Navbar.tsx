import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Command, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { ThemeToggle } from './ThemeToggle';
import { customEase } from '../utils/animations';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  openCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  openCommandPalette,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState('');

  // Live Navi Mumbai local time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      setLocalTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll listener for compact bar & active section detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sectionIds = ['work', 'about', 'stack', 'resume', 'live-desk'];
      const scrollPos = window.scrollY + 250;

      for (const id of sectionIds.slice().reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(id);
            return;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Tech', href: '#stack', id: 'stack' },
    { label: 'Resume', href: '#resume', id: 'resume' },
    { label: 'Live Desk', href: '#live-desk', id: 'live-desk' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: customEase }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 shadow-xs'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Zone 1: Brand Wordmark & Availability */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: customEase }}
          className="flex items-center gap-3"
        >
          <a
            href="#"
            className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 hover:opacity-80 transition-opacity"
          >
            {PERSONAL_INFO.name}
          </a>
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for work</span>
          </div>
        </motion.div>

        {/* Zone 2: Navigation Links with Animated Reveal & Active Underline */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;

            return (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + idx * 0.05, ease: customEase }}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-zinc-950 dark:text-white font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Time, Search/Palette, Theme Toggle) */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: customEase }}
          className="flex items-center gap-2.5"
        >
          <div className="hidden lg:flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 px-2 py-1">
            <span>Navi Mumbai</span>
            <span className="text-zinc-400 dark:text-zinc-600">·</span>
            <span className="tabular-nums font-medium text-zinc-700 dark:text-zinc-300">
              {localTime || '14:30:00'} IST
            </span>
          </div>

          {/* Quick Palette Button */}
          <button
            onClick={openCommandPalette}
            type="button"
            aria-label="Open Command Palette (Cmd+K)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[11px]">⌘K</span>
          </button>

          {/* Robust Theme Toggle */}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Toggle mobile menu"
            className="md:hidden p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Menu Dropdown with Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: customEase }}
            className="md:hidden px-6 pt-4 pb-6 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 space-y-3 overflow-hidden"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium py-1.5 transition-colors ${
                    activeSection === link.id
                      ? 'text-emerald-500 font-bold'
                      : 'text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-500 flex justify-between items-center">
              <span>Navi Mumbai · {localTime} IST</span>
              <span className="text-emerald-500">● Available</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
