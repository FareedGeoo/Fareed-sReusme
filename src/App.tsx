import {
  Component,
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type ErrorInfo,
  type PropsWithChildren,
} from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { siteConfig } from './data/config';
import { projects } from './data/projects';
import Navigation from './components/Navigation';

const HomePage = lazy(() => import('./pages/Home'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetails'));
const NotFoundPage = lazy(() => import('./pages/NotFound'));

class RouteErrorBoundary extends Component<PropsWithChildren, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Route rendering failed.', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="route-state route-state--error" role="alert">
          This page couldn't be loaded. Please try again.
        </section>
      );
    }

    return this.props.children;
  }
}

function AppRoutes() {
  const location = useLocation();
  const previousPathname = useRef(location.pathname);
  const [pageAnnouncement, setPageAnnouncement] = useState('');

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
            fallback={<div aria-label="Loading page" className="route-state" role="status" />}
          >
            <div className="route-transition" key={location.pathname}>
              <RouteErrorBoundary key={location.pathname}>
                <Routes location={location}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                  <Route path="/not-found" element={<NotFoundPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </RouteErrorBoundary>
            </div>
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
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
