import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import type { ThemeMode } from '../utils/portfolioLogic';
import { expressiveSpring } from '../utils/motionPresets';
import { Wordmark } from './Wordmark';

interface HeaderProps {
  themeMode: ThemeMode;
  onCycleTheme: () => void;
}

const THEME_META: Record<ThemeMode, { label: string; title: string }> = {
  light: { label: 'Theme: Light (click to switch)', title: 'Theme: Light' },
  dark: { label: 'Theme: Dark (click to switch)', title: 'Theme: Dark' },
  system: { label: 'Theme: System (click to switch)', title: 'Theme: System' },
};

export function Header({ themeMode, onCycleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const meta = THEME_META[themeMode];

  const renderThemeIcon = () => {
    if (themeMode === 'light') return <Sun className="w-[18px] h-[18px]" aria-hidden="true" />;
    if (themeMode === 'dark') return <Moon className="w-[18px] h-[18px]" aria-hidden="true" />;
    return <Monitor className="w-[18px] h-[18px]" aria-hidden="true" />;
  };

  return (
    <motion.header
      initial={{ y: -18, opacity: 0, scale: 0.97 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={expressiveSpring}
      className="sticky top-3 sm:top-4 z-50 w-full px-4 flex flex-col items-center pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-4 w-full max-w-4xl px-4 py-2 rounded-full bg-[var(--surface)]/90 dark:bg-[#141414]/90 backdrop-blur-md border border-[var(--border)] shadow-lg shadow-[#17212F]/5 dark:shadow-black/40 transition-colors duration-200">
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={expressiveSpring}
          href="#top"
          aria-label="AssistifySteve Home"
          className="flex items-center px-2 py-1 rounded-full shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        >
          <Wordmark className="h-7 w-auto" />
        </motion.a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.href}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={expressiveSpring}
              href={item.href}
              className="whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium text-[var(--muted-text)] hover:text-[#17212F] dark:hover:text-[#F5F5F5] hover:bg-[#DFE5EC]/60 dark:hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={expressiveSpring}
            onClick={onCycleTheme}
            id="theme-toggle"
            type="button"
            aria-label={meta.label}
            title={meta.title}
            data-theme-mode={themeMode}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface-tonal)] border border-[var(--border)] text-[var(--text)] hover:bg-[#DFE5EC] dark:hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] overflow-hidden cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={themeMode}
                initial={{ opacity: 0, rotate: -35, scale: 0.65 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.65 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center justify-center"
              >
                {renderThemeIcon()}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={expressiveSpring}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface-tonal)] border border-[var(--border)] text-[var(--text)] hover:bg-[#DFE5EC] dark:hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={expressiveSpring}
            aria-label="Mobile Navigation"
            className="pointer-events-auto md:hidden mt-2 w-full max-w-sm p-2 rounded-[24px] bg-[var(--surface)]/95 dark:bg-[#141414]/95 backdrop-blur-md border border-[var(--border)] shadow-xl grid grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-center text-[var(--text)] hover:bg-[#DFE5EC]/70 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
