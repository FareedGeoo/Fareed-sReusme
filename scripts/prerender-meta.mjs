import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';
import { loadEnv } from 'vite';

const root = process.cwd();
const outputDirectory = path.join(root, 'dist');
const environment = loadEnv('production', root, 'VITE_');
const htmlTemplate = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

async function loadTypeScriptModule(relativePath) {
  const filePath = path.join(root, relativePath);
  const source = (await readFile(filePath, 'utf8'))
    .replace(/import\.meta\.env\.VITE_SITE_URL/g, JSON.stringify(environment.VITE_SITE_URL ?? ''))
    .replace(
      /import\.meta\.env\.VITE_ALLOW_INDEXING/g,
      JSON.stringify(environment.VITE_ALLOW_INDEXING ?? ''),
    );
  const { outputText, diagnostics } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
    fileName: filePath,
    reportDiagnostics: true,
  });
  const errors = diagnostics.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);

  if (errors.length > 0) {
    throw new Error(
      `Could not load ${relativePath}: ${errors.map((error) => ts.flattenDiagnosticMessageText(error.messageText, '\n')).join('\n')}`,
    );
  }

  const module = { exports: {} };
  new Function('module', 'exports', outputText)(module, module.exports);
  return module.exports;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeXml(value) {
  return escapeHtml(value).replaceAll("'", '&apos;');
}

function renderMetadata({ title, description, pathname, siteUrl, allowIndexing, structuredData }) {
  const canonicalUrl = seo.getCanonicalUrl(siteUrl, pathname);
  const imageUrl = `${siteUrl.replace(/\/+$/, '')}/og-image.png`;
  const robots = allowIndexing ? 'index, follow' : 'noindex, nofollow';

  const tags = [
    `<title data-rh="true">${escapeHtml(title)}</title>`,
    `<meta data-rh="true" name="description" content="${escapeHtml(description)}" />`,
    `<meta data-rh="true" name="robots" content="${robots}" />`,
    `<link data-rh="true" rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    '<meta data-rh="true" property="og:type" content="website" />',
    `<meta data-rh="true" property="og:title" content="${escapeHtml(title)}" />`,
    `<meta data-rh="true" property="og:description" content="${escapeHtml(description)}" />`,
    `<meta data-rh="true" property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta data-rh="true" property="og:image" content="${escapeHtml(imageUrl)}" />`,
    '<meta data-rh="true" name="twitter:card" content="summary_large_image" />',
    `<meta data-rh="true" name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta data-rh="true" name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
  ];

  if (structuredData) {
    const jsonLd = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
    tags.push(`<script data-rh="true" type="application/ld+json">${jsonLd}</script>`);
  }

  return tags.join('\n    ');
}

function withMetadata(template, metadata) {
  const marker = /<!-- ROUTE_META_START -->[\s\S]*?<!-- ROUTE_META_END -->/;
  if (!marker.test(template)) {
    throw new Error('The HTML template is missing its route metadata markers.');
  }
  return template.replace(marker, metadata);
}

const [{ projects }, configModule] = await Promise.all([
  loadTypeScriptModule('src/data/projects.ts'),
  loadTypeScriptModule('src/data/config.ts'),
]);
const seo = await loadTypeScriptModule('src/data/seo.ts');
const siteConfig = configModule.siteConfig;

if (!Array.isArray(projects) || !siteConfig?.siteUrl || !seo?.getProjectDescription) {
  throw new Error('Unable to load project routes or site metadata from src/data.');
}

const routes = [
  {
    pathname: '/',
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: seo.getHomeDescription(siteConfig),
  },
  ...projects.map((project) => ({
    pathname: `/projects/${project.slug}/`,
    title: `${project.title} — ${siteConfig.name}`,
    description: seo.getProjectDescription(project, siteConfig),
  })),
];

const homeMetadata = renderMetadata({
  ...routes[0],
  siteUrl: siteConfig.siteUrl,
  allowIndexing: siteConfig.allowIndexing,
  structuredData: seo.getStructuredData(siteConfig),
});
await writeFile(path.join(outputDirectory, 'index.html'), withMetadata(htmlTemplate, homeMetadata));

for (const route of routes.slice(1)) {
  const routeDirectory = path.join(outputDirectory, 'projects', route.pathname.split('/')[2]);
  await mkdir(routeDirectory, { recursive: true });
  const metadata = renderMetadata({
    ...route,
    siteUrl: siteConfig.siteUrl,
    allowIndexing: siteConfig.allowIndexing,
  });
  await writeFile(path.join(routeDirectory, 'index.html'), withMetadata(htmlTemplate, metadata));
}

const notFoundRoute = {
  pathname: '/not-found/',
  title: `Page not found — ${siteConfig.name}`,
  description: 'Page not found.',
};
const notFoundDirectory = path.join(outputDirectory, 'not-found');
await mkdir(notFoundDirectory, { recursive: true });
await writeFile(
  path.join(notFoundDirectory, 'index.html'),
  withMetadata(
    htmlTemplate,
    renderMetadata({
      ...notFoundRoute,
      siteUrl: siteConfig.siteUrl,
      allowIndexing: false,
    }),
  ),
);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => {
    const url = seo.getCanonicalUrl(siteConfig.siteUrl, route.pathname);
    return `  <url><loc>${escapeXml(url)}</loc></url>`;
  }),
  '</urlset>',
  '',
].join('\n');
await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap);

const robots = siteConfig.allowIndexing
  ? `User-agent: *\nAllow: /\nSitemap: ${seo.getCanonicalUrl(siteConfig.siteUrl, '/')}sitemap.xml\n`
  : 'User-agent: *\nDisallow: /\n';
await writeFile(path.join(outputDirectory, 'robots.txt'), robots);

console.log(
  `Prerendered metadata for ${routes.length} sitemap routes plus not-found; indexing ${siteConfig.allowIndexing ? 'enabled' : 'disabled'}.`,
);
