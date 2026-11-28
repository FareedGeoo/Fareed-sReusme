import type { SiteConfig } from '../types';

export const CV_PATH = '/documents/Fareed_George_Front_End_CV.pdf';

export const DEFAULT_SITE_URL = 'TODO_REPLACE';
export const SITE_URL = import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL;
export const ALLOW_INDEXING = import.meta.env.VITE_ALLOW_INDEXING === 'true';

export const siteConfig: SiteConfig = {
  name: 'Fareed George',
  title: 'Senior Front-End Developer',
  email: 'fareedgeoo@gmail.com',
  location: 'Cairo, Egypt',
  githubUrl: 'https://github.com/FareedGeoo',
  linkedinUrl: '',
  cvPath: CV_PATH,
  siteUrl: SITE_URL,
  allowIndexing: ALLOW_INDEXING,
  availability: 'Open to Remote & On-site Opportunities',
  downloadCvLabel: 'Download CV',
  cvUnavailableMessage: 'CV unavailable.',
  cvRequestMessage: 'Request a copy by email.',
  content: {
    hero: {
      statement: 'I turn complex ideas into meaningful digital experiences.',
      supportingDescription: [
        "I'm a Senior Front-End Developer with 6+ years of experience building responsive web applications, enterprise interfaces, and user-focused digital experiences.",
        'I specialize in React, JavaScript, TypeScript, and modern UI development, combining engineering knowledge with a strong eye for design, usability, and accessibility.',
      ],
      primaryCta: 'Explore My Work',
      secondaryCta: 'Download My CV',
    },
    about: {
      label: 'About',
      title: 'Engineering meets creativity.',
      paragraphs: [
        "I've spent the past six years working across freelance projects, digital agencies, and enterprise environments, building interfaces for educational platforms, government applications, and business systems.",
        'My experience has taught me how to work with both modern frontend technologies and established applications, translating complex requirements into responsive, maintainable, and user-friendly interfaces.',
        'I enjoy the intersection of UI engineering and user experience — creating interfaces that are not only visually engaging but also accessible, practical, and reliable.',
        "I'm continuously developing my expertise in React and TypeScript while expanding my approach to modern frontend architecture.",
      ],
      years: '6+',
      tenure: 'years shaping useful, human-centered interfaces',
    },
    work: {
      label: 'Selected Work',
      title: 'Selected work.',
      viewProject: 'View project',
    },
    experience: {
      label: 'Experience',
      title: 'Experience.',
      note: 'A timeline of collaboration, learning, and building.',
    },
    skills: {
      label: 'Skills',
      title: 'Skills.',
      note: 'A toolkit built around making the web work better.',
    },
    contact: {
      label: 'Contact',
      title: "Have an idea? Let's build something meaningful.",
      description:
        "I'm open to new opportunities, interesting collaborations, and challenging frontend projects.",
    },
    caseStudy: {
      placeholderLabel: 'Placeholder: replace with real screenshot',
      backToProjects: 'Back to projects',
      previousProject: 'Previous project',
      nextProject: 'Next project',
      contributions: 'My contributions',
      technologies: 'Technologies',
    },
  },
  socialLinks: {
    github: 'https://github.com/FareedGeoo',
    linkedin: '',
  },
};
