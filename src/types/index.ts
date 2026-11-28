export interface SiteConfig {
  name: string;
  title: string;
  email: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPath: string;
  siteUrl: string;
  allowIndexing: boolean;
  availability: string;
  downloadCvLabel: string;
  cvUnavailableMessage: string;
  cvRequestMessage: string;
  content: SiteContent;
  socialLinks: {
    github: string;
    linkedin: string;
  };
}

export interface SiteContent {
  hero: {
    statement: string;
    supportingDescription: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    years: string;
    tenure: string;
  };
  work: {
    label: string;
    title: string;
    viewProject: string;
  };
  experience: {
    label: string;
    title: string;
    note: string;
  };
  skills: {
    label: string;
    title: string;
    note: string;
  };
  contact: {
    label: string;
    title: string;
    description: string;
  };
  caseStudy: {
    placeholderLabel: string;
    backToProjects: string;
    previousProject: string;
    nextProject: string;
    contributions: string;
    technologies: string;
  };
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface ProjectSection {
  title: string;
  content: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  role: string;
  technologies: string[];
  summary: string;
  responsibilities: string[];
  sections: ProjectSection[];
  media: ProjectMedia[];
  hasPlaceholderVisuals: boolean;
}
