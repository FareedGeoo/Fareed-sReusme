import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/config';
import CVDownloadButton from './CVDownloadButton';
import ThemeSwitcher from './ThemeSwitcher';

const brandMark = siteConfig.name
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part.charAt(0))
  .join('');

const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);
        const section = visibleSections[0]?.target as HTMLElement | undefined;

        if (section) {
          setActiveSection(section.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    const observeSections = () => {
      document
        .querySelectorAll<HTMLElement>('[data-section]')
        .forEach((section) => observer.observe(section));
    };
    const mutationObserver = new MutationObserver(observeSections);

    observeSections();
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        setScrollProgress(Math.min(1, Math.max(0, progress)));
      });
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleMenuKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableItems = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex="0"]',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableItems.length === 0) {
        return;
      }

      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];
      const focusIsInsidePanel = panelRef.current?.contains(document.activeElement);

      if (!focusIsInsidePanel) {
        event.preventDefault();
        (event.shiftKey ? lastItem : firstItem).focus();
      } else if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    }

    document.addEventListener('keydown', handleMenuKeyDown);
    return () => {
      document.removeEventListener('keydown', handleMenuKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <header
        className={`site-header${menuOpen ? ' site-header--menu-open' : ''}`}
      >
        <div className="site-header__inner">
          <Link
            className="site-brand"
            onClick={() => setMenuOpen(false)}
            to="/#home"
          >
            <span className="site-brand__mark" aria-hidden="true">
              {brandMark}
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          <button
            aria-controls="site-navigation-panel"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="site-menu-toggle"
            onClick={() => {
              if (menuOpen) {
                closeMenu();
              } else {
                setMenuOpen(true);
              }
            }}
            ref={menuButtonRef}
            type="button"
          >
            <span />
            <span />
          </button>

          <div
            className="site-header__panel"
            id="site-navigation-panel"
            ref={panelRef}
          >
            <nav aria-label="Main navigation" className="site-navigation">
              <ul className="site-navigation__links">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <a
                      aria-current={
                        window.location.pathname === '/' && activeSection === item.id
                          ? 'location'
                          : undefined
                      }
                      className={
                        activeSection === item.id
                          ? 'site-navigation__link site-navigation__link--active'
                          : 'site-navigation__link'
                      }
                      href={
                        window.location.pathname === '/'
                          ? `#${item.id}`
                          : `/#${item.id}`
                      }
                      onClick={() => {
                        if (menuOpen) {
                          closeMenu();
                        }
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-header__actions">
              <ThemeSwitcher />
              <CVDownloadButton />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navigation;
