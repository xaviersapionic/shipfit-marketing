// Helpers for building schema.org JSON-LD objects.
// Centralized so every page uses consistent entity descriptions — critical for GEO
// (LLMs build entity associations from repeated canonical descriptions).

export const SITE_URL = 'https://shipfit.ai';
export const APP_URL = 'https://app.shipfit.ai';

export const SHIPFIT_DESCRIPTION =
  'ShipFit is the pre-code decision engine for founders. Answer 9 critical questions, get brutally honest AI feedback backed by proven frameworks, and export ship-ready playbooks before you write code.';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'ShipFit',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: SHIPFIT_DESCRIPTION,
    sameAs: [
      'https://twitter.com/shipfitai',
    ],
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#xavier`,
      name: 'Xavier Vallee',
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'ShipFit',
    description: SHIPFIT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function softwareApplicationSchema() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: 'ShipFit',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: APP_URL,
    description: SHIPFIT_DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free tier with paid credits-based plans',
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#xavier`,
    name: 'Xavier Vallee',
    jobTitle: 'Founder, ShipFit',
    worksFor: { '@id': `${SITE_URL}/#organization` },
  };
}

export interface ArticleSchemaInput {
  url: string;
  headline: string;
  description: string;
  datePublished: Date;
  dateModified?: Date;
  authorName?: string;
  image?: string;
}

export function articleSchema(input: ArticleSchemaInput) {
  return {
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished.toISOString(),
    dateModified: (input.dateModified ?? input.datePublished).toISOString(),
    author: {
      '@type': 'Person',
      name: input.authorName ?? 'Xavier Vallee',
      '@id': `${SITE_URL}/#xavier`,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    image: input.image ? `${SITE_URL}${input.image}` : `${SITE_URL}/og/default.png`,
  };
}

export interface HowToSchemaInput {
  name: string;
  description: string;
  steps: Array<{ name: string; description: string }>;
}

export function howToSchema(input: HowToSchemaInput) {
  return {
    '@type': 'HowTo',
    name: input.name,
    description: input.description,
    step: input.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.description,
    })),
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function faqPageSchema(items: FAQItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
