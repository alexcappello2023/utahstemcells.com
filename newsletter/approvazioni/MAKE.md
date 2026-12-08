# Scenario Make: approvazione newsletter

Riceve il clic della pagina `/progress/newsletter/` e programma la campagna su Brevo.
**Il token e la chiave Brevo non stanno in questo file** (il repo e' pubblico).

Contratto: la pagina fa `POST` form-urlencoded (richiesta "semplice", senza preflight CORS) con i campi
`token`, `action` (`approve` | `changes`), `id`, `campaignId`, `scheduledAt` (ISO UTC), `note`.

## Moduli

1. **Webhooks > Custom webhook** `approvazioni-newsletter`. Struttura dati: i 6 campi sopra, tutti testo.
   L'URL che genera va nel secret GitHub `APPROVAL_WEBHOOK_URL`.
2. **Filtro** all'uscita del webhook: `token` = valore del secret `APPROVAL_TOKEN` (stesso valore).
3. **Router** con due rotte:
   - **approve** (`action` = `approve`):
     - **HTTP > Make a request** `PUT https://api.brevo.com/v3/emailCampaigns/{{campaignId}}`
       header `api-key: <chiave Brevo>` (la inserisce Alex, mai Claude) e `content-type: application/json`;
       body raw JSON `{"scheduledAt":"{{scheduledAt}}"}`; "Evaluate all states as errors" attivo.
     - **Email > Send an Email** ad Alex: "Approvata: {{id}}, programmata {{scheduledAt}}".
   - **changes** (`action` = `changes`):
     - **Email > Send an Email** ad Alex: "Modifiche richieste per {{id}}: {{note}}".
4. **Webhooks > Webhook response** in coda a ogni rotta: stato 200, corpo `{"ok":true}`,
   header `Content-Type: application/json` e **`Access-Control-Allow-Origin: https://utahstemcells.com`**
   (senza quest'ultimo il browser non legge la risposta e la pagina mostra solo "invio avvenuto").
5. **Gestore errori** sul modulo HTTP: Webhook response con `{"ok":false,"error":"..."}`.

## Limiti da conoscere

- Brevo risponde `405` se la campagna e' gia' inviata o in elaborazione: finisce nel gestore errori.
- La pagina non puo' annullare una programmazione: l'annullamento si fa dal pannello Brevo (*Unschedule*)
  prima dell'orario, o chiedendolo ad Alex.
- Lo stato "approvata" della pagina e' salvato nel browser di chi ha cliccato (localStorage): un secondo
  browser vedrebbe "in attesa" anche se la campagna e' gia' programmata.
