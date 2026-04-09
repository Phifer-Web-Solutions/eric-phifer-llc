import { useHead } from '@unhead/vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const siteUrl = import.meta.env.VITE_SITE_URL || 'https://ericphifer.com';
const siteName = 'Eric Phifer LLC';
const defaultImage = `${siteUrl}/og-image.png`;

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Home',
    description: 'Web designer, developer, and IT technician based in Fruita, CO. A decade of building purposeful digital experiences for organizations that matter.',
  },
  '/about': {
    title: 'About',
    description: 'The story behind the work — how Eric Phifer went from local IT support to building full-stack web systems for nonprofits, churches, and agencies.',
  },
  '/contact': {
    title: 'Contact',
    description: 'Available for web design, development, and IT collaborations. Based in Fruita, CO — working with clients and agencies across the country.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: 'Privacy Policy - Eric Phifer LLC',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions',
    description: 'Terms & Conditions - Eric Phifer LLC',
  },
  '/accessibility': {
    title: 'Accessibility Statement',
    description: 'Accessibility Statement - Eric Phifer LLC',
  },
  '/work': {
    title: 'Work',
    description: 'A record of websites, tools, and systems built over the years — spanning nonprofit organizations, community groups, and developer projects.',
  },
  '/services': {
    title: 'Services',
    description: 'Web design, web development, and local IT support for the Grand Valley. Clear scope, real stack, no vague promises.',
  },
};

const schemaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Eric Phifer LLC",
  "url": "https://ericphifer.com",
  "email": "eric@ericphifer.tech"
};

export function useSeo() {
  const route = useRoute();

  const meta = computed(() => pageMeta[route.path] || {
    title: siteName,
    description: 'Purpose-driven solutions from ' + siteName + '.',
  });

  const fullTitle = computed(() => {
    const t = meta.value.title;
    return t.includes(siteName) ? t : `${t} | ${siteName}`;
  });

  const canonicalUrl = computed(() => `${siteUrl}${route.path === '/' ? '' : route.path}`);

  useHead({
    title: fullTitle,
    link: [
      { rel: 'canonical', href: canonicalUrl },
    ],
    meta: [
      { name: 'description', content: computed(() => meta.value.description) },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: computed(() => meta.value.description) },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:image', content: defaultImage },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: computed(() => meta.value.description) },
      { name: 'twitter:image', content: defaultImage },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schemaJsonLd),
      },
    ],
  });
}
