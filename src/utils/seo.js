import { BUSINESS } from '../data/business';

const SITE_URL = BUSINESS.siteUrl;
const DEFAULT_OG_IMAGE = `${SITE_URL}/favicon.png`;

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updateSEO(titleOrOptions, descriptionArg, pathArg) {
  const options =
    typeof titleOrOptions === 'object' && titleOrOptions !== null
      ? titleOrOptions
      : { title: titleOrOptions, description: descriptionArg, path: pathArg };

  const {
    title,
    description,
    path = '/',
    keywords,
    robots = 'index, follow',
    ogType = 'website',
    schema = null,
  } = options;

  if (title) {
    document.title = title;
  }

  const normalizedPath =
    path === '/' ? '/' : `/${String(path).replace(/^\/+|\/+$/g, '')}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  if (description) {
    setMetaTag('name', 'description', description);
  }
  if (keywords) {
    setMetaTag('name', 'keywords', keywords);
  }
  setMetaTag('name', 'robots', robots);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  setMetaTag('property', 'og:type', ogType);
  setMetaTag('property', 'og:url', canonicalUrl);
  if (title) setMetaTag('property', 'og:title', title);
  if (description) setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);

  setMetaTag('name', 'twitter:card', 'summary');
  if (title) setMetaTag('name', 'twitter:title', title);
  if (description) setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

  const existingSchema = document.getElementById('page-schema');
  if (existingSchema) existingSchema.remove();

  if (schema) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'page-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  return () => {
    const staleSchema = document.getElementById('page-schema');
    if (staleSchema) staleSchema.remove();
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildServiceSchema({ name, description, path }) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      description,
      url: `${SITE_URL}${path}`,
      provider: {
        '@type': 'Plumber',
        name: BUSINESS.name,
        telephone: BUSINESS.phone,
        url: SITE_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.postalCode,
          addressCountry: 'IN',
        },
      },
      areaServed: {
        '@type': 'City',
        name: BUSINESS.city,
      },
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name, path },
    ]),
  ];
}
