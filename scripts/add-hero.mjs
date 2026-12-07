// Aggiunge SOLO la copertina (hero) a un articolo esistente, senza toccare il resto
// del frontmatter (draft, review, pubDate restano come sono).
// Uso: node scripts/add-hero.mjs <slug> "<ricerca Pexels>" [indice-foto]
// Env: PEXELS_API_KEY
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const [slug, query, idxArg] = process.argv.slice(2);
const idx = Number(idxArg || 0);
if (!slug || !query) { console.error('Uso: add-hero.mjs <slug> "<query>" [indice]'); process.exit(1); }
if (!process.env.PEXELS_API_KEY) { console.error('PEXELS_API_KEY mancante'); process.exit(1); }

const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&per_page=15`, {
	headers: { Authorization: process.env.PEXELS_API_KEY, 'User-Agent': 'usc-bot' },
});
if (!res.ok) { console.error(`Pexels HTTP ${res.status}`); process.exit(1); }
const photos = (await res.json()).photos || [];
if (!photos[idx]) { console.error(`Nessuna foto all'indice ${idx} per "${query}" (trovate ${photos.length})`); process.exit(1); }
const p = photos[idx];
const r = await fetch(p.src.large2x || p.src.landscape || p.src.original, { headers: { 'User-Agent': 'usc-bot' } });
if (!r.ok) { console.error(`Download HTTP ${r.status}`); process.exit(1); }
await sharp(Buffer.from(await r.arrayBuffer())).resize(1640, 880, { fit: 'cover', position: 'attention' }).webp({ quality: 82 })
	.toFile(join(ROOT, 'public/blog-images', `${slug}-hero.webp`));

const file = join(ROOT, 'src/content/blog', `${slug}.md`);
let t = await readFile(file, 'utf8');
const line = `hero: "/blog-images/${slug}-hero.webp"`;
if (/^hero:.*$/m.test(t)) t = t.replace(/^hero:.*$/m, line);
else t = t.replace(/^(author:.*)$/m, `$1\n${line}`);
await writeFile(file, t, 'utf8');
console.log(`OK ${slug}: foto ${idx + 1}/${photos.length} di ${p.photographer} — ${p.url}`);
