import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IconSprite } from './components/IconSprite';
import { ProjectModal } from './components/ProjectModal';
import { StackSection } from './components/StackSection';
import { Toast } from './components/Toast';
import { ToolkitStrip } from './components/ToolkitStrip';
import { WorkSection } from './components/WorkSection';
import {
  useReducedMotion,
  useScrollProgressAndNav,
  useSpotlight,
} from './hooks/usePortfolioHooks';

const SECTION_IDS = ['work', 'about', 'experience', 'stack', 'contact'];

export default function App() {
  const reduceMotion = useReducedMotion();
  const { progress, activeSection } = useScrollProgressAndNav(SECTION_IDS);
  const onSpotlightMove = useSpotlight(reduceMotion);

  const [activeProjectId, setActiveProjectId] = useState(null);
  const lastFocusedRef = useRef(null);

  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  const restoreFocus = useCallback(() => {
    const target = lastFocusedRef.current;
    if (target && document.contains(target)) {
      requestAnimationFrame(() => target.focus());
    }
  }, []);

  const handleOpenProject = useCallback((projectId, triggerEl) => {
    lastFocusedRef.current = triggerEl || document.activeElement;
    setActiveProjectId(projectId);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null);
    restoreFocus();
  }, [restoreFocus]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <IconSprite />

      <Header progress={progress} activeSection={activeSection} />

      <main id="main">
        <Hero reduceMotion={reduceMotion} onSpotlightMove={onSpotlightMove} />
        <ToolkitStrip />
        <WorkSection
          reduceMotion={reduceMotion}
          onSpotlightMove={onSpotlightMove}
          onOpenProject={handleOpenProject}
        />
        <AboutSection reduceMotion={reduceMotion} onSpotlightMove={onSpotlightMove} />
        <ExperienceSection reduceMotion={reduceMotion} onSpotlightMove={onSpotlightMove} />
        <StackSection reduceMotion={reduceMotion} onSpotlightMove={onSpotlightMove} />
        <ContactSection reduceMotion={reduceMotion} showToast={showToast} />
      </main>

      <Footer />

      <ProjectModal
        projectId={activeProjectId}
        onClose={handleCloseProject}
      />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
