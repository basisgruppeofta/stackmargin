# StackMargin — Din Komplette Operationsmanual (`SETUP_GUIDE.md`)

> ## Live Status & Næste Skridt for dig lige nu
> **Aktuel fase:** Fase 0–3 gennemført lokalt (Strategi, arkitektur, `monetization.json` og de første 5 høj-konverterende beregnere er bygget og testet).
> **Bemærk om Git:** `git` var ikke installeret i terminalen under opsætningen, så koden ligger klar lokalt i din projektmappe og skal pushes til GitHub én gang, før automation og Netlify kan køre automatisk.
>
> **Dine 3 konkrete handlinger lige nu:**
> 1. **Opret GitHub-repo & push koden:** Brug GitHub Desktop (eller installer Git) til at uploade mappen `stackmargin` til et nyt privat eller offentligt GitHub-repository.
> 2. **Sæt gratis hosting op på Netlify (5 min):** Forbind dit nye GitHub-repo til Netlify (se trin 3 nedenfor), så siden kommer live på internettet.
> 3. **Indsend `sitemap.xml` til Google Search Console:** Verificer dit Netlify-domæne i Google Search Console, så Google begynder at indeksere dine første 5 beregnere med det samme.

---

## 1. Lokalt vs. Remote (Cloud/Automation)

Du kan køre din AI-udvikler på to måder. Her er den enkle tommelfingerregel:

| Hvornår skal du vælge hvad? | **Lokalt (på din egen PC)** | **Remote / `/automation` (i skyen via GitHub)** |
| :--- | :--- | :--- |
| **Formål** | Opstart, visuelle justeringer, fejlretning, eller når du vil se ændringer med det samme. | Automatisk vækst: bygge nye beregnere, opdatere `sitemap.xml` og lave SEO/CRO-optimeringer, mens du sover. |
| **Kræver din PC er tændt?** | Ja. | Nej — kører i skyen og laver commits direkte til GitHub/Netlify. |
| **Hvornår bruges den?** | Når du vil ændre designet i `style.css` eller teste en ny idé hurtigt. | **Daglig/natlig drift** til at tømme `ROADMAP.md` (1–2 sider pr. kørsel). |

---

## 2. Modelvalg & Token-styring (Hvornår bruges hvilken model?)

For at dine AI-kreditter/tokens rækker længst muligt, skal du ikke bruge den dyreste model til rutinearbejde:

| Opgavetype | Anbefalet Model-tier | Hvorfor? |
| :--- | :--- | :--- |
| **Strategi, arkitektur & svær CRO** (fx ændring af `STRATEGY.md`, nye design-systemer eller konverteringsanalyse ud fra `ANALYTICS.md`) | **High-reasoning / Frontier model** *(fx Gemini Pro eller Claude Sonnet/Opus-niveau)* | Kræver dyb forretningsforståelse og helhedsoverblik over hele kodebasen. |
| **Standard `/automation`-kørsler** (bygge næste 1–2 beregnere ud fra `ROADMAP.md` og eksisterende skabeloner) | **Hurtig / Token-effektiv model** *(fx Gemini Flash eller letvægts kodemodel)* | Skabelonen i `core.js` og `style.css` er allerede fastlagt. En hurtig model sparer op til 70–80% af din daglige kvote. |

### Anbefalet frekvens
- Kør **1 automatisk kørsel pr. nat** (fx kl. 03:00), der bygger **maks. 2 nye sider** (eller laver 1 CRO-optimering + 1 ny side).
- Det holder hvert commit rent, minimerer fejl og sikrer, at du holder dig trygt inden for dine abonnementsgrænser.

---

## 3. Trin-for-trin Launch-tjekliste (Fra kode til live hjemmeside)

### A. Få koden på GitHub
1. Hent og åbn **GitHub Desktop** (hvis du ikke har Git i terminalen).
2. Vælg **File -> Add Local Repository** og vælg mappen `stackmargin`.
3. Hvis den spørger om at oprette et repository, klik **Create a repository** og derefter **Publish repository** til din GitHub-konto.

### B. Forbind GitHub til Netlify (Gratis)
1. Opret en gratis konto på [netlify.com](https://www.netlify.com) og log ind med GitHub.
2. Klik på **Add new site** -> **Import an existing project**.
3. Vælg **Deploy with GitHub** og vælg dit `stackmargin`-repository.
4. Lad **Build command** være tom, og sæt **Publish directory** til `.` (eller lad den stå på standard, da `netlify.toml` allerede håndterer dette).
5. Klik **Deploy site**. Efter ~15 sekunder er din side live på en `.netlify.app`-adresse!
6. *(Valgfrit)* Under **Site configuration -> Domain management** kan du ændre navnet (fx til `stackmargin.netlify.app`) eller tilkoble dit eget `.com`-domæne.
   - *Vigtigt hvis du vælger eget domæne:* Bed AI'en om at erstatte `https://stackmargin.netlify.app` med dit nye domæne i `config/monetization.json`, `robots.txt`, `sitemap.xml` og HTML-filernes canonical-tags.

### C. Tilmeld Google Search Console & indsend `sitemap.xml`
1. Gå til [search.google.com/search-console](https://search.google.com/search-console).
2. Klik **Add property** -> vælg **URL prefix** og indtast din live Netlify-adresse (fx `https://stackmargin.netlify.app/`).
3. Verificer ejerskab via **HTML tag**-metoden (kopier meta-tagget og bed AI'en om at sætte det ind i `<head>` på `/index.html`, eller brug DNS-verifikation hvis du har eget domæne).
4. Når siden er verificeret, gå til **Sitemaps** i venstre menu, skriv `sitemap.xml` og klik **Submit**.

---

## 4. Indtjening & Affiliate-opsætning

Strategien i `STRATEGY.md` er bygget omkring globale B2B-, SaaS- og ecommerce-partnere med høje udbetalinger eller løbende provisioner (USD/EUR).

### Udvalgte programmer du bør ansøge om
1. **Wise Business** (`payment-processors` & `freelance-accounting`) — Høj konvertering på internationale fakturaer og valutaveksling (ofte £50 / $50+ pr. kvalificeret erhvervskunde via Wise Partner / Partnerize).
2. **Shopify Affiliate Program** (`ecommerce-platforms`) — Op til $150 pr. betalt butiksoprettelse (via Impact.com).
3. **FreshBooks** & **Xero** (`freelance-accounting`) — Faste CPA-udbetalinger eller løbende % via ShareASale / Impact.
4. **Helcim** (`payment-processors`) — Høj-volumen kortindløser til amerikanske/canadiske virksomheder.
5. **Hostinger** (`ecommerce-platforms`) — 40%–60% provision på hosting til WooCommerce-butikker.
6. **Kit (ConvertKit)** & **ActiveCampaign** (`email-marketing`) — 20%–30% løbende månedlig provision (bruges i de næste værktøjer i `ROADMAP.md`).

### Sådan indsætter du dine rigtige affiliate-links
Når du er godkendt hos en partner, skal du **kun** rette ét sted: `/config/monetization.json`.
Åbn filen, find `"url"` under den relevante udbyder, og erstat placeholder-linket:

```json
        {
          "id": "wise-business",
          "name": "Wise Business",
          "badge": "Lowest FX & Wire Fees",
          "isWinner": true,
          "tagline": "Mid-market exchange rate with local bank details in 9+ currencies.",
          "pricingSummary": "0% incoming local transfers; ~0.33%–0.6% FX conversion",
          "bestFor": "International invoices, B2B retainers & multi-currency payouts",
          "ctaLabel": "Explore Wise Business",
          "url": "https://DIT-RIGTIGE-AFFILIATE-LINK-HER",
          "rel": "sponsored noopener noreferrer"
        }
```
Så snart du gemmer og pusher til GitHub, opdateres alle beregnere på hele hjemmesiden automatisk!

---

## 5. Sådan styrer du den fremover (Copy-paste prompts)

### A. Prompt til automatiske natlige kørsler (`/automation`)
Brug denne korte prompt med en **hurtig/token-effektiv model**:

```text
Execute the Continuous Scaling Engine loop:
1. Read ANALYTICS.md first. If new GSC or conversion data exists since the last commit, run 1 focused CRO/SEO optimization pass on the top-performing page(s).
2. Read ROADMAP.md, pick the next 2 unbuilt items (or 1 if you did a CRO pass), and build them to Phase 2 standards (unique SEO meta tags, SoftwareApplication + FAQPage JSON-LD, instant JS calculator with edge-case guards, dynamic monetization CTA from /config/monetization.json, formulas, and related tools).
3. Check off completed items in ROADMAP.md, add them to TOOLS_REGISTRY in /assets/js/core.js, update /index.html and /sitemap.xml.
4. If fewer than 5 unbuilt items remain in ROADMAP.md, replenish with 15–20 Stage 2/3/4 pages aligned with STRATEGY.md.
5. Update "Live Status & Næste Skridt" in SETUP_GUIDE.md if a major milestone was reached. Commit cleanly.
```

### B. Månedlig opdatering af `ANALYTICS.md` (Copy-paste skabelon)
En gang om måneden kigger du i Google Search Console og indsætter dette nederst i `ANALYTICS.md` under `## Monthly Snapshots`:

```markdown
## [Måned ÅÅÅÅ]
- **Total GSC Impressions:** 1.240
- **Total GSC Clicks:** 48
- **Affiliate Clicks / Conversions:** 12 clicks / $0 earned
- **Top 3 Pages by Impressions:**
  1. `/payment-fee-calculator/` — 780 impressions, 31 clicks (Avg Pos: 14.2)
  2. `/ecommerce-profit-margin-calculator/` — 310 impressions, 12 clicks (Avg Pos: 18.5)
  3. `/freelance-rate-calculator/` — 150 impressions, 5 clicks (Avg Pos: 22.1)
- **Owner Notes / Observations:** Payment fee calculator får trafik, men få klik på Wise Business CTA'en.
```
Når du har gemt filen, vil den næste AI-kørsel automatisk læse dine tal og optimere vinder-siderne først!
