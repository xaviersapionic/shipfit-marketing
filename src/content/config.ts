import { defineCollection, z } from 'astro:content';

const seoFields = {
  title: z.string(),
  description: z.string().min(50).max(180),
  keywords: z.array(z.string()).optional(),
  canonical: z.string().url().optional(),
  ogImage: z.string().optional(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  noindex: z.boolean().default(false),
};

const faqItem = z.object({
  question: z.string(),
  answer: z.string(),
});

const comparison = defineCollection({
  type: 'content',
  schema: z.object({
    ...seoFields,
    kind: z.enum(['vs', 'alternatives']),
    competitor: z.string(),
    verdict: z.string().max(280),
    shipfitStrengths: z.array(z.string()),
    shipfitWeaknesses: z.array(z.string()),
    competitorStrengths: z.array(z.string()),
    competitorWeaknesses: z.array(z.string()),
    whenToUseCompetitor: z.string().optional(),
    pricingNote: z.string().optional(),
    faq: z.array(faqItem).default([]),
  }),
});

const framework = defineCollection({
  type: 'content',
  schema: z.object({
    ...seoFields,
    frameworkName: z.string(),
    origin: z.string().describe('Who created the framework and when'),
    whenToUse: z.string(),
    steps: z.array(
      z.object({
        name: z.string(),
        description: z.string(),
      })
    ),
    commonMistakes: z.array(z.string()).default([]),
    shipfitApplication: z.string().describe('How ShipFit operationalizes this framework'),
    faq: z.array(faqItem).default([]),
  }),
});

const vertical = defineCollection({
  type: 'content',
  schema: z.object({
    ...seoFields,
    audience: z.string(),
    hero: z.object({
      headline: z.string(),
      subhead: z.string(),
    }),
    painPoints: z.array(z.string()),
    useCases: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    faq: z.array(faqItem).default([]),
  }),
});

const glossary = defineCollection({
  type: 'content',
  schema: z.object({
    ...seoFields,
    term: z.string(),
    shortDefinition: z.string().max(280),
    relatedTerms: z.array(z.string()).default([]),
  }),
});

const guide = defineCollection({
  type: 'content',
  schema: z.object({
    ...seoFields,
    topic: z.string(),
    author: z.string().default('Xavier Vallee'),
    readingTimeMinutes: z.number().int().positive().optional(),
  }),
});

export const collections = {
  comparison,
  framework,
  vertical,
  glossary,
  guide,
};
