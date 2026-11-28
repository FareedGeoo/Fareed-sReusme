import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/config';
import { getCanonicalUrl } from '../data/seo';

interface SeoHeadProps {
  title: string;
  description: string;
  pathname: string;
  noindex?: boolean;
}

function SeoHead({ title, description, pathname, noindex = false }: SeoHeadProps) {
  const canonicalUrl = getCanonicalUrl(siteConfig.siteUrl, pathname);
  const robots = noindex || !siteConfig.allowIndexing ? 'noindex, nofollow' : 'index, follow';
  const imageUrl = `${siteConfig.siteUrl.replace(/\/+$/, '')}/og-image.png`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}

export default SeoHead;
