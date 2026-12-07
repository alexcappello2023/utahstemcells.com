import { glob } from 'astro/loaders';
import { defineCollection, reference, z } from 'astro:content';

// SEO fields shared by every content type
const seo = {
	title: z.string(), // nome breve: <title>, schede, voci di menu
	h1: z.string().optional(), // H1 esteso per la ricerca, quando il nome breve non basta
	metaTitle: z.string().optional(), // override for <title> if different from H1
	description: z.string(), // meta description
	slug: z.string().optional(),
	draft: z.boolean().default(false),
	updated: z.coerce.date().optional(),
};

// Trattamenti — /treatments/[slug]/
const treatments = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/treatments' }),
	schema: ({ image }) =>
		z.object({
		...seo,
		category: z.enum([
			'regenerative',
			'hair-restoration',
			'sexual-wellness',
			'hormones',
			'aesthetics',
			'body-contouring',
			'weight-loss',
			'iv-therapy',
			'ketamine',
			'peptides',
			'screening',
		]),
		summary: z.string(), // frase breve per card e hub
		// Landing-page fields (opzionali → propagabili a tutte le schede)
		usp: z.string().optional(), // promessa/differenziante sotto l'H1 (above the fold)
		image: image().optional(), // immagine hero rappresentativa (ottimizzata)
		imageAlt: z.string().optional(), // testo alternativo dell'immagine hero
		videoUrl: z.string().optional(), // embed video (es. YouTube) — slot futuro
		faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
		// interlink del cluster
		conditions: z.array(reference('conditions')).default([]),
		relatedTreatments: z.array(reference('treatments')).default([]),
		order: z.number().default(50),
	}),
});

// Patologie — /conditions/[slug]/
const conditions = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/conditions' }),
	schema: ({ image }) =>
		z.object({
			...seo,
			summary: z.string(),
			// Landing-page fields (come i treatments)
			usp: z.string().optional(),
			image: image().optional(),
			imageAlt: z.string().optional(),
			videoUrl: z.string().optional(),
			faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
			treatments: z.array(reference('treatments')).default([]),
			order: z.number().default(50),
		}),
});

// Città / aree servite — /locations/[slug]/
const locations = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }),
	schema: z.object({
		...seo,
		city: z.string(),
		region: z.string().default('Utah'),
		driveTime: z.string(), // es. "12 minutes from our Sandy clinic"
		direction: z.string().optional(), // es. "west of Sandy"
		isPrimary: z.boolean().default(false), // sede fisica
		featuredTreatments: z.array(reference('treatments')).default([]),
		order: z.number().default(50),
	}),
});

// Blog — /blog/[slug]/
const blog = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
	schema: z.object({
		...seo,
		pubDate: z.coerce.date(),
		author: z.string().default('Dr. William Cimikoski'),
		hero: z.string().optional(),
		// In revisione dal cliente: con draft:true appare in /progress/bozze/ (protetta
		// da password), NON sul sito pubblico. draft:true da solo = nascosto ovunque.
		review: z.boolean().default(false),
		relatedTreatments: z.array(reference('treatments')).default([]),
		relatedConditions: z.array(reference('conditions')).default([]),
	}),
});

// Avanzamento lavori (area cliente) — /progress/
// Un file per mese. Pagina noindex, fuori dalla sitemap, non linkata dal sito.
const progress = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/progress' }),
	schema: z.object({
		month: z.coerce.date(), // primo giorno del mese — serve solo per l'ordinamento
		label: z.string(), // es. "September 2026"
		status: z.enum(['in-progress', 'completed']).default('completed'),
		summary: z.string(), // 1-2 frasi: il senso del mese, in chiaro
		updated: z.coerce.date().optional(),
		// numeri chiave mostrati in cima al mese
		stats: z
			.array(z.object({ value: z.string(), label: z.string() }))
			.default([]),
		// le tre liste del report
		completed: z
			.array(z.object({ title: z.string(), detail: z.string().optional() }))
			.default([]),
		ongoing: z
			.array(z.object({ title: z.string(), detail: z.string().optional() }))
			.default([]),
		next: z
			.array(z.object({ title: z.string(), detail: z.string().optional() }))
			.default([]),
	}),
});

export const collections = { treatments, conditions, locations, blog, progress };
