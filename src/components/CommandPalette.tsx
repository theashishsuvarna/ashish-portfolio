import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Copy, 
  ExternalLink, 
  Check, 
  Sun, 
  Moon, 
  ArrowUpRight, 
  FolderGit2, 
  User, 
  Terminal, 
  BookOpen, 
  FileText
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  toggleTheme,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAction(label);
    setTimeout(() => {
      setCopiedAction(null);
    }, 2000);
  };

  const actions = [
    {
      id: 'copy-email',
      icon: Copy,
      title: 'Copy email',
      subtitle: PERSONAL_INFO.email,
      badge: 'Action',
      onSelect: () => copyToClipboard(PERSONAL_INFO.email, 'email'),
    },
    {
      id: 'github',
      icon: FolderGit2,
      title: 'GitHub Profile',
      subtitle: 'github.com/theashishsuvarna',
      badge: 'Open',
      onSelect: () => {
        window.open(PERSONAL_INFO.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'linkedin',
      icon: ExternalLink,
      title: 'LinkedIn Profile',
      subtitle: 'linkedin.com/in/a5shish',
      badge: 'Open',
      onSelect: () => {
        window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'live-desk',
      icon: Terminal,
      title: 'Interactive Live Desk',
      subtitle: 'Draggable physical/digital workspace',
      badge: 'Section',
      onSelect: () => {
        document.getElementById('live-desk')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'toggle-theme',
      icon: theme === 'dark' ? Sun : Moon,
      title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`,
      subtitle: 'Toggle theme preference',
      badge: 'Appearance',
      onSelect: () => {
        toggleTheme();
      },
    },
    {
      id: 'jump-work',
      icon: Terminal,
      title: 'Jump to Selected Work',
      subtitle: '6 engineered systems & products',
      badge: 'Section',
      onSelect: () => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'jump-about',
      icon: User,
      title: 'Jump to About Overview',
      subtitle: 'Background & core philosophy',
      badge: 'Section',
      onSelect: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'jump-stack',
      icon: Terminal,
      title: 'Jump to Technical Stack',
      subtitle: 'Languages, frameworks & domain',
      badge: 'Section',
      onSelect: () => {
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'jump-resume',
      icon: FileText,
      title: 'Jump to Resume section',
      subtitle: 'View Resume section and download link',
      badge: 'Section',
      onSelect: () => {
        document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
  ];

  const filtered = actions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].onSelect();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-zinc-900 border border-zinc-700/80 rounded-xl shadow-2xl overflow-hidden font-sans text-zinc-100 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type to filter or jump to section..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* Command list */}
        <div className="max-h-72 overflow-y-auto p-2 divide-y divide-transparent">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-zinc-500">
              No matching actions found
            </div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              const isCopied = copiedAction === item.id.replace('copy-', '');

              return (
                <div
                  key={item.id}
                  onClick={() => item.onSelect()}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-xs transition-colors ${
                    isSelected
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-300 hover:bg-zinc-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-zinc-400" />
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCopied && (
                      <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Copied!
                      </span>
                    )}
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/50">
                      {item.badge}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-zinc-950/80 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Navigation</span>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
        </div>
      </div>
    </div>
  );
};
