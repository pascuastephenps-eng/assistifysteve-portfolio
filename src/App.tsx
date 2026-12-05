import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ToolchainSection } from './components/ToolchainSection';
import { QuizSection } from './components/QuizSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  getNextThemeMode,
  isValidThemeMode,
  resolveIsDark,
  type ThemeMode,
} from './utils/portfolioLogic';

const STORAGE_KEY = 'assistifysteve-theme';

function getInitialThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isValidThemeMode(saved)) return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'system';
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (mode: ThemeMode) => {
      const isDark = resolveIsDark(mode, mediaQuery.matches);
      root.classList.toggle('dark', isDark);
    };

    applyTheme(themeMode);
    try {
      localStorage.setItem(STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }

    const handleSystemChange = () => {
      if (themeMode === 'system') {
        applyTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  const handleCycleTheme = () => {
    setThemeMode((prev) => getNextThemeMode(prev));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        <Header themeMode={themeMode} onCycleTheme={handleCycleTheme} />
        <main id="top">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <ProcessSection />
          <ToolchainSection />
          <QuizSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
