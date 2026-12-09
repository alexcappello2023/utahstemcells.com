# Stato del progetto — BILL / Campagna DEM Utah Stem Cells

Aggiornato: 5 settembre 2026

## Obiettivo

Creare una sequenza di DEM in American English per Utah Stem Cells, mantenendo sempre la stessa offerta:

- Articolazione già trattata: nuovo trattamento a **$2,200**.
- Nuova articolazione: **10% OFF** sul trattamento iniziale; dopo il primo trattamento, futuri ritrattamenti della stessa articolazione a **$2,200 per tutta la vita**.

Ogni creatività deve essere coerente con il relativo copy: anziani/coppie mature, hiking, running, golf o attività outdoor secondo il contenuto della DEM.

## Google Sheet

- File: **Newsletter**
- Foglio: **Sep26**
- URL: https://docs.google.com/spreadsheets/d/1_Xp-RRrQr2esyKuFkIJEi6HjNEyhIfZDItTbAssJ2jk/edit#gid=0
- Struttura: **Oggetto | Body | Creative**
- Le DEM sono separate da righe azzurre.

### Contenuto presente

| Riga | Oggetto | Soggetto della creatività | Stato |
|---:|---|---|---|
| 2 | KEEP DOING WHAT YOU LOVE | Coppia adulta / hiking | Presente |
| 4 | DON’T LET JOINT PAIN SLOW YOU DOWN | Coppia matura e attiva | Copy e creatività completi |
| 6 | HEALTHY JOINTS. BRIGHTER DAYS. | Uomo adulto / hiking | Copy e creatività completi; logo corretto senza riquadro nero |
| 8 | GET BACK TO WHAT MOVES YOU | Coppia di runner | Copy e creatività completi |
| 10 | PLAY MORE. HURT LESS. | Golfista maturo | Copy e creatività completi |
| 12 | MORE MOVEMENT. MORE LIFE. | Coppia matura / outdoor | Copy e creatività completi |

Le righe 4, 6, 8, 10 e 12 sono state verificate visivamente nel Google Sheet. Le immagini sono inserite nella colonna C e le righe hanno altezza adeguata alla visualizzazione.

## Logo ufficiale

File fornito dall’utente:

`/Users/alex/Desktop/c/Bill/logo.png`

Il logo deve essere usato nelle creatività senza riquadri neri visibili e integrato armoniosamente nel layout. Non deve essere sostituito con un logo inventato.

## Asset locali

Cartella:

`/Users/alex/.codex/.chatgpt-projects/g-p-6908cca5458881918621cb942919e5c9/output/dem`

File principali:

- `02-dont-let-joint-pain-slow-you-down.png`
- `03-healthy-joints-brighter-days-logo-v2.png` — versione definitiva della riga 6
- `04-get-back-to-what-moves-you.png`
- `05-play-more-hurt-less.png`
- `06-more-movement-more-life.png`

La precedente versione `03-healthy-joints-brighter-days-logo.png` aveva il logo dentro un riquadro nero ed è stata sostituita nel Google Sheet dalla versione `-v2`.

## Direzione visiva approvata

- Formato landscape, rapporto circa 3:2.
- Fotografia lifestyle realistica e premium.
- Ambientazioni Utah con luce naturale calda.
- Palette blu navy e teal coerente con Utah Stem Cells.
- Headline ben visibile, offerta sintetica e CTA.
- Soggetti maturi rappresentati come attivi, indipendenti e positivi.
- Evitare procedure mediche, aghi, anatomia invasiva, tono aggressivo o promesse cliniche aggiuntive.

## Prossima fase: template Brevo

L’utente vuole trasformare le DEM in template su Brevo, preferibilmente lavorando in Work.

Brevo consente di creare template email tramite API con `POST /v3/smtp/templates`. I template possono essere creati inizialmente come inattivi per la revisione.

### Dati ancora necessari

1. Chiave API Brevo configurata localmente come variabile `BREVO_API_KEY`.
   - **Non chiedere all’utente di incollarla in chat.**
   - Non salvare la chiave in questo file o in file tracciati.
2. Mittente verificato su Brevo:
   - Sender ID, oppure
   - nome e indirizzo email verificato.
3. Scelta del tipo di contenuto:
   - template transazionali riutilizzabili, oppure
   - campagne newsletter già predisposte.
4. Conferma che devono essere convertite tutte e 6 le DEM.
5. Hosting pubblico stabile delle creatività.
   - I link temporanei usati nelle formule `IMAGE()` del Google Sheet non sono adatti alle email definitive perché possono scadere.
   - Le immagini devono essere caricate nella libreria Brevo o su un URL HTTPS pubblico e stabile.

### Workflow consigliato

1. Leggere il foglio `Sep26` e recuperare oggetto/body definitivi.
2. Preparare un template HTML responsive comune, coerente con il brand.
3. Caricare o rendere pubbliche in modo stabile le cinque/sei creatività.
4. Creare i sei template Brevo come inattivi.
5. Recuperare gli ID restituiti da Brevo e registrarli in un riepilogo.
6. Generare e controllare le anteprime renderizzate.
7. Attivare i template solo dopo l’approvazione esplicita dell’utente.

## Vincoli operativi

- Non modificare i file sotto `sources/`; sono materiale sincronizzato di sola lettura.
- Conservare la struttura e il contenuto già approvati nel Google Sheet.
- Non inviare campagne o email senza una richiesta esplicita dell’utente.
- Non attivare automaticamente i template: crearli inattivi per la prima revisione, salvo indicazione diversa.
- Non esporre mai la chiave API Brevo nei log, nei file o nelle risposte.

## Ultima richiesta dell’utente

Creare questo file di stato per trasferire il lavoro in Work e proseguire lì con la creazione dei template Brevo.

---

# Aggiornamento — 5 settembre 2026 (sessione Claude Code)

## Fatto

1. **Testi**: recuperati tutti e 6 dal Sheet `Sep26` (esportabile in CSV senza credenziali) → `sett26/sep26-copy.csv`.
2. **Creatività**: le formule `=IMAGE()` delle righe 4–12 puntavano a URL firmati `oaiusercontent.com` **scaduti il 04/09 (HTTP 403)**. I master PNG sono stati messi in salvo in `sett26/creative-src/`. La creatività della riga 2 non era una formula ma un'**immagine incorporata**: estratta dall'export `.xlsx`.
3. **Ottimizzazione**: 6 JPEG 1200px, <200 KB ciascuno (da ~2,2 MB) in `sett26/creative-email/`.
4. **Hosting stabile**: pubblicati in `public/dem/` e deployati via FTP → `https://utahstemcells.com/dem/<slug>.jpg` (verificati HTTP 200).
5. **Template HTML**: 6 file responsive in `sett26/html/`, generati da `scripts/build-templates.mjs`.
   La DEM 01 ha l'hero ritagliato dall'immagine originale e i tre box offerta + trust badge **ricostruiti in HTML** (testo vero, non pixel).
6. **Brevo**: 6 template creati **inattivi**, sender ID 1 `Utah Stem Cells <info@utahstemcells.com>`, tag `dem-sep26`.

| # | Template ID | Oggetto |
|---:|---:|---|
| 01 | 5 | KEEP DOING WHAT YOU LOVE |
| 02 | 6 | DON'T LET JOINT PAIN SLOW YOU DOWN |
| 03 | 7 | HEALTHY JOINTS. BRIGHTER DAYS. |
| 04 | 8 | GET BACK TO WHAT MOVES YOU |
| 05 | 9 | PLAY MORE. HURT LESS. |
| 06 | 10 | MORE MOVEMENT. MORE LIFE. |

## Account Brevo (rilevato via API)

- Sender verificato: **ID 1** `Utah Stem Cells <info@utahstemcells.com>` (unico).
- Dominio `utahstemcells.com` **autenticato e verificato** (DKIM/DNS ok).
- Piano Marketing: 20.000 invii nel ciclo 04/09 → 04/10. Contatti totali: 4.503.
- Liste principali: **4** Women july 26 (2.964), **3** Men july 26 (1.424), **13** SC Joint tx — not converted (52), **12** SC Joint tx — converted (39).
- La chiave API ha la **restrizione IP attiva**: da riautorizzare se cambia l'IP pubblico.
- Fuso orario account: **`America/Denver`** (impostato il 05/09/2026, prima era Los Angeles). Gli orari di programmazione si inseriscono quindi **direttamente in ora dello Utah**. Formato 24 ore, date dd-mm-yyyy.

## Campagne in bozza (Campaigns → Email) — 5 settembre 2026

Create con `POST /v3/emailCampaigns` **senza `scheduledAt` e senza `listIds`**: restano in bozza, non possono partire. Script: `scripts/create-campaigns.mjs` (idempotente, passa a PUT se il manifest ha già il `campaignId`).

| # | Campaign ID | Oggetto |
|---:|---:|---|
| 01 | 11 | KEEP DOING WHAT YOU LOVE |
| 02 | 12 | DON'T LET JOINT PAIN SLOW YOU DOWN |
| 03 | 13 | HEALTHY JOINTS. BRIGHTER DAYS. |
| 04 | 14 | GET BACK TO WHAT MOVES YOU |
| 05 | 15 | PLAY MORE. HURT LESS. |
| 06 | 16 | MORE MOVEMENT. MORE LIFE. |

Il corpo si modifica nell'**editor HTML** di Brevo (non nel drag & drop): è la conseguenza di aver passato `htmlContent` grezzo. Oggetto, mittente, destinatari e programmazione si gestiscono normalmente dall'interfaccia.

I template transazionali ID 5–10 restano inattivi come archivio: `POST /v3/smtp/templates` crea **template transazionali** (Transactional → Email → Templates), che non compaiono in Marketing. `isActive` li rende invocabili via API transazionale, non li sposta di sezione.

Precedente campagna marketing inviata: **"Membership Launch!"** (25/08/2026) alle liste 2, 3, 8, 7, 4.

## Da fare

- Verifica il link **Unsubscribe**: nei template è `{{ unsubscribe }}`, tag delle *campagne* Brevo. Va bene quando il template viene usato come campagna; in un invio transazionale resterebbe letterale.
- Assegnare **liste e data** alle 6 bozze e inviare dall'interfaccia (suggerimento: liste 12/13 per il messaggio sul ritrattamento, 3/4 per il volume).
- Rigenerare gli script `scripts/build-templates.mjs` + `push-to-brevo.mjs` dopo ogni modifica ai testi: sono idempotenti (il manifest tiene i `templateId` e passa a PUT).

---

# Tab ott26 — categoria Galleri (7 ottobre 2026)

Nuovo tab **`ott26`** nello stesso Google Sheet (gid `2077370776`), schema identico a Sep26: `Oggetto | Body | Creative`, 12 righe (intestazione, 6 DEM, 5 separatori `#A4C2F4`).

Sorgenti versionati in `newsletter/ott26/`:
- `content.mjs` — testi e brief creativi (unica fonte di verità)
- `build.mjs` — genera `ott26-piano.csv` (riferimento) e `ott26-piano.html` (tabella da incollare nel Sheet)

Il Sheet non è scrivibile via API (nessun connettore Google): il tab è stato creato e popolato guidando Chrome sulla sessione Google dell'utente, incollando la tabella HTML dalla clipboard per preservare gli a capo dentro le celle.

| # | Oggetto | Angolo |
|---:|---|---|
| 1 | ONE BLOOD DRAW. MORE THAN 50 CANCERS. | annuncio della nuova categoria |
| 2 | IN ADDITION TO YOUR SCREENING. NEVER INSTEAD OF IT. | il fraintendimento da disinnescare subito |
| 3 | THE CANCERS NOBODY SCREENS FOR | il vuoto che Galleri copre |
| 4 | WHAT YOUR RESULT ACTUALLY MEANS | onestà sui due esiti possibili |
| 5 | IS THE GALLERI TEST RIGHT FOR YOU? | qualificazione, inclusi i casi in cui è no |
| 6 | HOW THE GALLERI TEST WORKS HERE | processo e supervisione del medico |

## Vincoli di contenuto applicati

- Ogni body chiude con la **Important Safety Information** di GRAIL (non FDA-approved, non rileva tutti i tumori, da usare *in aggiunta* allo screening di routine, falsi positivi e negativi, Rx only).
- **Nessun prezzo**: la pagina `/galleri-test/` non ne riporta e la regola del sito vieta i costi. Da decidere con il cliente se inserirli nelle DEM, come fatto per Sep26.
- Nessun tono allarmistico, nessuna promessa di diagnosi precoce, nessuna immagine di aghi o procedure.
- CTA sempre "Book a consultation" (mai "free consultation").

## Creatività — fatte (8 ottobre 2026)

Tutte e sei prodotte e inserite nella colonna C come `=IMAGE("https://utahstemcells.com/dem-ott26/<slug>.jpg")`.
Gli URL sono **permanenti** (deploy FTP del sito), non link temporanei come in Sep26.

Pipeline in `newsletter/ott26/` — vedi `README.md`:
- fotografia generata con AI **senza testo**, con spazio negativo a sinistra (01, 02, 04, 05);
- 03 interamente in HTML (visualizzazione dati, nessuna foto);
- 06 con le **foto reali**: `clinic-reception-v5.webp` e `dr-cimikoski.jpeg` del sito;
- testo + `logo.svg` ufficiale composti in HTML, render Chrome headless 1536×1024;
- `build-creatives.mjs` genera i sei HTML da un layout condiviso: per correggere un testo si modifica il config e si rirenderizza.

I brief creativi che prima stavano in colonna C restano in `content.mjs` (campo `creative`).

## Da fare

- Decidere se le DEM devono riportare un prezzo e quale.
- Verificare se GRAIL impone requisiti di approvazione o co-branding sul materiale marketing dei partner, e come vuole sia citato il marchio Galleri®.
- Sostituire le creatività rotte del tab Sep26 con gli URL stabili `utahstemcells.com/dem/` (le formule `=IMAGE()` originali sono scadute).
- Costruire i template/campagne Brevo per ott26, come fatto per Sep26.

---

# Sequenza email ott26 su Brevo (9 ottobre 2026)

## Campagne in bozza

Create con `POST /v3/emailCampaigns`, **senza `scheduledAt` e senza `listIds`**: non possono partire.
Script: `newsletter/ott26/create-campaigns.mjs` (idempotente, passa a PUT con il `campaignId` del manifest).

| # | Campaign ID | Oggetto |
|---:|---:|---|
| 01 | 17 | ONE BLOOD DRAW. MORE THAN 50 CANCERS. |
| 02 | 18 | IN ADDITION TO YOUR SCREENING. NEVER INSTEAD OF IT. |
| 03 | 19 | THE CANCERS NOBODY SCREENS FOR |
| 04 | 20 | WHAT YOUR RESULT ACTUALLY MEANS |
| 05 | 21 | IS THE GALLERI TEST RIGHT FOR YOU? |
| 06 | 22 | HOW THE GALLERI TEST WORKS HERE |

Template generati da `newsletter/ott26/build-emails.mjs` in `newsletter/ott26/email/`:
hero dalle creatività su `/dem-ott26/`, link a `/galleri-test/`, ISI in un blocco dedicato sopra il footer.

## Prima ondata programmata (approvata il 09/10/2026)

Liste **4 (Women - july 26, 2.964)** + **3 (Men - july 26, 1.424)** = 4.388 destinatari per invio.
Script: `newsletter/ott26/schedule-campaigns.mjs`.

| ID | Campagna | Invio | Stato |
|---:|---|---|---|
| 17 | 01 — ONE BLOOD DRAW | ven 9 ott, 10:00 MDT | queued |
| 18 | 02 — IN ADDITION. NEVER INSTEAD | mer 14 ott, 10:00 MDT | queued |
| 21 | 05 — IS THIS TEST RIGHT FOR YOU? | mer 21 ott, 10:00 MDT | queued |

Calendario rivisto il 09/10: primo invio anticipato a oggi, secondo e terzo riportati al mercoledì.
Intervallo fra il primo e il secondo invio: **5 giorni**, non 7.

Totale 13.164 invii sui 20.000 del ciclo 04/10 → 04/11.
Le campagne **19, 20, 22** (DEM 03, 04, 06) restano in bozza per una seconda ondata a novembre,
da mirare su chi ha aperto o cliccato.

Per fermare o modificare un invio: Campaigns → Email → la campagna → *Unschedule*, oppure
`PUT /v3/emailCampaigns/<id>` con `scheduledAt` nullo. Va fatto **prima** dell'orario di invio.

## Invii di prova

Indirizzo fisso per i test: **alex.cappello@gmail.com**.

Brevo rifiuta `sendTest` verso un indirizzo che non sia un contatto appartenente ad almeno una lista
(`Test emails cannot be sent to non-existent/blacklisted/without-contact-list users`). Il contatto
esisteva (id 4526) ma era senza liste, quindi è stata creata la lista **14 "Test interni"** apposta.
Non va mai usata come destinataria di campagne.

Test delle tre campagne della prima ondata inviati il 09/10/2026 (HTTP 204).
Attenzione: i `sendTest` **non generano statistiche**, quindi non verificano il tracciamento dei click.

## Risultati Sep26 (per riferimento)

Inviate tutte alla **sola lista 12** (SC Joint — converted), ~35 destinatari, dal 5 al 28 settembre.

| ID | Data | Consegnate | Aperture uniche | Click unici | Disiscr. |
|---:|---|---:|---:|---:|---:|
| 11 | 05/09 | 35 | 9 (25,7%) | 0 | 0 |
| 12 | 09/09 | 35 | 5 (14,3%) | 0 | 0 |
| 13 | 12/09 | 35 | 6 (17,1%) | 0 | 0 |
| 14 | 16/09 | 35 | 7 (20,0%) | 0 | 0 |
| 15 | 20/09 | 35 | 8 (22,9%) | 0 | 1 |
| 16 | 28/09 | 34 | 6 (17,6%) | 0 | 0 |

**Zero click su tutte e sei** (dato da `campaignStats`; il campo `globalStats` della lista campagne
restituisce un valore fuorviante). Non è un problema di tracciamento: `linksStats` registra entrambi
i link (`/` e `/contact/`) con contatore a 0, quindi erano tracciabili e nessuno li ha aperti.
Su ~209 consegne complessive è un segnale, non rumore: lo schema non va replicato tale e quale.

## Vincoli da tenere presenti

- **Nessun attributo età** fra gli attributi contatto: impossibile segmentare i 50+, che sono il pubblico indicato per Galleri.
- **Limite di invio 20.000/mese** (ciclo 04/10 → 04/11). Sei email a Women+Men (4.388) farebbero 26.328: non ci stanno in un ciclo.
- La restrizione IP sull'account Brevo è stata **disattivata** il 09/10/2026.

---

# Risultati primo invio ott26 — campagna 17, 9 ottobre 2026

Partita alle 10:23 MDT (Brevo accoda, non parte al secondo esatto).

| Metrica | Valore | Su consegnate |
|---|---:|---:|
| Inviate | 3.517 | |
| Consegnate | 3.420 | 97,2% |
| Aperture uniche | 665–680 | ~19,5% |
| Click | **6–9** (vedi nota) | ~0,2% |
| Disiscrizioni | 25 | 0,73% |
| Soft bounce | 100 | 2,9% |
| Hard bounce | 2 | 0,06% |
| Segnalazioni spam | 4 | 0,12% |

Dettaglio per lista: **Men (3)** 1.141 consegnate, 278 aperture, 3 click, 12 disiscr. —
**Women (4)** 2.331 consegnate, 387 aperture, 3 click, 13 disiscr.

## Due trappole nei dati di Brevo

1. **`campaignStats` è un array con una riga per lista.** Leggere solo `[0]` dà i numeri di una
   lista sola (1.141 invece di 3.420). Vanno sommate tutte le righe.
2. **`globalStats.uniqueClicks` è inaffidabile.** Riporta 43 click, ma `linksStats` conta 9 click
   totali sui due link tracciati (`/` 6, `/galleri-test/` 3) e la somma per lista dà 6 click unici.
   Un valore di click unici non può superare i click totali. Stessa anomalia a settembre
   (globalStats 9, realtà 0). Fidarsi di `linksStats` + somma di `campaignStats`.

## Destinatari reali: 3.517, non 4.388

Le liste dichiarano 4.388 iscritti unici ma includono i blacklisted: Women 585, Men 262.
I contattabili erano 3.541, gli inviati 3.517. Brevo esclude i blacklisted in automatico.
**Per i preventivi di invio usare i contattabili, non `uniqueSubscribers`.**

## Lettura

Consegna e aperture nella norma. Il problema è il click: ~0,2%, cioè il tema interessa
(uno su cinque apre) ma la CTA non converte. Il tracciamento funziona, quindi non è un problema
tecnico: è la call to action.

## CTA rivista (13 ottobre 2026)

Dopo il primo invio — 19,5% aperture, ~0,2% click, e **6 click su 9 andati alla home** invece che
alla landing — la CTA è passata da "Book a consultation" a un invito a leggere, specifico per DEM.
La prenotazione resta sotto il bottone: *"Prefer to talk it through? Book a consultation on (801) 999-4860"*.

| # | ID | CTA |
|---:|---:|---|
| 01 | 17 | Book a consultation *(invariata: già inviata)* |
| 02 | 18 | See where each one fits |
| 03 | 19 | See what Galleri looks for |
| 04 | 20 | See what each result means |
| 05 | 21 | See if it applies to you |
| 06 | 22 | See how the test works here |

Cambiata **sia nel bottone dell'email sia dentro la creatività**, che aveva "BOOK A CONSULTATION"
inciso nell'immagine. Creatività 02-06 rigenerate e ripubblicate su `/dem-ott26/` (stessi URL,
quindi le campagne già programmate puntano automaticamente alle nuove).

**Una campagna già inviata non è aggiornabile**: Brevo risponde `405 method_not_allowed`.
`create-campaigns.mjs` ora salta le campagne in stato `sent`.

Test della 18 inviato a alex.cappello@gmail.com il 13/10.

---

# Tab Nov26 — staminali, leva sul prezzo (19 ottobre 2026)

**12 DEM**, schema `Oggetto | Body | Creative`, 24 righe (intestazione, 12 DEM, 11 separatori `#A4C2F4`).
gid `286234867`. Sorgenti in `newsletter/nov26/` (`content.mjs`, `build.mjs`).

Arco: offerta → meccanica del prezzo → trasparenza → fiducia → onestà clinica → chiusura.

| # | Oggetto |
|---:|---|
| 1 | $6,000 ONCE. $2,200 EVERY TIME AFTER. |
| 2 | THE SECOND TREATMENT COSTS THE SAME AS THE TENTH |
| 3 | A DIFFERENT JOINT. THE SAME PRICE. |
| 4 | OUR PRICES ARE ON OUR WEBSITE |
| 5 | TWO NUMBERS. NO PACKAGES. NO TIERS. |
| 6 | WHAT HAPPENS WHEN THE OTHER KNEE GOES |
| 7 | YOU SHOULD NOT HAVE TO CALL TO FIND OUT THE PRICE |
| 8 | THE PRICE IS THE EASY PART |
| 9 | KNEE TODAY. SHOULDER IN THREE YEARS. STILL $2,200. |
| 10 | WHERE THE CELLS ACTUALLY COME FROM |
| 11 | WHAT THE FIRST TREATMENT ACTUALLY INCLUDES |
| 12 | ASK US ANYTHING ABOUT THE PRICE |

## Conformità verificata

Solo `$6,000` e `$2,200`, nessun'altra cifra. Nessun confronto con concorrenti o chirurgia.
Nessun "cheap/affordable/discount/% off/free consultation". Staminali sempre come donate
(cordone + amniotico) con PRP autologo. Disclaimer FDA in tutte e 12.

**Il confronto "i concorrenti chiedono 10.000 USD" non è stato inserito**: è una dichiarazione
comparativa non documentata, vietata dalla regola 1 di `STATO.md`. La leva usata è quella
documentabile e già pubblicata sul sito: 6.000 una volta, poi 2.200 per sempre, per qualunque zona.

## Sito: già fatto

Le cifre erano già su `stem-cell-joint-regeneration` e `iv-stem-cell-therapy` (sezione
"Straightforward pricing" + FAQ), verificate live in produzione il 19/10. Nessuna modifica necessaria.

## Creatività Nov26 — fatte (19 ottobre 2026)

Dodici grafiche 1536×1024, inserite in colonna C del tab Nov26 come
`=IMAGE("https://utahstemcells.com/dem-nov26/<slug>.jpg")`. URL permanenti (deploy FTP), verificati
byte per byte contro i file locali. Sorgenti e generatore in `newsletter/nov26/`.

| Tipo | Creatività | Come è fatta |
|---|---|---|
| Fotografia AI | 01, 03, 06, 09, 12 | foto generata senza testo, spazio negativo a sinistra |
| Tipografica | 02, 04, 05, 07, 10 | interamente HTML su fondo navy, nessuna foto |
| Foto reali | 08, 11 | `clinic-reception-v5.webp` e `dr-cimikoski.jpeg` del sito |

`build-creatives.mjs` genera i dodici HTML da tre layout condivisi (`photo`, `typo`, `clinic`):
per correggere un testo si modifica il config e si rirenderizza, senza rigenerare le fotografie.

**Due trappole incontrate, già corrette nel file:**
- `.duo div` e `.pairs div` colpivano anche i div annidati, disegnando un riquadro dentro il riquadro.
  Servono i selettori figlio diretto (`.duo>div`).
- I layout senza fotografia partono in alto e lasciano un vuoto in fondo: vanno fatti partire più in
  basso (`top`) e ingranditi. Con headline su tre righe, però, sforano sotto la fascia ISI: 05 e 07
  hanno richiesto `top` ridotto e font più piccolo.

---

# Mappa delle liste Brevo (19 ottobre 2026)

Conteggi ottenuti **scorrendo tutti i contatti uno per uno**, non dal campo `totalBlacklisted`
dell'elenco liste, che riporta 0 ovunque ed è inaffidabile (la GET sulla singola lista invece è corretta).

| ID | Lista | In lista | Contattabili | Nuovi rispetto a Women+Men | Campagne ricevute |
|---:|---|---:|---:|---:|---|
| 4 | Women - july 26 | 2964 | 2367 | — | 4 |
| 3 | Men - july 26 | 1424 | 1149 | — | 4 |
| 13 | SC Joint tx — not converted | 52 | 47 | **47** | mai scritto |
| 12 | SC Joint tx — converted | 39 | 34 | 31 | 6 |
| 6 | Contacts involved in conversations | 25 | 21 | 12 | mai scritto |
| 7 | Website | 18 | 17 | 16 | 1 |
| 11 | P-Shot Tx List | 19 | 14 | 9 | mai scritto |
| 8 | Social | 92 | **3** | 1 | 1 |
| 14 | Test interni | 1 | 1 | 0 | mai scritto |
| 2 | La tua prima lista | 1 | 1 | 0 | 1 |

- **Contatti totali: 4.533. Contattabili: 3.566** (967 disiscritti o in blacklist, il **21,3%**).
- Nessun contatto è fuori da tutte le liste.
- **Women + Men deduplicate = 3.462**, cioè il 97% dell'universo raggiungibile. 54 persone sono in entrambe (Brevo deduplica da solo).
- Tutte le liste piccole insieme aggiungono solo **103 persone nuove**.
- **La lista 13 non ha alcuna sovrapposizione con Women/Men**: quei 47 non hanno mai ricevuto nulla.
- **La lista 8 "Social" è morta**: 92 iscritti, 3 contattabili. 97% disiscritti.

## Capacità di invio

Un invio a tutti i contattabili costa **3.565** crediti. Il piano ne dà 20.000 al mese.

- 12 email a tutti = **42.780 invii**, cioè ~2,1 cicli mensili.
- Nel ciclo corrente (04/10 → 04/11) restano **12.997** crediti: 3 invii a tutti.

## Campagne Nov26 create (19 ottobre 2026) — opzione "liste calde + selezione sulle grandi"

Due flussi, tutte **bozze senza data**. Script: `newsletter/nov26/create-campaigns.mjs`.

**Flusso W — tutte e 12 alle liste calde** (13, 12, 6, 7, 11): **120 destinatari** deduplicati.

| DEM | ID | DEM | ID | DEM | ID |
|---:|---:|---:|---:|---:|---:|
| 01 | 23 | 05 | 29 | 09 | 34 |
| 02 | 25 | 06 | 30 | 10 | 35 |
| 03 | 26 | 07 | 31 | 11 | 37 |
| 04 | 28 | 08 | 33 | 12 | 38 |

**Flusso B — 5 DEM a Women+Men** (01, 03, 07, 10, 12), scelte perché autonome e comprensibili
senza le altre: ID **24, 27, 32, 36, 39**. Ciascuna **esclude le liste calde**
(`recipients.exclusionListIds`), così i 17 contatti presenti in entrambi i gruppi non ricevono
due volte lo stesso messaggio. Destinatari: **3.445**.

Costo: 12 × 120 = 1.440 + 5 × 3.445 = 17.225 → **18.665 invii**. Il ciclo corrente
(04/10 → 04/11) ha **12.997** crediti residui, quindi il flusso B va spalmato su due cicli.

Template email generati da `newsletter/nov26/build-emails.mjs`: hero da `/dem-nov26/`,
link a `/stem-cell-joint-regeneration/`, riquadro con le due cifre, disclaimer sopra il footer.


## Calendario Nov26 programmato (19 ottobre 2026)

Partenza **oggi**, su richiesta dell'utente. Tutte e 17 in stato `queued`, orario 10:00 America/Denver.
Script: `newsletter/nov26/schedule-campaigns.mjs`.

| Data | Flusso W (120 dest.) | Flusso B (3.445 dest.) |
|---|---|---|
| lun 19 ott | W01 (23) | **B01 (24)** |
| lun 26 ott | W02 (25) | — |
| lun 2 nov | W03 (26) | B03 (27) |
| lun 9 nov | W04 (28) | — |
| lun 16 nov | W05 (29) | B07 (32) |
| lun 23 nov | W06 (30) | — |
| lun 30 nov | W07 (31) | B10 (36) |
| lun 7 dic | W08 (33) | — |
| lun 14 dic | W09 (34) | B12 (39) |
| *21 e 28 dic* | *pausa festività* | — |
| lun 4 gen | W10 (35) | — |
| lun 11 gen | W11 (37) | — |
| lun 18 gen | W12 (38) | — |

**Attenzione al cambio ora**: gli Stati Uniti passano a MST il 1° novembre. Dal 2 novembre in poi
le 10:00 di Denver sono le **17:00 UTC**, non le 16:00. Lo script lo calcola da solo; se si aggiungono
date future va mantenuta quella logica.

Consumo per ciclo: 04/10→04/11 = 7.250 invii (su 12.997 residui); 04/11→04/12 = 7.370; 04/12→04/01 = 3.925.
Tutti entro il limite di 20.000.

## Galleri sospeso (19 ottobre 2026)

Decisione dell'utente: fermare la sequenza sul cancro e lasciare spazio a quella sulle staminali.

| ID | DEM | Stato |
|---:|---|---|
| 17 | 01 ONE BLOOD DRAW | inviata 09/10 — non annullabile |
| 18 | 02 IN ADDITION | inviata 14/10 — non annullabile |
| 19, 20, 22 | 03, 04, 06 | bozze, mai programmate |
| 21 | 05 IS THIS TEST RIGHT FOR YOU? | **suspended** (era per il 21/10) |

**Come si sospende una campagna in coda**: `PUT /v3/emailCampaigns/<id>/status` con
`{"status":"suspended"}`. Due trappole verificate il 19/10:
- `PUT /v3/emailCampaigns/<id>` con `scheduledAt: null` risponde **204 ma non cancella la data**:
  la campagna resta con la vecchia data accanto allo stato `suspended`. È solo cosmetico, non parte.
- Da `suspended` **non si può tornare a `draft`**: risposta `400 draft is an invalid status for
  suspended campaign`. Per riusare quel contenuto serve una campagna nuova.

Restano in coda **17 campagne, tutte staminali**. Nessuna Galleri partirà più.

Capacità liberata nel ciclo corrente: i 3.445 invii del 21/10. Dopo gli invii di oggi e il resto
del piano fino al 4/11 restano circa **5.700 invii inutilizzati**: c'è spazio per portare il flusso B
da 5 a 7 DEM, se si decide di coprire di più le liste grandi.


## Cadenza raddoppiata sul flusso caldo (19 ottobre 2026)

Su richiesta: il flusso W passa da **una a due email a settimana**, lunedì e giovedì.
Il flusso B resta ogni due lunedì: raddoppiarlo su 3.445 contatti freddi significherebbe
~175 disiscrizioni attese sulla sequenza, e nel ciclo corrente non ci starebbe comunque.

| | Prima | Dopo |
|---|---|---|
| Cadenza W | 1/settimana | **2/settimana (lun + gio)** |
| Fine sequenza W | lun 18 gennaio | **lun 30 novembre** |
| Pausa festività | 21 e 28 dicembre | non serve più |
| Invii totali | 18.665 | 18.665 (identici) |

**Giovedì 26 novembre è il Ringraziamento**: saltato, W12 slitta a lunedì 30 novembre.

Consumo per ciclo dopo il raddoppio: 04/10→04/11 **7.490** su 12.997 residui;
04/11→04/12 **7.730**; 04/12→04/01 **3.445**. Tutti dentro, margine minimo 5.507.

Raddoppiare non costa un invio in più: le stesse 12 email arrivano alle stesse 120 persone,
solo in sei settimane invece di tredici.

---

# Galleri ripreso con offerta promozionale (20 ottobre 2026)

Decisione del cliente: riprendere la sequenza Galleri aggiungendo un'offerta.

**Offerta**: il test costa normalmente **$1.400**; **$1.000** se fatto insieme alla IV stem cell
therapy, **$1.200** da solo. In ogni testo è esplicitato che *il prezzo non incide sull'idoneità,
decisa dal medico a una valutazione*.

> ⚠️ **Segnalato ad Alex il 20/10**: legare lo sconto su uno screening oncologico all'acquisto di un
> altro trattamento crea un incentivo economico a sottoporsi alla terapia IV. In ambito sanitario
> USA è una costruzione su cui serve un parere legale (inducement). Decisione del cliente, eseguita.

**Nuova eccezione prezzi**: finora la regola 1 di `STATO.md` ammetteva cifre solo per le staminali.
Queste tre cifre valgono **solo nelle email Galleri**, non sul sito: la pagina `/galleri-test/`
resta senza prezzi finché Alex non decide diversamente.

## Campagne

| DEM | ID | Invio | Note |
|---:|---:|---|---|
| 03 | 19 | lun 26 ott | bozza riutilizzata |
| 04 | 20 | lun 9 nov | bozza riutilizzata |
| 05 | **41** | lun 23 nov | ricreata: la 21 era `suspended` e non torna a `draft`. La 40, creata per errore da una seconda esecuzione dello script, è stata sospesa |
| 06 | 22 | lun 7 dic | bozza riutilizzata |

Destinatari: Women+Men con **esclusione delle liste calde** (13, 12, 6, 7, 11), che ricevono già
due staminali a settimana. 3.445 per invio.

## Alternanza, non parallelo

Le Galleri occupano i lunedì liberi del flusso grande: il pubblico freddo riceve **una email a
settimana** alternando i due temi, non due. Motivo: Galleri sul pubblico freddo ha reso 0,17% di
click con 25 disiscrizioni e 5 segnalazioni spam, contro 0,50% e 8 disiscrizioni delle staminali.

## Capacità dopo l'inserimento

| Ciclo | Budget | Impegnato | Margine |
|---|---:|---:|---:|
| 04/10 → 04/11 | 9.432 residui | 7.370 | 2.062 |
| 04/11 → 04/12 | 20.000 | 14.620 | 5.380 |
| 04/12 → 04/01 | 20.000 | 6.890 | 13.110 |

19 campagne in coda in totale.


## Offerta Galleri: nessuna scadenza dichiarata (20/10, decisione finale)

Il cliente aveva indicato il **31 ottobre** come termine. Poiché solo la DEM 03 (26/10) parte
prima di quella data, e il ciclo non ha crediti per un secondo invio alle liste grandi
(2.062 residui contro 3.445 necessari), si è scelto di **non dichiarare alcun termine**,
così l'offerta compare in tutte e quattro le DEM.

> ⚠️ **Segnalato ad Alex**: senza data l'offerta è a tempo indeterminato. Chi risponde alla email
> del 7 dicembre si aspetterà $1.000. Se il 31 ottobre resta un limite interno reale, le email di
> novembre e dicembre promettono un prezzo non più praticato. Decisione presa consapevolmente.

Testo in tutte e quattro: *"The Galleri test is normally $1,400. It is $1,000 when you have it
alongside IV stem cell therapy, or $1,200 on its own. The price has no bearing on whether the test
is appropriate for you."* Riquadro prezzi nell'email, striscia prezzi nella creatività.

### Trappola: `reprise-galleri.mjs` con `id: null` crea un duplicato a ogni esecuzione

Eseguito due volte, ha generato le campagne 40 e 41, identiche e sulla stessa data: due invii allo
stesso pubblico. La 40 è stata sospesa e l'id 41 è ora fisso nello script.
**Regola**: qualunque script che crea campagne deve registrare l'id, mai lasciarlo nullo.

## Stato finale (20 ottobre 2026)

19 campagne in coda, nessun duplicato.

| | Invio | ID | Destinatari |
|---|---|---:|---:|
| Galleri 03 | lun 26 ott | 19 | 3.445 |
| Galleri 04 | lun 9 nov | 20 | 3.445 |
| Galleri 05 | lun 23 nov | 41 | 3.445 |
| Galleri 06 | lun 7 dic | 22 | 3.445 |

Staminali: flusso W due volte a settimana fino al 30/11, flusso B il 2/11, 16/11, 30/11, 14/12.

| Ciclo | Impegnato | Budget | Margine |
|---|---:|---:|---:|
| 04/10 → 04/11 | 7.370 | 9.432 | 2.062 |
| 04/11 → 04/12 | 14.620 | 20.000 | 5.380 |
| 04/12 → 04/01 | 6.890 | 20.000 | 13.110 |


## Allineamento del Google Sheet (20 ottobre 2026)

Il tab **Oct26** aveva ancora i testi senza offerta: la colonna B è stata riallineata a
`ott26/content.mjs` incollando solo B2:B12, per non toccare le formule `=IMAGE()` della colonna C.
Verificato dopo l'operazione: 4 DEM su 6 con l'offerta (03-06), **6 formule IMAGE intatte**.

**Le creatività nel Sheet non vanno ricaricate quando cambiano**: le formule puntano a URL fissi
su `/dem-ott26/` e `/dem-nov26/`, quindi basta ripubblicare il file sul sito. Vanno invece
ricaricati i testi, che nel Sheet sono una copia statica.

Stato dei tre tab:

| Tab | Copy | Creatività |
|---|---|---|
| Sep26 | allineato | **rotte**: formule `=IMAGE()` con URL OpenAI scaduti, mai sostituite |
| Oct26 | allineato (con offerta) | 6 formule su `/dem-ott26/`, aggiornate |
| Nov26 | allineato | 12 formule su `/dem-nov26/` |

---

# Tab Nov26 Wellness — wellness, ormoni, BodyTite (5 novembre 2026)

Perimetro finale del cliente: **wellness maschile e femminile, staminali, ormoni, BodyTite**.
Blefaroplastica e PRP seno sono state ritirate dalla richiesta (non esistevano pagine né fonti).

Tab `Nov26 Wellness` (gid `1451884601`), schema `Oggetto | Body | Creative`, immagini come formule
`=IMAGE()` su `/dem-dic26/`. Sorgenti in `newsletter/dic26/`.

| # | Oggetto | Lista | Fonte |
|---:|---|---|---|
| 1 | THE CONVERSATION MOST MEN NEVER HAVE | Men (1.109) | p-shot, gainswave |
| 2 | WHAT NOBODY TELLS YOU TO EXPECT | Women (2.310) | o-shot, votiva-femtite |
| 3 | WHEN SLEEP DOES NOT FIX IT | Men + Women (3.419) | hormone-pellet-therapy |
| 4 | FIRMER WITHOUT A SURGICAL LIFT | Men + Women (3.419) | facetite-bodytite |

**Le staminali non sono in questo tab**: sono già una campagna da 12 email in corso (Nov26),
diretta alle stesse liste fino al 14 dicembre. Aggiungerne un'altra qui sarebbe una duplicazione.

## Tre disclaimer diversi, non uno

Il primo disclaimer condiviso diceva *"PRP is prepared from a small sample of your own blood"*
anche sulle email di ormoni e BodyTite, dove il PRP non c'entra nulla. Ora:

- **PRP** (DEM 1, 2): non FDA-approved, PRP autologo, idoneità decisa dal medico.
- **Ormoni** (DEM 3): terapia prescritta e monitorata dal medico sulla base degli esami; nessuna promessa.
- **Dispositivi** (DEM 4): procedure eseguite dal medico; risultati variabili; nessuna promessa.
  Non si afferma nulla sullo status FDA dei dispositivi, che non è stato verificato.

**Nessun prezzo** in nessuna delle quattro, verificato sull'export: la regola 1 ammette cifre solo
per le staminali.

## Capacità

Ciclo 04/11 → 04/12: liberi **5.380**. Le DEM 1+2 costano 3.419 e ci stanno; le DEM 3 e 4 ne
costano 3.419 ciascuna e vanno nel ciclo successivo (04/12 → 04/01, dove è impegnata solo B12
per 3.445, quindi restano 16.555).

Campagne Brevo **non ancora create**: in attesa dell'approvazione del cliente sui testi.


## Rinomina dei tab e riparazione di Sep26 (5 novembre 2026)

I tab erano `Sep26 / Oct26 / Nov26 / Dic26`, ma le due campagne di novembre convivono: quella
sulle staminali è partita il 19 ottobre e corre fino al 14 dicembre, quella su wellness/ormoni/
BodyTite parte a novembre. Chiamarla "Dic26" era fuorviante. Ora:

| Tab | gid | Contenuto | Stato |
|---|---|---|---|
| Sep26 | 0 | dolore articolare | inviata |
| Oct26 | 2077370776 | Galleri | in corso |
| **Nov26 Staminali** | 286234867 | prezzo staminali, 12 DEM | in corso |
| **Nov26 Wellness** | 1451884601 | wellness M/F, ormoni, BodyTite, 4 DEM | **da approvare** |

**Sep26 riparato**: le 5 formule `=IMAGE()` con URL OpenAI scaduti sono state sostituite con
`utahstemcells.com/dem/`. La C2 non è stata toccata: contiene un'immagine incorporata, non una
formula, e funzionava già. Verificato su tutti e quattro i tab: **27 immagini, nessuna rotta**.

Il file è leggibile da chiunque abbia il link (verificato scaricandone il contenuto senza
credenziali). Per un accesso nominale va cambiato in "persone specifiche".

---

# ⚠️ Piano Brevo cancellato — invii fermi (10 novembre 2026)

Scoperto controllando i crediti prima di preparare le campagne wellness.

**Fatti verificati via API (`/v3/account`)**:
- Unico piano: `Standard`, categoria Marketing, **`status: "cancelled"`**.
- Periodo: iniziato **mer 4/11 22:07 UTC**, terminato **dom 8/11 22:09 UTC**.
- `credits: 0` (`sendLimit`). Fino all'1/11 erano 20.000 al mese.
- Le due campagne del **9/11 sono state sospese da Brevo con 0 invii**: Galleri 04 (id 20, ~3.400 dest.)
  e staminali W07 (id 31, ~116 dest.). `modifiedAt` non è cambiato: la sospensione automatica non lo aggiorna.
- Ultimo invio riuscito: W06, giovedì 5/11 (116 consegnate). Contatti (4.561) e mittente ID 1 intatti.

**Non verificato**: chi ha cancellato e perché (mancato rinnovo, disdetta voluta, carta scaduta).
**Non risolvibile da qui**: è una questione di fatturazione, dell'account owner.

**Conseguenze sulla coda**: le 8 campagne ancora `queued` (W08–W12, B07, B10, B12, Galleri 05/06)
seguiranno la stessa sorte alla loro data. **Una campagna sospesa non torna a `draft`**
(`400 draft is an invalid status for suspended campaign`): se non è accettato nemmeno `queued`
(da provare solo a piano riattivato), vanno **ricreate**.

## Campagne Nov26 Wellness create come bozze

Perimetro: wellness M/F, ormoni, BodyTite. Testi e creatività **identici** al Sheet (confrontati
riga per riga: il cliente non ha modificato nulla). Nessuna cifra, un disclaimer per tipo.
Script: `newsletter/dic26/build-emails.mjs` + `create-campaigns.mjs` (idempotente).

| # | ID | Oggetto | Liste | Destinazione |
|---:|---:|---|---|---|
| 1 | 42 | THE CONVERSATION MOST MEN NEVER HAVE | Men | /p-shot/ |
| 2 | 43 | WHAT NOBODY TELLS YOU TO EXPECT | Women | /o-shot/ |
| 3 | 44 | WHEN SLEEP DOES NOT FIX IT | Men+Women | /hormone-pellet-therapy/ |
| 4 | 45 | FIRMER WITHOUT A SURGICAL LIFT | Men+Women | /facetite-bodytite/ |

Tutte `draft`, **senza data**, con le liste calde (13, 12, 6, 7, 11) escluse. Invio di prova a
alex.cappello@gmail.com riuscito (HTTP 204 — non dimostra che le campagne partirebbero).

Trappola trovata e corretta: il template ereditato da Nov26 Staminali conteneva la riga
*"Questions about the price?"* sotto il bottone. Su email senza prezzi è fuori luogo: ora
*"Prefer to talk it through?"*. Moral: dopo aver clonato un template, **guardarne il render**.

## Prova di invio con il piano cancellato (10 novembre 2026)

Domanda: si può usare il piano restando nei limiti giornalieri? **No, non in questo stato.**

Prova: campagna di verifica a **1 destinatario** (lista 14, Test interni), `POST /sendNow`.
Risultato: HTTP 204 (richiesta accettata) e la campagna è passata **subito a `suspended`, 0 inviate**,
crediti ancora 0, piano ancora `Standard / cancelled`. Un limite giornaliero residuo non esiste:
Brevo blocca qualunque campagna marketing, anche da una sola email.

La campagna di prova (**id 46**, "VERIFICA PIANO - non rispondere") **non è stata eliminata**: `DELETE`
risponde `403`. Resta `suspended`, destinata solo alla lista 14 (Test interni): innocua, da cancellare
manualmente dal pannello quando il piano è attivo.

`/v3/account` non espone alcun campo sul limite giornaliero. Il piano gratuito di Brevo, se
l'account può tornarci dal pannello, è l'unico scenario con tetto giornaliero (storicamente 300/giorno:
**da verificare nel pannello**, non da API). Non instradare le DEM dal canale transazionale: è un uso
non consentito e priverebbe le email della gestione delle disiscrizioni.

---

# Nov26 Wellness a blocchi giornalieri (10 novembre 2026)

Su richiesta: niente invii a liste intere, ma **blocchi piccoli entro il limite giornaliero**.

**Ipotesi non verificata**: limite di **300 email/giorno** (valore storico del piano gratuito Brevo, da
confermare nel pannello). Si usa un tetto di **250/giorno** (margine 15%), e **134** nei giorni in cui
parte già il flusso caldo delle staminali (116 destinatari): il tetto è dell'account, non della campagna.
Cambiare valore: `DAILY_LIMIT=<n> node newsletter/dic26/chunks.mjs plan`.

**Stato dell'account**: `Standard / cancelled`, 0 crediti. Verificato di nuovo il 10/11: **le campagne
vengono sospese all'istante anche con 1 destinatario**. I blocchi sono quindi **bozze senza data**:
programmarli adesso significherebbe farli sospendere uno a uno, e una campagna sospesa non torna a bozza.
Quando l'invio è confermato funzionante: `node newsletter/dic26/chunks.mjs schedule`.

## Piano (17 blocchi, 3.402 destinatari, solo giorni feriali, escluso il 26/11)

Men 1.100 e Women 2.302 contattabili, **liste calde escluse**. Contatti distinti, nessun duplicato fra
blocchi, nessun blacklisted, nessun contatto caldo (verificato leggendo ogni lista).

| DEM | Blocchi | Date | Campagne |
|---|---:|---|---|
| 01 Men | 6 (250/134/250/134/250/82) | 11, 12, 13, 16, 17, 18 nov | 47–52 |
| 02 Women | 11 (134/250/134/250/250/250/134/250/250/250/150) | 19, 20, 23, 24, 25, 27, 30 nov; 1, 2, 3, 4 dic | 53, 56–65 |

Liste-blocco 15–31, nome `Wellness <Men|Women> NN · data`. Stato e id in `newsletter/dic26/chunks.json`.
Le bozze intere 42 e 43 sono rinominate **"NON USARE"**: manderebbero migliaia di email in un giorno.

**Non rientra nel mese**: il blocco Women 8–11 (1–4 dicembre). Ormoni (44) e BodyTite (45) non sono
chunkate: a 250/giorno servono altri ~14 giorni feriali ciascuna.

## Conflitti con quanto già in coda

Queste campagne scrivono a **3.400 persone in un giorno** e sono incompatibili con un limite giornaliero:
B07 (id 32, lun 16/11), Galleri 05 (id 41, lun 23/11), B10 (id 36, lun 30/11), Galleri 06 (id 22,
7/12), B12 (id 39, 14/12). **Non toccate**: se il piano a pagamento torna, vanno bene così. Sono
`queued` e verranno sospese da Brevo se l'invio resta bloccato.
Le Galleri 04 e staminali W07, sospese il 9/11, vanno ricreate.

## Trappole incontrate

- Brevo rifiuta una bozza su una **lista appena popolata** (`no contacts associated with the given
  recipients info`) per minuti, anche se `GET` mostra già i contatti. Con `exclusionListIds` la cosa
  dura più a lungo. Soluzione: creare **prima tutte le liste**, poi le campagne con tentativi.
  Campagne 56 e 57 sono nate **senza l'esclusione** delle liste calde (i blocchi ne sono già privi).
- `DELETE` di una campagna: **204 su una bozza, 403 su una sospesa** (la 46 resta lì).
- `exclusionListIds` si mette solo in `recipients` alla creazione/aggiornamento della campagna.

---

# Approvazione del cliente: via WhatsApp, niente pulsanti (8 dicembre 2026)

**Decisione di Alex**: il flusso "pagina con pulsante Approva → Make → Brevo" è **abbandonato**. Il cliente
legge i contenuti e risponde su WhatsApp ("ok, procedi"; dal telefono, veloce). Alex poi dice a Claude di
mettere in programmazione, e Claude programma direttamente su Brevo con la chiave locale. Il rischio che si
voleva evitare: costruire un sistema che il cliente non avrebbe mai usato.

Rimosso: scenario Make (da spegnere/cancellare dall'account, a cura di Alex), secret `APPROVAL_TOKEN` e
`APPROVAL_WEBHOOK_URL`, campagna di prova id 66, `MAKE.md`.
Resta nel repo, **non usato**: `newsletter/approvazioni/` (generatore pagina) e il workflow manuale
`pagina-approvazioni.yml`. Se serve un lettore per il cliente, la pagina funziona già **in sola lettura**.

**Traccia dell'approvazione**: la prova è un messaggio WhatsApp. Quando Alex dice "il cliente ha approvato X",
annotare qui data, cosa e chi (una riga) prima di programmare.

---

# Sequenza staminali "tutta la lista" — in bozza (8 dicembre 2026)

Richiesta di Alex: riprendere le email staminali già scritte e mai inviate, a tutta la lista.

**Chiarimento sul "8"**: erano **8 campagne** sospese da Brevo nello stop di novembre (W07–W12, B07, B10),
cioè **6 email diverse**, la 07 e la 10 in doppia versione (lista calda e lista grande). La 12 è inoltre
in coda per il 14/12 sul solo flusso grande (id 39). Le email 01–06 erano già partite alla lista calda; la
grande ha ricevuto solo la 01 e la 03.

Ricreate come **una campagna per email, a tutta la lista**: liste 2, 3, 4, 6, 7, 8, 11, 12, 13 (Brevo
deduplica e salta i disiscritti; esclusa la 14, Test interni). **3.415 destinatari per invio.**
Script: `newsletter/nov26/create-whole-list.mjs` (idempotente, id nel manifest `sequenza-tutta-lista.json`).
Tutte **bozze senza data**, verificate: stato, liste, immagine e cifre ($6.000 / $2.200).

| Pos. | Email | Campagna |
|---:|---|---:|
| 1/6 | 07 — YOU SHOULD NOT HAVE TO CALL TO FIND OUT THE PRICE | 67 |
| 2/6 | 08 — THE PRICE IS THE EASY PART | 68 |
| 3/6 | 09 — KNEE TODAY. SHOULDER IN THREE YEARS. STILL $2,200. | 69 |
| 4/6 | 10 — WHERE THE CELLS ACTUALLY COME FROM | 70 |
| 5/6 | 11 — WHAT THE FIRST TREATMENT ACTUALLY INCLUDES | 71 |
| 6/6 | 12 — ASK US ANYTHING ABOUT THE PRICE | 72 |

## Calendario proposto (NON applicato: serve l'ok del cliente su WhatsApp e il via di Alex)

Martedì 10:00 Utah, settimanale, saltando il 29/12: **15/12, 22/12, 5/1, 12/1, 19/1, 26/1**.
Crediti: 16.658 fino al 4/1 → le due uscite di dicembre ne usano 6.830. Da gennaio il ciclo riparte.

**Conflitto da risolvere al momento di programmare**: la campagna **39** (email 12, lista grande, 14/12)
è ancora `queued`. Lasciarla significherebbe mandare la 12 alla lista grande **due volte** (14/12 e 26/1).
Va sospesa (irreversibile: da `suspended` non si torna a bozza), ma solo dopo il via di Alex.

## Spazio esclusivo alle staminali (9 dicembre 2026)

Decisione di Alex: da ora si lavora solo sulle staminali. Verificato su Brevo: **nessuna campagna non-staminali è
programmata** (Galleri: 4 inviate, l'ultima il 7/12, e 4 sospese; wellness: 19 bozze senza data; resto: 1 sospesa,
2 bozze "NON USARE"). Le **19 bozze wellness** sono state rinominate con prefisso `[IN PAUSA]` (reversibile: basta
toglierlo) per evitare che qualcuno le programmi dal pannello. L'unica campagna in coda è la **39** (staminali,
email 12 alla lista grande, 14/12): resta il conflitto con la nuova sequenza, da risolvere al momento di programmare.

**La lista si consuma**: le disiscrizioni sono permanenti (Brevo blocca il contatto, non si può più scrivere).
Dal 9/10 a oggi: contatti 4.533 → 4.649 (+116), disiscritti 967 → 1.187 (+220), raggiungibili **3.566 → 3.462**.
Invio del 7/12 (dopo 5 settimane di pausa): 80 disiscrizioni contro 14-27 degli altri.

## Regola: niente in programmazione finché il cliente non approva (9 dicembre 2026)

Alex: *finché il cliente non approva non si programma nulla; se c'è qualcosa in programmazione, va tolto.*
Tolta la campagna **39** (staminali, email 12 alla lista grande, 14/12): Brevo **non permette di riportare a bozza una
campagna programmata** (`400 draft is an invalid status for scheduled campaign`), quindi è stata **sospesa**
(irreversibile). Nessuna perdita: la **72** è la copia identica (oggetto e HTML confrontati), in bozza.
Stato: **nessuna campagna programmata o in invio**; la sequenza nuova 67-72 è tutta in bozza, senza data.
Per annullare una programmazione senza sospenderla serve il pannello Brevo (*Unschedule*), non l'API.

---

# Regola B e email riscritte (9 dicembre 2026)

**Approvazione registrata**: il 9/12 la cliente, sentita da Alex, ha scelto la **regola B** e ha dato l'ok alle bozze
staminali. Alex ha chiesto di rivedere sito ed email di conseguenza e di mandare la prima email oggi, **dopo un test
a alex.cappello@gmail.com**.

**Regola B**: 1° trattamento di una zona $6.000; ogni trattamento successivo **sulla stessa zona** $2.200; una zona
nuova riparte con il proprio primo trattamento a **$6.000 meno il 10% ($5.400)**, poi $2.200 su quella zona.
Esempio del cliente: ginocchio 6.000, poi 2.200; gomito 5.400, poi 2.200.

**Le bozze approvate dicevano il contrario** ("qualsiasi zona", in testo e riquadro prezzi di tutte e sei). Riscritte:
testi di 07, 09 (nuovo oggetto: *A NEW AREA STARTS AT $5,400*), 11 (oggetto ora *WHAT THE TREATMENT ACTUALLY INVOLVES*),
12; nuovo riquadro prezzi in tutte e sei; ricreate le grafiche 07, 09, 11; campagne **67-72** aggiornate (bozze).
Quindi **il cliente ha approvato una versione diversa da quella che partirà**: le anteprime corrette sono in
`newsletter/nov26/anteprime-cliente/`.

**Sito**: già corretto la mattina del 9/12 da un'altra sessione (commit e1e88e5: pagina articolazioni, 6 articoli,
blog automatico, STATO, /progress/). Dice "una zona diversa riparte da $6.000, le offerte si spiegano in
consulenza": **non nomina il −10%**. Le email lo dicono, quindi sito ed email non coincidono: decisione aperta.

**Verificato e non verificato**: nelle 6 email non c'è più "qualsiasi zona" né promesse di scadenza (controllo sul
testo dell'HTML in Brevo). **Non verificato** che ci siano altri articoli del blog con la formulazione vecchia: il mio
controllo (`timeout` inesistente su questo Mac) non è mai partito; l'altra sessione dichiara di averne corretti 6.
Il tab **Nov26 Staminali** del Google Sheet contiene ancora i testi vecchi (non aggiornato).

**Test**: inviato a alex.cappello@gmail.com il test della campagna **67** (email 1/6). Nessuna campagna programmata.

## Via alla prima email (9 dicembre 2026)

**Via di Alex**: dopo aver letto il test, ha chiesto di mandare l'email 1/6 alle **10:00 di Utah di oggi**.
Campagna **67** (*YOU SHOULD NOT HAVE TO CALL TO FIND OUT THE PRICE*) programmata per **mer 9/12 10:00 MST**
(18:00 in Italia), a tutta la lista (liste 2, 3, 4, 6, 7, 8, 11, 12, 13), circa 3.415 destinatari.
Controlli prima di programmare: bozza senza data, $5.400 presente, nessuna frase "qualsiasi zona", liste giuste.
Le altre 5 (68-72) restano **bozze senza data**; in coda c'è solo la 67.

**Aperto (Alex, 9/12)**: opzione A (scrivere anche sul sito il −10% / $5.400) **non applicata**. Alex ha risposto
"sembrerebbe fisso il 10%" ma stamattina un'altra sessione aveva deciso che sul sito non si nominano sconti né
percentuali. Tocca 14 punti: pagina articolazioni (2), 7 articoli del blog (13 frasi), regole del blog, STATO,
/progress/. In attesa di conferma scritta del cliente (il 10% è fisso? va scritto sul sito?) e del "procedi" di Alex.
Finché non si decide, **sito** ("una zona diversa riparte da $6.000, offerte in consulenza") ed **email** ($5.400)
non si contraddicono ma non coincidono.

## Sequenza programmata (9 dicembre 2026)

**Via di Alex**: "Inizia a programmare già tutte le mail." Programmate le campagne 68-72, sempre alle 10:00 di Utah,
a tutta la lista (liste 2,3,4,6,7,8,11,12,13). Calendario (saltata la settimana di Natale/Capodanno):
1/6 id67 mer 9/12 · 2/6 id68 mar 15/12 · 3/6 id69 mar 22/12 · 4/6 id70 mar 5/1 · 5/6 id71 mar 12/1 · 6/6 id72 mar 19/1.
**Rischio**: il piano Brevo scade il 4/1/2027 (16.657 crediti, circa 3.415 per invio). Le prime tre ci stanno; 70, 71, 72
partono dopo la scadenza e vanno solo se il piano si rinnova (a novembre la disdetta ha sospeso le campagne, e una
sospesa non si riattiva: andrebbe ricreata con `create-whole-list.mjs`). Da controllare prima del 4/1.
**Da fare**: guardare le disiscrizioni dopo la prima email prima di lasciar partire la seconda.
