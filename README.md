# Woods Hunter — Sito vetrina

Sito one-page per **Woods Hunter — Selezione di Tartufi di Sicilia**.
HTML/CSS/JS statico, nessuna dipendenza da installare: si apre e funziona.

---

## Struttura

```
woods-hunter/
├── index.html                  pagina unica (tutte le sezioni)
├── assets/
│   ├── css/style.css           stile completo + responsive
│   ├── js/products.js          ← DATI PRODOTTI (unico file da aggiornare)
│   ├── js/main.js              catalogo, filtri, modale, calendario
│   └── img/
│       ├── logo-marchio.svg    marchio (solo cane) — estratto da "wh logo.pdf"
│       ├── logo-completo.svg   lockup cane + WOODS HUNTER®
│       ├── favicon.svg
│       ├── bosco-hero.jpg      sfondo hero
│       ├── bosco-texture.jpg
│       └── products/           13 foto prodotto dallo shop
```

## Logo

Il marchio è il **vettoriale originale del cliente**, estratto da `wh logo.pdf`.
Non è un ridisegno. È inline in `index.html` come `<symbol id="dog">` così da poter
essere colorato via CSS (crema nell'header, oro nel footer, marrone nei segnaposto).

Se il logo cambia, va sostituito in due punti: il `<symbol>` in `index.html`
e i file `assets/img/logo-*.svg`.

## Come aggiornare prezzi e prodotti

Tutto in **`assets/js/products.js`**:

```js
{
  id: 'aestivum',
  cat: 'freschi',                       // freschi | gourmet | strumenti
  nome: 'Tuber Aestivum',
  sotto: 'Scorzone',
  img: 'assets/img/products/tartufo-scorzone.png',   // oppure null
  raccolta: { da: [5, 15], a: [8, 15] },             // [mese, giorno]
  desc: null,                                        // null = nessuna descrizione
  varianti: [
    { t: '100 gr', p: 45, d: true }                  // taglia, prezzo €, disponibile
  ]
}
```

- `d: false` → la variante appare come "non disp."
- se **nessuna** variante è disponibile → overlay "Non disponibile" + periodo di raccolta
- `img: null` → segnaposto col marchio (nessuna immagine rotta)
- `raccolta` → genera automaticamente **sia** la dicitura sulla scheda prodotto
  **sia** la barra nel calendario stagionale, comprese le frazioni di mese
  (es. il 15 maggio riempie la cella di maggio per il 45,2%, cioè 15 giorni su 31)

---

## Periodi di raccolta

Il cliente ha chiesto che ogni tartufo riporti il periodo di raccolta.

**Fonte usata:** tabella *"1. Calendario raccolta tartufo"* allegata alla
**L.R. Sicilia 29 dicembre 2020 n. 35**, pubblicata nella *Gazzetta Ufficiale
della Regione Siciliana del 31/12/2020*. Verificata riga per riga.

> ⚠️ **Non usare la legge nazionale 752/1985.** I suoi periodi (es. aestivum
> 1 maggio – 30 novembre, borchii 15 gennaio – 30 aprile) sono **diversi** e in
> Sicilia sono superati dal calendario regionale, che la legge nazionale stessa
> autorizza le regioni a modificare. Usare i periodi nazionali su un sito
> siciliano sarebbe un errore.

| Specie | Nome commerciale | Periodo |
|---|---|---|
| Tuber aestivum | Scorzone | 15 maggio – 15 agosto |
| Tuber magnatum Pico | Bianco pregiato | 1 ottobre – 20 gennaio |
| Tuber uncinatum | Uncinato | 1 ottobre – 31 gennaio |
| Tuber mesentericum | Nero di Bagnoli | 1 novembre – 31 marzo |
| Tuber melanosporum | Nero pregiato | 1 novembre – 31 marzo |
| Tuber brumale | Nero d'inverno | 1 novembre – 15 aprile |
| Tuber borchii | Bianchetto | 15 dicembre – 15 aprile |

Il periodo compare **sulla scheda di ogni tartufo fresco** (non nascosto nella
modale) e la scheda si evidenzia da sola quando la specie è *in stagione oggi*.

> Nota: conserve, condimenti e strumenti **non hanno** periodo di raccolta —
> sono prodotti trasformati o utensili. Il periodo è quindi presente sui 7
> tartufi freschi. Se il cliente vuole indicare anche da quale tartufo deriva
> ogni conserva, serve che ce lo dica: non è deducibile dallo shop.

### Blocco automatico della vendita fuori periodo

La L. 752/1985 art. 6 stabilisce: *"È comunque vietata ogni forma di commercio
delle varie specie di tartufo fresco nei periodi in cui non è consentita la
raccolta."*

Il sito applica la regola da solo: un **tartufo fresco fuori dal proprio periodo
non viene mai proposto in acquisto**, anche se nei dati risulta disponibile.
La scheda mostra "Fuori periodo" con le date, e il pulsante diventa
"Avvisami a inizio stagione" (email) invece di rimandare allo shop.

> ⚠️ **Da segnalare al cliente:** sul suo Shopify, alla data dell'11 agosto 2026,
> risultavano in vendita **Bianchetto, Uncinato e Nero di Bagnoli**, tutti e tre
> fuori dal periodo consentito in Sicilia. Sul sito nuovo sono automaticamente
> bloccati, ma **lo Shopify va sistemato**, perché è lì che avviene la vendita.
> Se quei prodotti sono in realtà conservati (e non freschi), vanno spostati
> nella categoria `gourmet`, dove il vincolo non si applica.

Il comportamento si aggiorna da solo ogni giorno: non serve manutenzione.

---

## Contenuti: cosa viene dal cliente e cosa no

**Dal cliente (verbatim dallo shop):** tutti i 20 prodotti, nomi, taglie, prezzi,
disponibilità, e le descrizioni di olio, miele, affettato, trito, grattugia,
spazzola e i due affettatartufi.

**Volutamente vuoto:** i prodotti che sullo shop non hanno descrizione
(salse, condimenti, burro e i tartufi freschi) **non hanno testo inventato**.
Le schede mostrano solo dati reali: nome, taglie, prezzi, periodo di raccolta.

**Scritto da me (testi di sito, non di prodotto):** le sezioni "Chi siamo",
"Il Metodo" e i titoli. Sono da rileggere e approvare.
Il numero "7 varietà" è reale (contate dal catalogo). **"100% raccolta manuale"
è un claim approvato dal cliente** e resta in pagina.

---

## ⚠️ Cosa manca ancora per andare online

**Da verificare subito — link potenzialmente sbagliato:**

0. **URL Facebook.** Il cliente ha indicato solo il nome *"Alessio Giuliano"*,
   non un indirizzo. Nel sito ho messo `facebook.com/alessio.giuliano`, che
   risponde HTTP 200 — ma **questo non prova che sia la persona giusta**:
   Facebook risponde 200 anche per il login wall e per omonimi, e "Alessio
   Giuliano" è un nome comune. **Aprire il link e confermarlo prima di
   pubblicare**, altrimenti il sito manda i clienti sul profilo di un estraneo.
   Si corregge in `index.html` (2 occorrenze: sezione contatti e footer).

**Obbligatori per legge (Italia/UE) — senza questi il sito non può essere pubblicato:**

1. **Ragione sociale completa** (denominazione e forma giuridica)
2. **Partita IVA** e, se diversa, codice fiscale
3. **Sede legale** (indirizzo completo)
4. **Privacy policy** (GDPR) — obbligatoria: il sito ha link `mailto:` e rimanda a terzi
5. **Cookie policy + banner** — serve **solo se** si aggiungono Google Analytics,
   Meta Pixel o simili. Allo stato attuale il sito **non usa cookie né tracciamenti**,
   quindi il banner non serve. Da rifare la valutazione se si aggiungono strumenti.
6. **Numero REA / iscrizione Camera di Commercio**, se la ditta è iscritta

**Utili ma non obbligatori:**

7. **Telefono / WhatsApp business** — oggi c'è solo l'email
8. **Dominio**: sulla carta intestata compare `woodshuntersicily.it`.
   Non l'ho collegato perché non ho verificato che sia attivo — da confermare.
9. **Condizioni di vendita e resi**: gestite dallo Shopify, ma converrebbe linkarle
10. **Autorizzazione sanitaria / registrazione OSA** per la vendita di alimenti,
    se da esporre
11. **Foto**: mancano le immagini di salse, condimenti e burro (5 prodotti oggi
    con segnaposto). Servono anche foto del bosco/della cerca per rafforzare
    la sezione "Il Metodo"

---

## Note tecniche

- Font: Google Fonts (Cormorant Garamond + Jost) via CDN — serve connessione.
- Le foto prodotto hanno **fondo bianco**: nelle sezioni scure sono presentate
  dentro una cornice chiara ("vetrina"), non ritagliate.
- Immagini ~8 MB: prima della pubblicazione conviene convertirle in WebP.
- Accessibilità: navigazione da tastiera, `prefers-reduced-motion`, focus visibile.
- Verificato senza overflow orizzontale a 375, 768 e 1366 px.
- **Cache**: CSS e JS sono richiamati con `?v=1.1`. Dopo ogni modifica a
  `products.js` (prezzi, disponibilità) **alzare il numero** in `index.html`
  — es. `?v=1.2` — altrimenti i browser dei clienti continuano a mostrare
  i prezzi vecchi anche per giorni.
- **Logo**: il marchio è un unico `<symbol id="dog">` in `index.html`, richiamato
  12 volte via `<use>`. Il suo `viewBox` ha origine non nulla, mentre gli `<svg>`
  che lo ospitano devono partire da `0 0`: se si sostituisce il logo con un altro
  tracciato, rispettare questa distinzione o il marchio sparisce (viene ritagliato).

## Pubblicazione

Sito statico: si carica così com'è su Netlify, Vercel, GitHub Pages, Altervista
o qualsiasi hosting FTP. Nessuna build.
