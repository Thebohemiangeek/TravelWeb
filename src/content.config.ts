import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const STYLES = ['city', 'coast', 'outdoors', 'culture', 'wildlife'] as const;
export const REGIONS = ['Europe', 'Asia', 'Americas', 'Africa', 'Oceania'] as const;

const trips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trips' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      destination: z.string(),
      country: z.string(),
      region: z.enum(REGIONS),
      style: z.enum(STYLES),
      nights: z.number().int().min(2).max(6),
      /** Working days of annual leave the trip uses (assuming a Mon–Fri week). */
      leaveDays: z.number().int().min(0).max(5),
      priceFrom: z.number().int().positive(),
      bestMonths: z.string(),
      summary: z.string().max(180),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      includes: z.array(z.string()).min(1),
      itinerary: z.array(z.object({ day: z.string(), title: z.string(), body: z.string() })).min(2),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(180),
      published: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      relatedTrips: z.array(reference('trips')).default([]),
    }),
});

export const collections = { trips, journal };
