import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { ScheduleSection } from './components/ScheduleSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ContactPage } from './components/ContactPage';

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      currentPath === '/contact'
        ? 'Contact Us — NextGen Basketball Academy'
        : 'NextGen Basketball Academy — From the Bench. To the Court.';
  }, [currentPath]);

  const handleNavigate = useCallback((href: string) => {
    if (href === '/contact') {
      if (normalizePath(window.location.pathname) !== '/contact') {
        window.history.pushState({}, '', '/contact');
        setCurrentPath('/contact');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const isHashLink = href.startsWith('#');
    const targetPath = isHashLink ? `/${href}` : href || '/';
    const onContactPage = normalizePath(window.location.pathname) === '/contact';

    if (onContactPage || !isHashLink) {
      window.history.pushState({}, '', targetPath);
      setCurrentPath('/');
    } else if (isHashLink) {
      window.history.replaceState({}, '', targetPath);
    }

    if (!isHashLink || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollToTarget = () => {
      const targetEl = document.querySelector(href);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (onContactPage) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
    } else {
      scrollToTarget();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#15131C] selection:bg-[#E5B240] selection:text-[#15131C]">
        <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPath === '/contact' ? (
            <ContactPage onNavigate={handleNavigate} />
          ) : (
            <>
              <HeroSection />
              <MissionSection />
              <ScheduleSection />
              <FaqSection />
              <FinalCtaSection />
            </>
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
