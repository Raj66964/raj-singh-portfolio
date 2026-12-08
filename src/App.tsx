import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Skills } from './components/Skills';
import { CertificationsMilestones } from './components/CertificationsMilestones';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { NotFound } from './components/NotFound';

const THEME_STORAGE_KEY = 'raj_portfolio_theme';

function isKnownRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isNotFound = !isKnownRoute(pathname);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-zinc-900 dark:bg-[#07080C] dark:text-[#F4F4F6] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onNavigateHome={navigateHome}
      />

      {isNotFound ? (
        <NotFound pathname={pathname} onNavigateHome={navigateHome} />
      ) : (
        <main>
          <Hero
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={() => setResumeOpen(true)}
          />
          <AboutBento />
          <Projects />
          <Timeline />
          <Skills />
          <CertificationsMilestones />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>
      )}

      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        showBackToTop={showBackToTop}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
