import { useEffect, useRef } from 'react';
import { domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import CVDownloadButton from '../components/CVDownloadButton';
import ProjectMockup from '../components/ProjectMockup';
import SeoHead from '../components/SeoHead';
import { siteConfig } from '../data/config';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { getHomeDescription, getStructuredData } from '../data/seo';
import { skills } from '../data/skills';
import useGsapContext from '../hooks/useGsapContext';

function setupHomeMotion(scope: HTMLElement, conditions: {
  reduce: boolean;
  touch: boolean;
  small: boolean;
}) {
  const simplified = conditions.touch || conditions.small;

  if (!simplified) {
    gsapHeroToAbout(scope);
    gsapParallax(scope);
  }

  const titleDuration = simplified ? 0.35 : 0.65;
  const titles = Array.from(
    scope.querySelectorAll<HTMLElement>('.home-section:not(.hero-section) .section-title'),
  );

  titles.forEach((title) => {
    if (!simplified && title.id === 'about-title') {
      return;
    }

    const section = title.closest<HTMLElement>('.home-section');
    const line = title.querySelector<HTMLElement>('.section-title__line');

    if (!section) {
      return;
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
    });

    timeline.fromTo(
      title,
      { opacity: 0, y: simplified ? 8 : 18 },
      { opacity: 1, y: 0, duration: titleDuration, ease: 'power2.out' },
    );

    if (line) {
      timeline.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: simplified ? 0.25 : 0.45, ease: 'power2.out' },
        simplified ? 0.12 : 0.22,
      );
    }
  });

  const experienceNumbers = scope.querySelectorAll(
    '.experience-entry__number',
  );
  gsap.fromTo(
    experienceNumbers,
    { opacity: 0, y: simplified ? 8 : 20 },
    {
      opacity: 1,
      y: 0,
      duration: titleDuration,
      stagger: simplified ? 0.06 : 0.13,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 78%',
        once: true,
      },
    },
  );

  gsap.fromTo(
    scope.querySelectorAll('.project-preview'),
    { y: simplified ? 8 : 22 },
    {
      y: 0,
      duration: titleDuration,
      stagger: simplified ? 0.08 : 0.16,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.project-list',
        start: 'top 82%',
        once: true,
      },
    },
  );
}

function gsapHeroToAbout(scope: HTMLElement) {
  const hero = scope.querySelector('.hero-section');
  const about = scope.querySelector('#about');
  const aside = scope.querySelector('.hero-section__aside');
  const title = scope.querySelector('#about-title');
  const line = title?.querySelector('.section-title__line');

  if (!hero || !about || !aside || !title) {
    return;
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      endTrigger: about,
      end: 'top 35%',
      scrub: true,
    },
  });

  timeline.to(aside, { opacity: 0.25, yPercent: -8, ease: 'none' }, 0);
  timeline.fromTo(
    title,
    { opacity: 0, y: 18 },
    { opacity: 1, y: 0, ease: 'none' },
    0.35,
  );

  if (line) {
    timeline.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0.5);
  }
}

function gsapParallax(scope: HTMLElement) {
  const hero = scope.querySelector('.hero-section');
  const monogram = scope.querySelector('.hero-section__monogram');

  if (!hero || !monogram) {
    return;
  }

  gsap.to(monogram, {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
}

function HeroMouseFollow() {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    const hero = element?.closest<HTMLElement>('.hero-section');
    const pointerQuery = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine)',
    );
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!element || !hero) {
      return;
    }

    const target = element;
    const targetHero = hero;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function movePointer(event: PointerEvent) {
      const bounds = targetHero.getBoundingClientRect();
      pointerX = event.clientX - bounds.left - bounds.width / 2;
      pointerY = event.clientY - bounds.top - bounds.height / 2;

      if (frame) {
        return;
      }

      frame = requestAnimationFrame(() => {
        target.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        frame = 0;
      });
    }

    function syncMotionPreference() {
      if (pointerQuery.matches && !reduceQuery.matches) {
        targetHero.addEventListener('pointermove', movePointer, { passive: true });
        return;
      }

      targetHero.removeEventListener('pointermove', movePointer);
      cancelAnimationFrame(frame);
      frame = 0;
      target.style.transform = '';
    }

    syncMotionPreference();
    pointerQuery.addEventListener('change', syncMotionPreference);
    reduceQuery.addEventListener('change', syncMotionPreference);

    return () => {
      cancelAnimationFrame(frame);
      targetHero.removeEventListener('pointermove', movePointer);
      pointerQuery.removeEventListener('change', syncMotionPreference);
      reduceQuery.removeEventListener('change', syncMotionPreference);
    };
  }, []);

  return <span aria-hidden="true" className="hero-mouse-follow" ref={elementRef} />;
}

function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const content = siteConfig.content;
  const nameParts = siteConfig.name.split(/\s+/);
  const firstName = nameParts[0] ?? siteConfig.name;
  const familyName = nameParts.slice(1).join(' ');
  const initials = nameParts
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('');

  useGsapContext(pageRef, setupHomeMotion);

  return (
    <LazyMotion features={domAnimation}>
    <div className="home-page" ref={pageRef}>
      <SeoHead
        description={getHomeDescription(siteConfig)}
        pathname="/"
        title={`${siteConfig.name} — ${siteConfig.title}`}
      />
      <HelmetStructuredData />
      <section
        aria-labelledby="home-title"
        className="home-section hero-section"
        data-section
        id="home"
      >
        <HeroMouseFollow />
        <div className="page-width hero-section__layout">
          <div className="hero-section__copy">
            <p className="section-kicker">{siteConfig.title}</p>
            <h1 className="hero-section__title" id="home-title">
              <m.span
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {firstName}
              </m.span>
              <m.span
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                transition={{
                  duration: 0.75,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {familyName}
                <span className="hero-section__period">.</span>
              </m.span>
            </h1>
            <m.p
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              className="hero-section__statement"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {content.hero.statement}
            </m.p>
            <div className="hero-section__summary">
              {content.hero.supportingDescription.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="hero-section__actions">
              <m.a
                className="button button--accent"
                href="#work"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.16 }}
              >
                {content.hero.primaryCta} <span aria-hidden="true">↗</span>
              </m.a>
              <CVDownloadButton
                className="button"
                label={content.hero.secondaryCta}
              />
            </div>
          </div>

          <aside aria-label="Profile details" className="hero-section__aside">
            <p className="hero-section__index">01<span> / 06</span></p>
            <div className="hero-section__monogram" aria-hidden="true">
              {initials.split('').map((initial, index) => (
                <span key={`${initial}-${index}`}>{initial}</span>
              ))}
              <i />
            </div>
            <p className="hero-section__location">{siteConfig.location}</p>
            <p className="hero-section__availability">{siteConfig.availability}</p>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="home-section about-section"
        data-section
        id="about"
      >
        <div className="page-width">
          <p className="section-kicker">{content.about.label}</p>
          <div className="about-section__layout">
            <h2 className="section-title about-section__title" id="about-title">
              {content.about.title}
              <span aria-hidden="true" className="section-title__line" />
            </h2>
            <div className="about-section__story">
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="about-section__tenure">
                <span>{content.about.years}</span>
                <p>{content.about.tenure}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="work-title"
        className="home-section work-section"
        data-section
        id="work"
      >
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{content.work.label}</p>
              <h2 className="section-title" id="work-title">
                {content.work.title}
                <span aria-hidden="true" className="section-title__line" />
              </h2>
            </div>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className={`project-preview project-preview--${index + 1}`}
                key={project.slug}
              >
                <Link
                  className="project-preview__visual"
                  to={`/projects/${project.slug}`}
                >
                  <span className="visually-hidden">
                    {content.work.viewProject}: {project.title}.
                  </span>
                  <m.div
                    className="project-preview__hover"
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.012 }}
                  >
                    <ProjectMockup variant={index + 1} />
                  </m.div>
                </Link>
                <div className="project-preview__content">
                  <p className="project-preview__category">{project.category}</p>
                  <h3>
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  {project.summary !== 'TODO_REPLACE' && (
                    <p className="project-preview__summary">{project.summary}</p>
                  )}
                  <Link
                    className="project-preview__more"
                    to={`/projects/${project.slug}`}
                  >
                    {content.work.viewProject} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="experience-title"
        className="home-section experience-section"
        data-section
        id="experience"
      >
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{content.experience.label}</p>
              <h2 className="section-title" id="experience-title">
                {content.experience.title}
                <span aria-hidden="true" className="section-title__line" />
              </h2>
            </div>
            <p className="section-heading__note">{content.experience.note}</p>
          </div>

          <ol className="experience-list">
            {experience.map((entry, index) => (
              <li className="experience-entry" key={`${entry.company}-${entry.period}`}>
                <span aria-hidden="true" className="experience-entry__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="experience-entry__content">
                  <div className="experience-entry__heading">
                    <div>
                      <p className="experience-entry__period">{entry.period}</p>
                      <h3>{entry.role}</h3>
                    </div>
                    <p className="experience-entry__company">{entry.company}</p>
                  </div>
                  <p className="experience-entry__description">{entry.description}</p>
                  <ul aria-label={`${entry.company} technologies`} className="tag-list">
                    {entry.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="skills-title"
        className="home-section skills-section"
        data-section
        id="skills"
      >
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{content.skills.label}</p>
              <h2 className="section-title" id="skills-title">
                {content.skills.title}
                <span aria-hidden="true" className="section-title__line" />
              </h2>
            </div>
            <p className="section-heading__note">{content.skills.note}</p>
          </div>

          <div className="skills-wall">
            {skills.map((group, index) => (
              <section className="skills-wall__group" key={group.name}>
                <span aria-hidden="true" className="skills-wall__index">
                  0{index + 1}
                </span>
                <h3>{group.name}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="home-section contact-section"
        data-section
        id="contact"
      >
        <div className="page-width contact-section__layout">
          <div>
            <p className="section-kicker">{content.contact.label}</p>
            <h2 className="section-title contact-section__title" id="contact-title">
              {content.contact.title}
              <span aria-hidden="true" className="section-title__line" />
            </h2>
          </div>
          <div className="contact-section__details">
            <p>{content.contact.description}</p>
            <div className="contact-section__actions">
              <a className="contact-section__email" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
                <span aria-hidden="true">↗</span>
              </a>
              <CVDownloadButton className="button button--accent" />
            </div>
            <div className="contact-section__meta">
              <span>{siteConfig.location}</span>
              <a href={siteConfig.githubUrl} rel="noreferrer" target="_blank">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              {siteConfig.linkedinUrl && (
                <a href={siteConfig.linkedinUrl} rel="noreferrer" target="_blank">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
    </LazyMotion>
  );
}

function HelmetStructuredData() {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(getStructuredData(siteConfig))}
      </script>
    </Helmet>
  );
}

export default Home;
