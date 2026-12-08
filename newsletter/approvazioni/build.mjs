// Genera la pagina di approvazione per il cliente in newsletter/approvazioni/out/.
// Il webhook di Make e il token NON stanno nel repo (e' pubblico): arrivano da variabili d'ambiente,
// che il workflow "pagina-approvazioni.yml" legge dai GitHub Secrets.
//   APPROVAL_WEBHOOK_URL, APPROVAL_TOKEN   (senza: la pagina si genera in sola lettura)
//   INCLUDE_TEST=1                          (mostra gli elementi con "test": true; solo in locale)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'out');
const HOOK = process.env.APPROVAL_WEBHOOK_URL || '';
const TOKEN = process.env.APPROVAL_TOKEN || '';
const SHOW_TEST = process.env.INCLUDE_TEST === '1';

const cfg = JSON.parse(readFileSync(join(HERE, 'sequenza.json'), 'utf8'));
const items = cfg.emails.filter((e) => SHOW_TEST || !e.test).sort((a, b) => a.ordine - b.ordine);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'anteprime'), { recursive: true });
for (const e of items) copyFileSync(join(HERE, 'anteprime', e.anteprima), join(OUT, 'anteprime', e.anteprima));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const when = (iso) => new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Denver', weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
}).format(new Date(iso));

const data = items.map((e) => ({ id: e.id, campaignId: e.campaignId, scheduledAt: e.scheduledAt, when: when(e.scheduledAt), oggetto: e.oggetto }));
const connected = Boolean(HOOK && TOKEN);

const cards = items.map((e, i) => `
  <article class="card" id="card-${esc(e.id)}" data-id="${esc(e.id)}">
    <header>
      <span class="num">${i + 1}</span>
      <div>
        <h2>${esc(e.oggetto)}</h2>
        <p class="meta"><b>Sends:</b> ${esc(when(e.scheduledAt))} &nbsp;·&nbsp; <b>To:</b> ${esc(e.audience)}</p>
      </div>
      <span class="badge" data-badge>Awaiting review</span>
    </header>
    <iframe src="anteprime/${esc(e.anteprima)}" title="Preview: ${esc(e.oggetto)}" loading="lazy"></iframe>
    <div class="actions">
      <button class="approve" data-approve ${connected ? '' : 'disabled'}>Approve and schedule</button>
      <button class="changes" data-changes ${connected ? '' : 'disabled'}>Request changes</button>
      <p class="msg" data-msg></p>
    </div>
    <div class="note" data-note hidden>
      <textarea rows="4" placeholder="What should change? Be as specific as you like."></textarea>
      <button class="send" data-sendnote>Send</button>
    </div>
  </article>`).join('\n');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(cfg.titolo)} · Utah Stem Cells</title>
<style>
  :root{--navy:#0a2a4a;--teal:#1f7e8c;--teal-d:#186572;--bg:#eef2f6;--card:#fff;--ink:#27323d;--mute:#6b7c8c;--line:#d6e4f0;--ok:#1d7a4a;--warn:#a85d00}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
  .top{background:var(--navy);color:#fff;padding:26px 20px}
  .top div{max-width:760px;margin:0 auto}
  .top h1{margin:0 0 6px;font-size:24px} .top p{margin:0;color:#bcd0e2;max-width:640px}
  main{max-width:760px;margin:0 auto;padding:22px 16px 60px}
  .banner{background:#fff6e5;border:1px solid #f0d9a8;color:#7a5200;padding:12px 16px;border-radius:8px;margin-bottom:18px;font-size:15px}
  .card{background:var(--card);border:1px solid var(--line);border-radius:12px;margin-bottom:26px;overflow:hidden}
  .card header{display:flex;gap:14px;align-items:flex-start;padding:18px 18px 12px}
  .num{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700}
  .card h2{margin:0;font-size:18px;line-height:1.3;color:var(--navy)} .meta{margin:4px 0 0;color:var(--mute);font-size:14px}
  .badge{margin-left:auto;font-size:12px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;padding:5px 10px;border-radius:20px;background:#eef2f6;color:var(--mute);white-space:nowrap}
  .badge.ok{background:#e3f4ea;color:var(--ok)} .badge.wait{background:#fff1dc;color:var(--warn)}
  iframe{display:block;width:100%;height:760px;border:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#eef2f6}
  .actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:16px 18px}
  button{font:inherit;font-weight:600;border:0;border-radius:8px;padding:12px 20px;cursor:pointer}
  .approve{background:var(--teal);color:#fff} .approve:hover:not(:disabled){background:var(--teal-d)}
  .changes{background:#fff;color:var(--navy);border:1.5px solid var(--line)}
  .send{background:var(--navy);color:#fff;margin-top:8px}
  button:disabled{opacity:.45;cursor:not-allowed}
  .msg{margin:0;font-size:14px;color:var(--mute);flex:1 1 100%} .msg.err{color:#b3261e}
  .note{padding:0 18px 18px} textarea{width:100%;font:inherit;padding:10px;border:1.5px solid var(--line);border-radius:8px}
  @media(max-width:600px){iframe{height:640px}.card header{flex-wrap:wrap}.badge{margin-left:48px}}
</style></head>
<body>
<div class="top"><div><h1>${esc(cfg.titolo)}</h1><p>${esc(cfg.intro)}</p></div></div>
<main>
${connected ? '' : '<div class="banner">Approval is not connected yet — you can read every email, but the buttons are switched off until setup is finished.</div>'}
${cards || '<p>No emails to review yet.</p>'}
</main>
<script>
const CFG = ${JSON.stringify({ hook: HOOK, token: TOKEN, items: data }).replace(/</g, '\\u003c')};
const KEY = (id) => 'appr:' + id;
const $ = (el, s) => el.querySelector(s);
function paint(card, st) {
  const b = $(card, '[data-badge]');
  b.className = 'badge' + (st === 'approved' ? ' ok' : st ? ' wait' : '');
  b.textContent = st === 'approved' ? 'Approved · scheduled' : st === 'changes' ? 'Changes requested' : 'Awaiting review';
  if (st === 'approved') { $(card, '[data-approve]').disabled = true; $(card, '[data-changes]').disabled = true; }
}
async function post(it, action, note) {
  const body = new URLSearchParams({ token: CFG.token, action, id: it.id, campaignId: it.campaignId, scheduledAt: it.scheduledAt, note: note || '' });
  try { const r = await fetch(CFG.hook, { method: 'POST', body }); return await r.json(); }
  catch (e) { return { ok: null }; }          // risposta non leggibile: la richiesta e' partita comunque
}
for (const it of CFG.items) {
  const card = document.getElementById('card-' + it.id), msg = $(card, '[data-msg]');
  const fr = $(card, 'iframe');
  fr.addEventListener('load', () => { try { fr.style.height = (fr.contentDocument.documentElement.scrollHeight + 8) + 'px'; } catch (e) {} });
  paint(card, localStorage.getItem(KEY(it.id)));
  $(card, '[data-approve]').onclick = async () => {
    if (!confirm('Approve this email?\\n\\nIt will be scheduled to send on ' + it.when + ' and cannot be cancelled from this page.')) return;
    msg.className = 'msg'; msg.textContent = 'Sending…';
    const r = await post(it, 'approve');
    if (r.ok === false) { msg.className = 'msg err'; msg.textContent = 'Something went wrong' + (r.error ? ': ' + r.error : '') + '. Nothing was scheduled.'; return; }
    localStorage.setItem(KEY(it.id), 'approved'); paint(card, 'approved');
    msg.textContent = r.ok ? 'Approved. Scheduled for ' + it.when + '.' : 'Approval sent. You will get a confirmation by email.';
  };
  $(card, '[data-changes]').onclick = () => { $(card, '[data-note]').hidden = false; $(card, 'textarea').focus(); };
  $(card, '[data-sendnote]').onclick = async () => {
    const note = $(card, 'textarea').value.trim();
    if (!note) { msg.className = 'msg err'; msg.textContent = 'Please write what should change.'; return; }
    msg.className = 'msg'; msg.textContent = 'Sending…';
    const r = await post(it, 'changes', note);
    if (r.ok === false) { msg.className = 'msg err'; msg.textContent = 'Could not send your note. Please try again.'; return; }
    localStorage.setItem(KEY(it.id), 'changes'); paint(card, 'changes'); $(card, '[data-note]').hidden = true;
    msg.textContent = 'Thank you — your note has been sent. The email stays unscheduled until the changes are made.';
  };
}
</script>
</body></html>`;

writeFileSync(join(OUT, 'index.html'), html);
console.log(`pagina generata: ${items.length} email | approvazione ${connected ? 'COLLEGATA' : 'non collegata (sola lettura)'} | ${join(OUT, 'index.html')}`);
