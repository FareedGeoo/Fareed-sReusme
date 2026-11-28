import type { Project, SiteConfig } from '../types';

export function getHomeDescription(config: SiteConfig): string {
  return config.content.hero.supportingDescription[0] ?? config.title;
}

export function getProjectDescription(project: Project, config: SiteConfig): string {
  return project.summary.startsWith('TODO')
    ? `${project.title} — ${project.category} by ${config.name}.`
    : project.summary;
}

export function getCanonicalUrl(siteUrl: string, pathname: string): string {
  const normalizedPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return `${siteUrl.replace(/\/+$/, '')}${normalizedPath}`;
}

export function getStructuredData(config: SiteConfig) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: config.name,
      jobTitle: config.title,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cairo',
        addressCountry: 'Egypt',
      },
      url: config.siteUrl,
      sameAs: [config.githubUrl],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: config.name,
      url: config.siteUrl,
    },
  ];
}
