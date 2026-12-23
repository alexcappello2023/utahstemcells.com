// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://utahstemcells.com',
	integrations: [
		mdx(),
		// /progress/ è l'area cliente e /patient-survey/ il sondaggio anonimo:
		// entrambe fuori dalla sitemap (e noindex nella pagina).
		sitemap({ filter: (page) => !page.includes('/progress/') && !page.includes('/patient-survey/') && !page.includes('/newsletter/') }),
	],
	// Prefetch internal pages on hover → near-instant navigation.
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-sans',
			fallbacks: ['system-ui', 'sans-serif'],
			weights: [400, 500, 600],
			styles: ['normal'],
		},
		{
			provider: fontProviders.google(),
			name: 'Manrope',
			cssVariable: '--font-display',
			fallbacks: ['system-ui', 'sans-serif'],
			weights: [500, 600, 700],
			styles: ['normal'],
		},
	],
});
