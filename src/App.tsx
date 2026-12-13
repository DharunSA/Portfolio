import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { PetProvider } from './contexts/PetContext';
import { IOS_EASE } from './components/ui/MotionPrimitives';
import Navigation from './components/Navigation';
import MousePet from './components/MousePet';
import PetSwitcher from './components/PetSwitcher';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import GithubActivity from './components/GithubActivity';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import { Education, Achievements, Certifications } from './components/Sections';
import Contact from './components/Contact';
import ProjectsPage from './pages/ProjectsPage';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return () => window.clearTimeout(t);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <GithubActivity />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Certifications />
      <SectionDivider />
      <Contact />
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.28, ease: IOS_EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectCaseStudyPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PetProvider>
          <BrowserRouter>
            <ScrollManager />
            <MousePet />
            <PetSwitcher />
            <div className="min-h-screen bg-bg-primary text-text-primary">
              <Navigation />
              <main>
                <AnimatedRoutes />
              </main>
            </div>
          </BrowserRouter>
        </PetProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
