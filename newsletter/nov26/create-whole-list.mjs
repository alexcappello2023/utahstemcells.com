// Sequenza staminali "tutta la lista": le 6 email 07-12, mai inviate a nessuno, una campagna ciascuna.
// BOZZE senza data: si programmano solo dopo l'ok del cliente (WhatsApp) e il via di Alex.
// Idempotente: il manifest conserva gli id, un secondo lancio aggiorna e non duplica.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const KEY = /^BREVO_API_KEY=(.+)$/m.exec(readFileSync(join(HERE, '..', '.env'), 'utf8'))?.[1].trim();
if (!KEY) throw new Error('BREVO_API_KEY mancante');

// tutte le liste con contatti reali, esclusa 14 (Test interni): Brevo deduplica e salta i disiscritti
const LISTS = [2, 3, 4, 6, 7, 8, 11, 12, 13];
const EMAILS = [7, 8, 9, 10, 11, 12];
const OUT = join(HERE, 'sequenza-tutta-lista.json');

async function api(method, path, body) {
  const res = await fetch(`https://api.brevo.com/v3${path}`, {
    method, headers: { 'api-key': KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

const src = Object.fromEntries(JSON.parse(readFileSync(join(HERE, 'manifest-email.json'), 'utf8')).map((m) => [m.n, m]));
const state = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : [];
const locked = new Set();
for (const c of (await api('GET', '/emailCampaigns?limit=100')).campaigns || []) {
  if (['sent', 'inProcess', 'suspended'].includes(c.status)) locked.add(c.id);
}

EMAILS.forEach(() => {});
for (const [i, n] of EMAILS.entries()) {
  const m = src[n];
  let rec = state.find((r) => r.n === n);
  if (!rec) { rec = { n, pos: i + 1, subject: m.subject, slug: m.slug }; state.push(rec); }
  const payload = {
    name: `DEM Staminali · tutta la lista · ${i + 1}/${EMAILS.length} — ${m.subject}`,
    subject: m.subject, sender: { id: 1 }, replyTo: 'info@utahstemcells.com', type: 'classic', inlineImageActivation: false,
    htmlContent: readFileSync(join(HERE, 'email', `${m.slug}.html`), 'utf8'),
    recipients: { listIds: LISTS },
    // niente scheduledAt: resta bozza
  };
  if (rec.campaignId && locked.has(rec.campaignId)) { console.log(`saltata   ${n} id=${rec.campaignId} (gia' inviata o sospesa)`); continue; }
  if (rec.campaignId) { await api('PUT', `/emailCampaigns/${rec.campaignId}`, payload); console.log(`aggiornata ${n} id=${rec.campaignId}`); }
  else { const r = await api('POST', '/emailCampaigns', payload); rec.campaignId = r.id; console.log(`creata    ${n} id=${r.id}  ${m.subject}`); }
  writeFileSync(OUT, JSON.stringify(state, null, 2));   // salvo subito: mai perdere un id
}
