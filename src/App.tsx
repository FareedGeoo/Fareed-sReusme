import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { siteConfig } from './data/config';
import { projects } from './data/projects';
import Navigation from './components/Navigation';

const HomePage = lazy(() => import('./pages/Home'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetails'));
const NotFoundPage = lazy(() => import('./pages/NotFound'));

function AppRoutes() {
  const location = useLocation();
  const previousPathname = useRef(location.pathname);
  const [pageAnnouncement, setPageAnnouncement] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (previousPathname.current === location.pathname) {
      return;
    }

    previousPathname.current = location.pathname;
    const projectSlug = location.pathname.startsWith('/projects/')
      ? location.pathname.slice('/projects/'.length)
      : '';
    const project = projects.find((item) => item.slug === projectSlug);
    const pageTitle =
      location.pathname === '/'
        ? `${siteConfig.name} — ${siteConfig.title}`
        : project
          ? `${project.title} — ${siteConfig.name}`
          : `Page not found — ${siteConfig.name}`;

    document.title = pageTitle;
    setPageAnnouncement(pageTitle);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <p aria-atomic="true" aria-live="polite" className="visually-hidden" role="status">
        {pageAnnouncement}
      </p>
      <div className="site-shell">
        <Navigation />
        <main className="site-main" id="main-content" tabIndex={-1}>
          <Suspense
            fallback={
              <p className="page-status" role="status">
                Loading page…
              </p>
            }
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                animate={{ y: 0 }}
                className="route-transition"
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5 }
                }
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: 7 }
                }
                key={location.pathname}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              >
                <Routes location={location}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                  <Route path="/not-found" element={<NotFoundPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span>{siteConfig.location}</span>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </footer>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <AppRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
