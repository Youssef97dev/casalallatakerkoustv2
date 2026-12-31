# Casa Lalla Takerkoust — Google Search Console Analysis, Technical SEO/GEO Audit & 28-Day Growth Plan

**Prepared:** December 31, 2026  
**Property:** `https://casalallatakerkoust.com/` (Next.js 16 static export on Cloudflare / Vercel)  
**Data Analyzed:** Google Search Console Web Search export (`search/` folder: Sept 30 – Dec 29, 2026 — 91 days), full Next.js repository (`src/`, `public/`), live HTTP header & SSR HTML spot-checks, and bounded live web checks.  

---

## 1. Scope, Evidence, Limits & Executive Summary

### Scope & Evidence Available
- **Search Console Exports (Web search, 2026-09-30 to 2026-12-29):** `Graphique.csv` (91 daily rows), `Pages.csv` (59 URLs), `Requêtes.csv` (517 queries), `Pays.csv` (148 countries), `Appareils.csv` (3 device classes), `Apparence dans les résultats de recherche.csv`, `Filtres.csv`.
- **Repository & Git History:** `next.config.mjs`, `public/robots.txt`, `public/sitemap.xml`, `src/app/layout.js`, core EN/FR page templates, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/data/siteConfig.js`, `src/content/*`, sample blog routes, and recent git commits (`9428a74` Oct 29 redesign through `f2a1e84` Dec 30).
- **Live Server Spot-Checks (Dec 31, 2026):** HTTP status & redirect headers across 17 URLs (`http://`, `https://`, `www`, trailing slashes, `/booking/`, `/reservation/`, `/fr/booking/`, `/fr/reservation/`, `/robots.txt`, `/sitemap.xml`) and raw served HTML inspection across 9 core templates.

### Explicit Limits & Untested Items
- **Not available in export:** GSC Page Indexing report (excluded/not-indexed counts), URL Inspection stored canonicals, Crawl Stats, Core Web Vitals field data (CrUX), Google Business Profile Insights (Maps views, calls, direction clicks), and GA4 conversion data.
- **No ranking guarantees:** Neither Google Search positions, Google Maps pack placement, nor ChatGPT/Gemini citations can be guaranteed in 28 days. However, fixing confirmed live blockers (404s, hidden SSR navigation, empty HTML menu, broken French titles/lang, entity ambiguity) removes direct friction that is actively suppressing clicks and visibility right now.
- **Knowledge freshness note:** Guidance reflects Google Search documentation through October 2026 (including the **May 7, 2026 discontinuation of Google FAQ rich results**).

### Main Conclusion (The Big Picture)
Casa Lalla Takerkoust already has **strong underlying demand and momentum** — impressions grew **+24% from October to December**, and the last 7 days (Dec 23–29) hit **19.4 clicks/day and 472 impressions/day** (nearly **double** early October). However, the site is leaking high-intent traffic and bookings due to **7 confirmed, fixable engineering & SEO/GEO failures**:

1. **P0 Live Conversion Leak (Introduced Dec 29, 2026):** `/fr/booking/` (**1,645 impressions, Pos 4.21**) and `/reservation/` (**205 impressions, Pos 10.16**) currently return **`HTTP 404 Not Found`** after commit `f6f32f1` deleted them without 301 redirects.
2. **P1 Crawling & Internal Linking Blind Spot:** Your `<Navbar>` hides all links inside an unmounted Headless UI `<Transition>`, and `<Footer>` omits `/rural-hotel/`, `/menu/`, `/private-events/`, and `/gallery/`. Live SSR HTML confirms **0 internal links** from the Homepage to `/rural-hotel/` or `/menu/`.
3. **P1 Invisible Menu Page (Zero HTML Text & No Prices):** `/menu/` and `/fr/menu/` render a client-only PDF canvas (`ssr: false`, `renderTextLayer={false}`) with **0 characters of SSR HTML text** and **0 `<h1>` tags**, and the English page loads `menu-casalalla-anglais-sans-prix.pdf` (**no prices**) while users & AI assistants explicitly search for menu prices.
4. **P1 Broken Title Template & French Language Signals:** Root `src/app/layout.js` appends `| Where the Atlas meets the water` to almost every page (creating **98–116 char truncated titles** and putting an **English tagline on every French page**) and hardcodes `<html lang="en">` on all `/fr/` routes. Result: French pages get **more impressions than English (23,415 vs 21,635)** but **less than half the CTR (1.65% vs 3.79%)**.
5. **P1 Legacy `http://` Split:** `http://casalallatakerkoust.com/` still holds **391 clicks and 5,445 impressions at Position 2.7** (more clicks than `https://` at 341 clicks). Although Cloudflare now 301-redirects `http://` → `https://`, HSTS is missing and external citations/GBP links likely still point to `http://`.
6. **P1 Entity Collision & NAP/Hours Mismatch:** You rank **Pos 9.01** for `casa lalla marrakech` (1,292 imp) and **Pos 6.67** for `casa lalla` (1,029 imp) because Google confuses you with **Riad Casa Lalla** (Marrakech Medina) while your Google Business Profile appears to use the stuffed name **"Casa Lalla Takerkoust Vibe Agafay Desert Aguergour"** (442 branded impressions in GSC) and your website schema says hours are `13:00–17:00` while your copy & booking form advertise `11:00 AM Day Pass` and `7:00–8:00 PM Dinner`.
7. **P1 Content Strategy Imbalance:** 28 blog posts generated only **22 clicks total (1.02% CTR)** over 91 days — the Nov 2026 competitor-comparison wave (`Beldi`, `Fairmont`, `Selman`) brought impressions at Pos 10–20 with near-zero clicks, while **8,000+ impressions of high-intent Lake Takerkoust queries** (`lalla takerkoust`, `restaurant lalla takerkoust`, `hotel lalla takerkoust`, `quad lalla takerkoust`) sit underserved on Page 1–2.

---

## 2. Deep-Dive Google Search Console Data Analysis (Sept 30 – Dec 29, 2026)

### 2.1 Overall Performance & 28-Day Rolling Trends

| Period | Days | Clicks | Clicks/Day | Impressions | Imp/Day | CTR | Weighted Avg Pos |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Full 91-Day Export (Sep 30 – Dec 29)** | 91 | **1,180** | 13.0 | **25,598** | 281.3 | **4.61%** | **8.12** |
| Prior 28d (Oct 7 – Nov 3) | 28 | 415 | 14.8 | 7,314 | 261.2 | 5.67% | 6.72 |
| Previous 28d (Nov 4 – Dec 1) | 28 | 340 | 12.1 | 7,809 | 278.9 | 4.35% | 9.10 |
| **Last 28d (Dec 2 – Dec 29) — Baseline** | **28** | **351** | **12.5** | **9,078** | **324.2** | **3.87%** | **8.60** |
| *Slump Window (Nov 26 – Dec 12)* | *17* | *133* | *7.8* | *4,143* | *243.7* | *3.21%* | *13.53 (peak 19.2)* |
| *Recovery / Holiday Surge (Dec 16 – Dec 29)* | *14* | *228* | *16.3* | *5,617* | *401.2* | *4.06%* | *6.88* |
| *Last 7 Days Run-Rate (Dec 23 – Dec 29)* | *7* | *136* | *19.4* | *3,305* | *472.1* | *4.11%* | *6.82* |

**Key Diagnostic Insight on the Nov 26 – Dec 12 Dip:**
- **Site/Code Observation:** Git history shows a full site redesign on **Oct 29 (`9428a74`)** followed by 16 new blog posts pushed between **Nov 7 and Nov 30**.
- **Search-Engine Observation:** Between Nov 26 and Dec 12, average position jumped from ~6.7 to **13.53** (peaking at **19.2 on Dec 10**) and daily clicks dropped nearly 50% (to 7.8/day), before rebounding strongly from Dec 16 onward.
- **Assessment (Hypothesis — do not assume a penalty):** Two factors likely combined: (1) temporary re-evaluation/re-indexing volatility after the Oct 29 redesign and URL/template shifts, plus (2) mix-shift dilution from newly indexed competitor-comparison blog posts picking up impressions at positions 10–30, compounded by late-November seasonality before the December Marrakech holiday peak.

### 2.2 Branded vs. Non-Branded Dependency (Critical Growth Bottleneck)

| Segment (Named Queries in `Requêtes.csv`) | Queries | Clicks | Share of Attributed Clicks | Impressions | CTR |
|---|---:|---:|---:|---:|---:|
| **Branded** (`casa lalla*`, `casalalla*`, `lalla restaurant*`, etc.) | 29 | **561** | **82.5%** | 5,905 | 9.50% |
| **Non-Branded** (Discovery: Lake, Restaurant, Hotel, Activities, etc.) | 475 | **119** | **17.5%** | **9,082** | **1.31%** |
| *Anonymized / Long-tail (GSC privacy threshold)* | — | *500* | — | *10,611* | *4.71%* |

> **What this means:** Over **82% of your attributed clicks come from people who already know your name**. Meanwhile, **9,082 non-branded impressions only produced 119 clicks (1.31% CTR)**! Unlocking even a modest CTR & ranking lift on non-branded Page 1–2 queries is your biggest lever to grow the next 28 days.

### 2.3 Branded Queries Underperforming (Entity Confusion & Missing Menu/Reviews)

| Query | Impressions | Clicks | CTR | Avg Pos | Confirmed Cause / Opportunity |
|---|---:|---:|---:|---:|---|
| `casa lalla takerkoust` | 1,813 | 431 | 23.77% | 1.48 | Strong #1, but CTR can be lifted from 23.8% → 30%+ by fixing `http://` split & truncated title |
| `casa lalla marrakech` | **1,292** | 21 | **1.63%** | **9.01** | **Entity collision with Riad Casa Lalla (Medina)** |
| `casa lalla` | **1,029** | 24 | **2.33%** | **6.67** | Entity collision with Riad Casa Lalla + weak sitelinks |
| `restaurant casa lalla` | **263** | 1 | **0.38%** | **9.04** | `/restaurant-casa-lalla/` has keyword stuffing, 2 H1s, 112-char title |
| `avis sur casa lalla takerkoust vibe agafay desert aguergour` | **186** | 1 | **0.54%** | **6.97** | **Zero on-site reviews/testimonials section** + stuffed GBP name |
| `casa lalla restaurant` | **172** | 2 | **1.16%** | **8.02** | Weak restaurant landing page |
| `menu de casa lalla takerkoust vibe agafay desert aguergour` | **91** | 7 | 7.69% | 2.09 | Menu page has 0 SSR HTML text & EN menu hides prices |
| `casa lalla restaurant menu` / `casa lalla marrakech menu` / `casa lalla takerkoust menu` | **88** | 5 | 5.68% | 6.6–11.0 | Menu is an unlinked, client-only PDF canvas (`ssr: false`) |
| `casa lalla hotel rural` | 48 | 16 | **33.33%** | 3.75 | Huge intent! `/rural-hotel/` has 0 SSR nav links & 0 Hotel schema |

### 2.4 Non-Branded Query Clusters & "Striking Distance" Page 1–2 Goldmine

| Topic Cluster | Queries | Impressions | Clicks | CTR | Avg Pos | 28-Day Action Lever |
|---|---:|---:|---:|---:|---:|---|
| **1. Lake / Destination General** (`lalla takerkoust`, `lac lalla takerkoust`, `barrage lalla takerkoust`, `takerkoust`) | 39 | **6,092** | 54 | **0.89%** | **10.38** | Build/upgrade ultimate EN+FR Lake Lalla Takerkoust Visitor Guide hub |
| **2. Restaurant + Lake / Barrage / Agafay** (`restaurant lalla takerkoust`, `lalla takerkoust restaurant`, `barrage lalla takerkoust restaurant`, etc.) | 125 | **1,732** | 57 | **3.29%** | **6.23** | **Fastest 28-day win:** Optimize `/restaurant-casa-lalla/` & `/fr/restaurant-casa-lalla/` + homepage titles & GBP |
| **3. Day Pass & Competitor Comparisons** (`beldi country club day pass`, `kasbah d'if`, `fairmont`, `beach club`) | 50 | 295 | 2 | 0.68% | 13.01 | Create a dedicated `/day-pass/` (+ `/fr/day-pass/`) commercial page with clear pricing/inclusions instead of more competitor blogs |
| **4. Hotel / Stay / Rural Hotel** (`lalla takerkoust hotels`, `hotel lalla takerkoust`, `auberge lalla takerkoust`, `casa rural marrakech`) | 30 | **266** | **2** | **0.75%** | **15.20** | Fix SSR nav links to `/rural-hotel/`, add `Hotel` JSON-LD, room rates, specs & FAQ |
| **5. Activities** (`quad lalla takerkoust`, `things to do in lalla takerkoust`, `lac lalla takerkoust activités`, `jet ski`, `piscine`) | 16 | **157** | **2** | **1.27%** | **12.87** | Overhaul `/lalla-takerkoust-activities/` & FR version with durations, prices, combos & clean H1 |
| **6. Menu / Prices / Practical AI Qs** | 23 | 61 | 3 | 4.92% | 13.07 | Publish full HTML Menu (EN + FR) with prices + visible Q&A |
| **7. Weddings & Private Events** | 10 | 14 | 0 | 0.00% | 12.00 | Clean 4 H1s & stuffing on `/private-events/`, add real capacity/packages |

**Top 15 Immediate Striking-Distance Non-Branded Queries (Positions 3–20):**
1. `lalla takerkoust` — **4,381 imp**, 30 clicks, 0.68% CTR, **Pos 10.41** (edge of Page 1!)
2. `restaurant lalla takerkoust` — **427 imp**, 18 clicks, 4.22% CTR, **Pos 3.38** (push to #1–2!)
3. `lalla takerkoust restaurant` — **346 imp**, 21 clicks, 6.07% CTR, **Pos 3.32** (push to #1–2!)
4. `lalla takerkoust marrakech` — **307 imp**, 11 clicks, 3.58% CTR, **Pos 7.76**
5. `takerkoust` — **251 imp**, 0 clicks, **Pos 10.35**
6. `restaurant lac lalla takerkoust` — **212 imp**, 6 clicks, 2.83% CTR, **Pos 3.89**
7. `lac lalla takerkoust` — **205 imp**, 2 clicks, **Pos 12.71**
8. `lalla takerkoust lake` / `lake lalla takerkoust` — **333 imp**, 4 clicks, **Pos 7.99**
9. `lac lalla takerkoust restaurant` — **103 imp**, 1 click, 0.97% CTR, **Pos 7.44**
10. `barrage lalla takerkoust restaurant` / `restaurant barrage lalla takerkoust` — **174 imp**, 4 clicks, **Pos 5.4–7.1**
11. `barrage lalla takerkoust` — **91 imp**, 0 clicks, **Pos 14.11**
12. `lalla takerkoust hotels` / `hotel lalla takerkoust` / `lalla takerkoust hotel` — **140 imp**, 0 clicks, **Pos 11.9–19.9**
13. `quad lalla takerkoust` — **53 imp**, 0 clicks, **Pos 18.85**
14. `auberge lalla takerkoust` — **39 imp**, 0 clicks, **Pos 7.31**
15. `things to do in lalla takerkoust` / `lac lalla takerkoust activités` — **71 imp**, 1 click, **Pos 6.6–9.8**

### 2.5 Hidden GEO Discovery: 44 Real AI / Conversational Queries Already in Your GSC!
Per Google Search documentation, AI Overviews and AI Mode traffic are folded into GSC's Web search totals. Your `Requêtes.csv` contains **44 unmistakable conversational / multi-turn AI follow-up queries** across English, French, Dutch, German, Spanish, Arabic, Portuguese, Slovak, and Thai — proving Casa Lalla is **already appearing in AI conversations**, and revealing the exact unanswered questions causing users to hesitate:

| What AI Users Are Asking (Exact GSC Queries) | Why Your Site Fails to Answer Them Today |
|---|---|
| **Pricing & Day Pass Cost:** `tarif`, `tarif de la carte`, `are the prices reasonable?`, `wat kost een dagpas`, `hotel prijs`, `which is more expensive`, `lager budget` | English menu is literally `sans-prix.pdf` (no prices); Day Pass price and Hotel Rural nightly rates appear nowhere in HTML. |
| **Alcohol & Food:** `do they serve wine and beer`, `meat?`, `ristorante?` | Menu is an unreadable PDF canvas (`ssr: false`); no clear HTML statement on wine list, beer, cocktails, halal/vegetarian options. |
| **Pool, Swimming & Kids:** `mag je er zwemmen` ("can you swim there?"), `piscine lalla takerkoust`, `en voor kinderen` ("and for kids?") | No clear answer distinguishing swimming pool access (yes, heated/pool day pass) vs swimming in the lake, or family/children policy. |
| **Events Capacity & Indoor Seating:** `80 people`, `capacité`, `but indoor` | `private-events` JSON-LD says `maximumAttendeeCapacity: 300`, but visible text gives **zero capacity numbers** (seated vs cocktail, indoor vs terrace). |
| **Access & Location:** `where is this`, `wo ist das`, `je peux y aller à pied`, `40 mn` | Distance/transfer details exist only on `/booking/`, not on the homepage, restaurant, or activities pages. |
| **Booking & Trust:** `comment je peux réserver`, `hoelang bestaat het al?` ("how long has it existed?"), `avis sur casa lalla...` | No brand story/founding year, no on-site guest reviews, and `/fr/booking/` + `/reservation/` are currently 404. |
| **Visuals:** `montrer moi des photos`, `show me pics`, `heb je foto's`, `zeige fotos`, `اعطني صورة لها`, `muestrame foto` | `/gallery/` has 0 SSR links from the homepage and paginated `/gallery/page/2/`, `/page/3/` dilute gallery signals. |

### 2.6 Page, Device, Geography & Search Appearance Diagnostics

- **Top Pages Anomaly (Huge CTR Collapse on Commercial Subpages):**
  - `http://casalallatakerkoust.com/`: **391 clicks**, 5,445 imp, **7.18% CTR**, Pos **2.70** (still out-clicking HTTPS!)
  - `https://casalallatakerkoust.com/`: **341 clicks**, 9,832 imp, **3.47% CTR**, Pos **7.33**
  - `https://casalallatakerkoust.com/fr/`: **278 clicks**, **11,461 imp**, **2.43% CTR**, Pos **7.88**
  - `https://casalallatakerkoust.com/fr/restaurant-casa-lalla/`: **16 clicks**, **3,222 imp**, **0.50% CTR**, Pos **7.52**
  - `https://casalallatakerkoust.com/fr/contact/`: 14 clicks, **1,964 imp**, **0.71% CTR**, Pos **3.90**
  - `https://casalallatakerkoust.com/fr/booking/`: 9 clicks, **1,645 imp**, **0.55% CTR**, Pos **4.21** *(NOW 404!)*
  - `https://casalallatakerkoust.com/fr/private-events/`: **2 clicks**, **1,549 imp**, **0.13% CTR**, Pos **4.26**
  - `https://casalallatakerkoust.com/booking/`: 7 clicks, **1,259 imp**, **0.56% CTR**, Pos **3.08**
  - `https://casalallatakerkoust.com/restaurant-casa-lalla/`: 5 clicks, **1,021 imp**, **0.49% CTR**, Pos **6.69**
  - *Diagnosis:* Very low CTR at Pos 3–4 on `/booking/`, `/fr/booking/`, `/fr/contact/`, `/fr/private-events/` is partly caused by **branded sitelinks** (where Google counts an impression on sitelinks while users click the homepage), **compounded by 100+ character truncated titles, English taglines on French pages, and 404s on `/fr/booking/` & `/reservation/`**.
- **Device Gap (`Appareils.csv`):**
  - Mobile: 808 clicks (68.5%), 18,727 imp, 4.31% CTR, **Pos 7.19**
  - Desktop: 363 clicks (30.8%), 6,747 imp, 5.38% CTR, **Pos 10.76** (**3.57 positions worse on Desktop!** — likely heavier desktop hero assets/carousel/LCP and SERP layout differences on desktop; Core Web Vitals field & lab testing is required).
  - Tablet: 9 clicks, 124 imp, 7.26% CTR, Pos 5.90.
- **Geographic & Language Split (`Pays.csv`):**
  - Core demand is **Morocco (54.7% of clicks)**, **France (18.2%)**, **Belgium (7.5%, 11.0% CTR!)**, **UK (3.5%, 1,242 imp)**, **Italy (2.4%)**, **USA (1.9%, 1,022 imp, weak 2.15% CTR)**, **Netherlands (1.8%, 653 imp)**, **Switzerland (1.8%)**, **Spain (1.6%)**, **Germany (1.5%)**.
  - **Search Appearance (`Apparence dans les résultats de recherche.csv`):** **ZERO rich results reported** (only `Résultats traduits`: 3 clicks, 147 imp, Pos 18.18).

---

## 3. Prioritized Technical, On-Page, Content & GEO Audit

| Priority | Finding / Affected Scope | Direct Evidence & Source | Proposed Fix | Verification | Effort | Confidence |
|---|---|---|---|---|---|---|
| **P0** | **Live `404 Not Found` on retired booking URLs** (`/fr/booking/` & `/reservation/`) | Live `curl -I` Dec 31: both return `HTTP/1.1 404 Not Found`. GSC `Pages.csv`: `/fr/booking/` = 1,645 imp / 9 clicks (Pos 4.21); `/reservation/` = 205 imp / 2 clicks (Pos 10.16). Caused by commit `f6f32f1` (Dec 29) deleting both routes without redirects. | Add server-level **301 Permanent Redirects** in Cloudflare Redirect Rules (and/or host config): `/fr/booking*` → `https://casalallatakerkoust.com/fr/reservation/` and `/reservation*` → `https://casalallatakerkoust.com/booking/`. | `curl -sI` returns `301` with exact final `200 OK` target; check GSC Page Indexing after recrawl. | 15 min | **Confirmed** |
| **P0** | **Legacy `http://` URL still captures #1 traffic share & splits signals** | GSC `Pages.csv`: `http://casalallatakerkoust.com/` = **391 clicks, 5,445 imp (Pos 2.7)** vs `https://` = 341 clicks, 9,832 imp (Pos 7.33). Live `curl -I` shows `301 → https://` exists now, but **no `Strict-Transport-Security` (HSTS) header** is served. | 1) Enable **Always Use HTTPS** + **HSTS** (`max-age=31536000; includeSubDomains`) in Cloudflare. 2) Audit & update website URL on Google Business Profile, TripAdvisor, Instagram, and directories to exact `https://casalallatakerkoust.com/`. 3) Inspect `http://` in GSC URL Inspection to verify HTTPS canonical selection. | `curl -sI https://casalallatakerkoust.com/` shows `strict-transport-security`; GSC `http://` impressions decline toward 0 over 2–4 weeks as `https://` absorbs clicks. | 30 min | **Confirmed** |
| **P1** | **Primary navigation links are missing from SSR HTML (Crawl Graph Break)** | Live HTML check of `/` and `/restaurant-casa-lalla/`: **0 `<a href="/rural-hotel">` and 0 `<a href="/menu">` links in initial HTML!** Cause: `src/components/Navbar.jsx` wraps nav inside Headless UI `<Transition show={isOpen}>` (unmounted when closed), and `src/components/Footer.jsx` only links to 5 routes. | 1) Render a crawlable desktop `<nav>` (always in DOM, never unmounted by `<Transition>`) on all pages. 2) Expand `Footer.jsx` and `home.*.js` footer to link to **all core pages** (`/restaurant-casa-lalla/`, `/rural-hotel/`, `/menu/`, `/private-events/`, `/lalla-takerkoust-activities/`, `/gallery/`, `/blog/`, `/booking/` or `/fr/reservation/`, `/contact/`) using **trailing slashes** so internal links never hit a 301 hop. 3) Fix dead `href="#"` EN switcher & wrong `"Pure house on the lake"` alt text in `Navbar.jsx:196-205`. | `curl -s https://casalallatakerkoust.com/` contains `<a href="/rural-hotel/">`, `<a href="/menu/">`, `<a href="/gallery/">`, `<a href="/private-events/">`. | 2–3 hrs | **Confirmed** |
| **P1** | **Menu pages (`/menu/`, `/fr/menu/`) have ZERO SSR HTML text, ZERO `<h1>`, no nav/footer, and English menu hides prices** | Live HTML check of `/menu/`: `Menu visible SSR text length: 0`, `H1s=0`. Cause: `src/app/menu/components/PdfClient.jsx` loads `react-pdf` with `{ ssr: false }` and `Menu.jsx` sets `renderTextLayer={false}`. `src/app/menu/page.jsx:64` serves `menu-casalalla-anglais-sans-prix.pdf` even though `public/menu/menu-casalalla-anglais.pdf` exists. | Rebuild `/menu/` and `/fr/menu/` as **full Server-Rendered HTML menu pages** (with Navbar, Footer, single `<h1>`, structured sections: Starters, Moroccan Classics, Mediterranean Mains, Grills, Desserts, Wine/Beer/Cocktails, Day Pass prices, dietary tags like Halal/Vegetarian, **transparent MAD prices** matching reality) + keep a "Download PDF Menu" button + add valid `Menu` / `MenuSection` / `MenuItem` JSON-LD. Add `X-Robots-Tag: noindex` on the raw `.pdf` files so `/menu/` (not the PDF) ranks. | `curl -s https://casalallatakerkoust.com/menu/` contains `<h1>`, full dish names, MAD prices, and valid JSON-LD; Rich Results / Schema Validator passes. | 4–6 hrs | **Confirmed** |
| **P1** | **Global title template causes 98–116 char truncation & appends English tagline to every French page** | `src/app/layout.js:104` sets `template: "%s \| Where the Atlas meets the water"`. Live HTML confirms `/fr/` title = 104 chars ending in `\| Where the Atlas meets the water`; `/fr/menu/` = 98 chars; `/private-events/` = 114 chars; `/restaurant-casa-lalla/` = 112 chars. | Remove `template` from `src/app/layout.js` (or set `title: "Casa Lalla Takerkoust"` without a forced English suffix) and define clean, unique, **50–62 char** page titles in each route's `metadata` (see Section 4A table). Also remove the global spammy `keywords` array (`"alchool medina marrakech"`, etc.) from `src/app/layout.js:108-113`. | Live HTML `<title>` on all EN & FR pages is 50–65 chars, matches page language, and `<meta name="keywords">` with `"alchool medina marrakech"` is gone. | 1–2 hrs | **Confirmed** |
| **P1** | **All French pages (`/fr/*`) serve `<html lang="en">` in initial HTML** | `src/app/layout.js:154` hardcodes `<html lang="en">` and there is no `src/app/fr/layout.js`. Live HTML confirms `/fr/`, `/fr/menu/`, `/fr/reservation/` all serve `<html lang="en">`. | Restructure with Next.js route groups `src/app/(en)/layout.js` (`<html lang="en">`) and `src/app/(fr)/fr/layout.js` (`<html lang="fr">`) so static HTML outputs the true `lang` attribute at build time without JS mutation hacks. | `curl -s https://casalallatakerkoust.com/fr/` and `/fr/restaurant-casa-lalla/` return `<html lang="fr"...>` in raw HTML. | 2 hrs | **Confirmed** |
| **P1** | **Multiple `<h1>` tags, keyword stuffing & typos on core commercial pages** | Live HTML: `/private-events/` has **4 `<h1>` tags**; `/restaurant-casa-lalla/` and `/lalla-takerkoust-activities/` each have **2 `<h1>` tags**. Code: `restaurant-casa-lalla/components/Content.jsx` contains `"Marrakech best of restaurants"`, `"top Morrocan restaurants"`, French `"restaurants marocain marrakech"` inside English copy; `fr/restaurant-casa-lalla/components/Content.jsx` has `"d'un restaurants marocain Marrakech"`; `private-events/components/Content.jsx` has broken CSS class `text-casa-blackblack` and heavy bolded keyword stuffing. | 1) Enforce **exactly 1 `<h1>` per page** (keep Hero `<h1>`, convert body `<h1>`s to `<h2>`). 2) Rewrite EN & FR copy on Restaurant, Private Events, and Activities pages to be natural, authoritative, and **fact-dense** (exact driving time 35–40 min via Route d'Amizmiz/R212, exact event capacities indoor vs terrace, signature dishes, wine/cocktail bar, pool/day pass details, parking/transfers). | `curl -s` shows `H1s=1` across all core pages; spell/copy QA confirms zero typos or mixed-language keyword stuffing. | 4–6 hrs | **Confirmed** |
| **P1** | **Entity, NAP & Operating Hours contradictions across Website, Schema & Google Maps** | `siteConfig.js` & JSON-LD say `13:00–17:00` (4 hrs/day), while `home.en.js` advertises `"romantic sunset dinner"` and `booking.js` offers `11:00 AM` Day Pass & `19:00 / 20:00 Dinner`. Schema addresses conflict (`Barrage Lalla Takerkoust, Marrakech` vs `Lac Lalla Takerkoust, Lalla Takerkoust` vs `Route d'Amizmiz`). GSC shows GBP name `"Casa Lalla Takerkoust Vibe Agafay Desert Aguergour"` (442 imp). `siteConfig.js:52-58` still has `[Placeholder]` legal text. | 1) Establish **one verified source of truth** in `siteConfig.js` for exact opening hours (e.g., if open 11:00–19:00 or lunch 12:30–17:30 + dinner by reservation, state it accurately everywhere — do not fabricate!). 2) Standardize NAP & geo coordinates across all JSON-LD blocks (`@id: "https://casalallatakerkoust.com/#organization"`). 3) Align GBP name to clean official brand (**"Casa Lalla Takerkoust"** — or at most `"Casa Lalla Takerkoust - Restaurant & Hôtel Rural"` only if matching signage/branding, following Google's GBP naming guidelines). 4) Replace `[Placeholder]` legal fields in `siteConfig.js`. | Validate every page's JSON-LD in Schema.org Validator & Rich Results Test; confirm 100% NAP + hours parity between website, GBP, and TripAdvisor. | 2–3 hrs | **Confirmed** |
| **P2** | **Missing & Duplicated Structured Data (`Hotel` missing, duplicate JSON-LD on subpages, zero rich results)** | Live HTML: `/rural-hotel/` has **0 JSON-LD**; `/restaurant-casa-lalla/`, `/lalla-takerkoust-activities/`, `/private-events/`, `/menu/` each output **2 JSON-LD scripts** (check for redundant/conflicting entity IDs). GSC `Apparence`: **0 rich results**. `private-events` JSON-LD declares `maximumAttendeeCapacity: 300` not stated in visible page text (violates visible-content consistency). | 1) Add `Hotel` / `LodgingBusiness` JSON-LD on `/rural-hotel/` & `/fr/rural-hotel/` (9 rooms, pool, complimentary breakfast, check-in/out times, price range, geo, `BreadcrumbList`). 2) Add `BreadcrumbList` consistently across all non-home pages. 3) Add visible capacity numbers on `/private-events/` matching JSON-LD. 4) Use a unified `@graph` with consistent `@id` linking `Restaurant`, `LodgingBusiness`, `EventVenue`, and `Organization`. *(Note: Do NOT rely on `FAQPage` schema for Google FAQ rich snippets — retired May 2026 — though visible Q&As + schema remain helpful for users & AI parsers.)* | Schema Validator & Google Rich Results Test pass with 0 errors and visible-content parity on all templates. | 3–4 hrs | **Confirmed** |
| **P2** | **Orphaned duplicate `/experience/` page with broken non-reciprocal `hreflang` + missing blog URL in sitemap** | `src/app/experience/page.jsx` is live (`200 OK`) and points `hreflang="fr"` → `/fr/lalla-takerkoust-activities/`, which points back to `/lalla-takerkoust-activities/` (not `/experience/`). Also `src/app/blog/casa-lalla-takerkoust-marrakech-wedding/` is live (`200 OK`, gets GSC clicks) but **missing from `public/sitemap.xml`**. Paginated `/gallery/page/2/` and `/page/3/` appear in GSC. | 1) 301-redirect `/experience/` → `/lalla-takerkoust-activities/` (or remove route + redirect in Cloudflare) to eliminate cannibalization & broken hreflang. 2) Automate `sitemap.xml` generation (Next.js `sitemap.js` or build script) so all valid canonical EN/FR pages and blogs (including `casa-lalla-takerkoust-marrakech-wedding`) are included with reciprocal hreflang and accurate `lastmod`. 3) Add clean `BreadcrumbList` & ensure gallery pagination is intentional or consolidated. | Fetch live `sitemap.xml`, verify 100% `200 OK` canonical URLs and reciprocal `hreflang` pairs; `curl -I /experience/` returns `301`. | 2 hrs | **Confirmed** |
| **P2** | **Desktop ranking lag (Pos 10.76 vs Mobile 7.19) & unoptimized image delivery** | GSC `Appareils.csv`: Desktop avg pos is **3.57 positions worse** than Mobile. `next.config.mjs` sets `images: { unoptimized: true }` (required for static export), homepage loads 7-slide hero carousel + Spotify iframe + Instagram grid (`home.en.js`). | Run PageSpeed Insights / Lighthouse on Mobile & Desktop for `/`, `/fr/`, `/restaurant-casa-lalla/`, `/rural-hotel/`. Compress & serve responsive `<picture>` / pre-sized `.webp` assets, add `fetchpriority="high"` on LCP hero image only, lazy-load slides 2–7 and Spotify iframe (`loading="lazy"` / click-to-load facade). | PSI / Lighthouse Desktop & Mobile LCP < 2.5s, CLS < 0.1, INP < 200ms (record before/after scores). | 3–4 hrs | **High** (CWV lab/field untested yet) |
| **P2** | **Missing French versions for 6 top English blog posts + no dedicated Day Pass landing page** | `public/sitemap.xml` shows 6 EN blog posts (including your #1 blog `lalla-takerkoust-day-trip-guide...` with 9 clicks / 447 imp and `marrakech-beach-clubs...` with 406 imp) have **no French equivalent**, despite France + Morocco + Belgium driving ~80% of traffic! | 1) Create dedicated commercial **`/day-pass/` & `/fr/day-pass/`** pages (targeting `day pass lalla takerkoust`, `day pass marrakech piscine lac`, `wat kost een dagpas`, `piscine lalla takerkoust`). 2) Publish high-value French counterpart for your #1 destination guide: `/fr/blog/guide-excursion-lac-lalla-takerkoust-marrakech/` targeting `lac lalla takerkoust` (205 imp), `barrage lalla takerkoust` (91 imp), `lalla takerkoust` (4,381 imp). | New URLs return `200 OK`, self-canonicalize, have reciprocal EN/FR hreflang, and appear in `sitemap.xml` & internal nav/footer/blog hub. | 1–2 days | **Confirmed** |
| **P3** | **Newsletter form in `Footer.jsx` is a dummy no-op (`onSubmit={(e) => e.preventDefault()}`)** | `src/components/Footer.jsx:186` prevents default and does nothing — zero capture, poor UX. | Wire to a real mailing list (Brevo/Mailchimp/Resend) or remove until ready so guests aren't ignored. | Submitting email returns visible confirmation & stores contact. | 1 hr | **Confirmed** |

---

## 4. Channel-Specific First-Page Playbooks

### 4A. Google Search (Organic) — Capturing Page 1 & Boosting CTR in 28 Days

#### 1. Immediate Title & Meta Description Overhaul (Fix Truncation & FR CTR)
Remove `template: "%s | Where the Atlas meets the water"` from `src/app/layout.js` and deploy clean, intent-matched titles (50–62 chars) & benefit-driven descriptions:

| URL | Current Live Title (Problem) | Recommended New `<title>` (52–62 chars) | Recommended Meta Description |
|---|---|---|---|
| `/` | 73c (ok, slightly long) | `Casa Lalla Takerkoust \| Lake Restaurant, Pool & Hotel` | `Lakeside Moroccan-Mediterranean restaurant, pool day pass & 9-room rural hotel at Lake Lalla Takerkoust, 35 min from Marrakech. Menu, prices & direct booking.` |
| `/fr/` | **104c + English suffix!** | `Casa Lalla Takerkoust \| Restaurant, Piscine & Hôtel au Lac` | `Restaurant au bord du lac Lalla Takerkoust (35 min de Marrakech), day pass piscine, hôtel rural 9 chambres et activités Agafay. Carte, tarifs et réservation.` |
| `/restaurant-casa-lalla/` | **112c!** | `Restaurant Lalla Takerkoust \| Casa Lalla Lakefront Dining` | `Dine overlooking Lake Lalla Takerkoust & the Atlas Mountains. Refined Moroccan & Mediterranean cuisine, wine & sunset cocktails 35 min from Marrakech. Book now.` |
| `/fr/restaurant-casa-lalla/` | **116c + English suffix!** | `Restaurant Lac Lalla Takerkoust \| Casa Lalla Marrakech` | `Déjeuner panoramique face au lac et barrage Lalla Takerkoust. Cuisine marocaine et méditerranéenne, vins, cocktails et coucher de soleil près de Marrakech.` |
| `/menu/` | **107c + 0 HTML text!** | `Casa Lalla Takerkoust Menu & Prices \| Lake Restaurant` | `View the full Casa Lalla Takerkoust menu with MAD prices: Moroccan tagines, pastilla, grilled fish, salads, wine, cocktails & pool day pass near Marrakech.` |
| `/fr/menu/` | **98c + English suffix!** | `Carte & Tarifs \| Restaurant Casa Lalla Takerkoust` | `Consultez la carte et les prix du restaurant Casa Lalla Takerkoust : cuisine marocaine, grillades, poissons frais, vins, cocktails et formule day pass piscine.` |
| `/rural-hotel/` | **105c + 0 schema!** | `Lalla Takerkoust Hotel \| Casa Lalla 9-Room Rural Lodge` | `Boutique 9-room rural hotel overlooking Lake Lalla Takerkoust & the Atlas Mountains. Pool, breakfast included & restaurant access, 35 min from Marrakech.` |
| `/fr/rural-hotel/` | **98c + English suffix!** | `Hôtel Lalla Takerkoust \| Casa Lalla Hôtel Rural & Piscine` | `Séjournez dans notre hôtel rural de 9 chambres au lac Lalla Takerkoust près de Marrakech. Piscine, petit-déjeuner inclus et vue panoramique sur l’Atlas.` |
| `/lalla-takerkoust-activities/` | **114c!** | `Things to Do in Lalla Takerkoust \| Quad, Jet Ski & Pool` | `Plan your Lake Lalla Takerkoust day trip: Agafay quad & buggy tours, lake jet ski, horseback riding & lakeside lunch at Casa Lalla, 35 min from Marrakech.` |
| `/fr/lalla-takerkoust-activities/` | **116c + English suffix!** | `Activités Lac Lalla Takerkoust \| Quad, Jet Ski & Excursions` | `Toutes les activités au lac Lalla Takerkoust et désert d’Agafay : quad, buggy, jet-ski, balade à cheval et déjeuner panoramique à Casa Lalla près de Marrakech.` |
| `/private-events/` | **114c + 4 H1s!** | `Marrakech Lakeside Wedding Venue \| Casa Lalla Takerkoust` | `Host destination weddings, birthdays & retreats for up to [X] guests overlooking Lake Lalla Takerkoust & the Atlas Mountains. Custom menus & full privatization.` |
| `/fr/private-events/` | **107c + English suffix!** | `Mariage & Événement Privé Marrakech \| Casa Lalla Takerkoust` | `Privatisez Casa Lalla au bord du lac Lalla Takerkoust pour votre mariage, anniversaire ou séminaire près de Marrakech. Capacité, menus sur mesure et devis.` |

#### 2. Push Striking-Distance Queries to Top 3
- **`restaurant lalla takerkoust` (Pos 3.38, 427 imp) & `lalla takerkoust restaurant` (Pos 3.32, 346 imp) & `barrage lalla takerkoust restaurant` (Pos 5.4, 92 imp):**
  - Upgrade `/restaurant-casa-lalla/` and `/fr/restaurant-casa-lalla/` with: clean 1 `<h1>`, natural mentions of **"Barrage Lalla Takerkoust"** & **"Lac Lalla Takerkoust"**, a featured preview of 6–8 signature dishes with prices linking directly to `/menu/`, real embedded/curated guest reviews, exact driving directions from Marrakech (35–40 min via Route d'Amizmiz / R212), and a visible Q&A block.
- **`lalla takerkoust` (Pos 10.41, 4,381 imp) & `lac lalla takerkoust` (Pos 12.71, 205 imp) & `barrage lalla takerkoust` (Pos 14.11, 91 imp):**
  - You are **1 spot away from Page 1** for a 4,381-impression head term! Strengthen your existing top blog post (`/blog/lalla-takerkoust-day-trip-guide-lake-views-agafay-vibes-mediterranean-dining/`) into the **definitive, genuinely useful 2027 Lake Lalla Takerkoust Visitor Guide** (covering water levels/best seasons, how to get there from Marrakech by taxi/car, map, water sports, Agafay desert proximity, where to eat & stay) AND publish a dedicated French version (`/fr/blog/guide-lac-barrage-lalla-takerkoust-marrakech/`). Internally link to this guide from the homepage, activities page, and restaurant page!
- **`casa lalla marrakech` (Pos 9.01, 1,292 imp) — Disambiguate from Riad Casa Lalla:**
  - Add a subtle, factual clarity line in your Homepage/Contact/FAQ ("*Looking for Casa Lalla Takerkoust? We are the lakefront restaurant, pool club, and 9-room rural hotel at Barrage Lalla Takerkoust, 35 minutes south of Marrakech — distinct from Riad Casa Lalla in the Medina.*"). This directly helps Google's entity graph AND AI models stop confusing the two properties!
- **Stop Publishing Thin Competitor-Comparison Blogs for Now:**
  - Shift editorial energy away from `Fairmont / Beldi / Selman vs Casa Lalla` posts (which earned ~0 clicks) and invest in **commercial & destination intent**:
    1. Dedicated `/day-pass/` & `/fr/day-pass/` commercial page (pricing, sunbeds, towel, pool access, lunch formula, family policy).
    2. Full HTML `/menu/` & `/fr/menu/` with prices & dietary tags.
    3. French Lake Lalla Takerkoust & Barrage Visitor Guide.
    4. Verified on-site **Reviews / Guest Stories** block on Homepage, Restaurant, and Rural Hotel pages (capturing the 186 imp for `avis sur casa lalla...`).

---

### 4B. Google Maps / Local Pack — Appearing in the Top 3 Map Results

Google Maps ranking is driven primarily by **Relevance, Distance, and Prominence** — and your GSC data uncovered **two specific local-pack issues** you can fix this month:

1. **Fix Your Google Business Profile (GBP) Name & Entity Alignment:**
   - **Evidence:** GSC shows 442 impressions for `"casa lalla takerkoust vibe agafay desert aguergour"`, `"avis sur casa lalla takerkoust vibe agafay desert aguergour"`, and `"menu de casa lalla takerkoust vibe agafay desert aguergour"`.
   - **Problem:** Stuffing `"Vibe Agafay Desert Aguergour"` into the GBP title violates Google Business Profile naming guidelines (risk of competitor edits or suspension) AND weakens brand entity match with `Casa Lalla Takerkoust` on your website, TripAdvisor, and AI knowledge graphs.
   - **Fix:** Align your GBP name to your true, consistent real-world signage name (**`Casa Lalla Takerkoust`**) — and if your Rural Hotel is a distinct bookable lodging on-site with its own reception/entrance, evaluate Google's department/nested listing rules carefully before creating or maintaining a separate **`Casa Lalla Hotel Rural`** GBP (never create spam duplicates).
2. **Optimize Primary & Secondary GBP Categories:**
   - Primary category (Restaurant listing): **`Restaurant`** or **`Moroccan restaurant`** / **`Mediterranean restaurant`** (test which dominates the Local Pack for `restaurant lalla takerkoust` — usually `Restaurant` or `Moroccan restaurant`).
   - Secondary categories: **`Mediterranean restaurant`**, **`Moroccan restaurant`**, **`Lounge`**, **`Wedding venue`**, **`Event venue`**, **`Resort hotel`** / **`Boutique hotel`** (if combined) or on the hotel profile.
3. **Fix GBP Links, Menu, Booking & Hours Parity:**
   - **Website URL:** Must be exact **`https://casalallatakerkoust.com/`** (NOT `http://`!) with UTM tracking if desired (e.g., `?utm_source=google&utm_medium=organic&utm_campaign=gbp`).
   - **Menu URL:** Link directly to **`https://casalallatakerkoust.com/menu/`** (once converted to HTML with prices) AND upload structured Menu items directly inside the GBP Menu editor (dish names + MAD prices).
   - **Reservation URL:** Link directly to **`https://casalallatakerkoust.com/booking/`** (NOT `/reservation/`, which is 404!).
   - **Hours:** Reconcile the `13:00–17:00` contradiction! If you welcome Day Pass guests from 11:00 AM and sunset cocktails until 18:30/19:00, update GBP **and** `siteConfig.js` to the real operating hours so Google Maps does not label you **"Closed"** when tourists search `restaurant autour de moi ouvert actuellement` at 12:00 PM or 5:30 PM!
4. **GBP Attributes, Photos & Weekly Posts (28-Day Sprint):**
   - Complete every true GBP attribute: *Outdoor seating, Lake/scenic view, Serves alcohol / Wine / Beer / Cocktails, Accepts reservations, Swimming pool, Good for groups, Kids friendly / High chairs, Parking, Wi-Fi, Credit cards*. (Directly answers the exact AI & Maps filter queries we saw in GSC!)
   - Upload **10–15 fresh, geo-authentic high-res photos** over the next 28 days (lake view terrace, signature dishes, pool sunbeds, sunset cocktails, interior dining room for `"but indoor"` searchers, hotel rooms).
   - Publish **2 GBP Updates per week** (e.g., "Winter/Spring Lake Lunch Menu", "Pool Day Pass & Atlas View", "Quad + Lunch Combo at Lake Takerkoust") with a direct `Book` CTA.
5. **Review Velocity & Keyword-Rich Owner Responses:**
   - Place a sleek **QR code card on every table / bill folder** and include a post-visit WhatsApp thank-you message asking happy guests for an honest Google review (never incentivize or gate reviews!).
   - **Respond to 100% of reviews within 48 hours** in the guest's language (FR/EN), naturally mentioning concrete details (*"Thank you for joining us for lakeside lunch at Casa Lalla Takerkoust on the shores of Lake Lalla Takerkoust..."*).
6. **Consistent NAP Citations (Local Authority):**
   - Ensure 100% identical **Name, Address, Phone (`+212 675 480 103`), and `https://casalallatakerkoust.com/` URL** on: Google Business Profile, **TripAdvisor** (note: remove any duplicate TripAdvisor listings if more than one exists), **Booking.com / Airbnb / Expedia** (for the 9-room Rural Hotel!), **Apple Business Connect** (Apple Maps — critical for iPhone tourists & Siri/ChatGPT!), **Bing Places** (critical because **ChatGPT Search relies heavily on Bing index & Bing Places!**), **Instagram**, **Facebook**, **Yelp**, **Foursquare**, and **TheFork / Michelin / Petit Futé / Marrakech Best Of / Made in Marrakech**.

---

### 4C. GEO (Generative Engine Optimization) — Appearing in ChatGPT, Gemini & Google AI Overviews

How do ChatGPT, Gemini, Perplexity, and Google AI Overviews choose which restaurant or hotel to recommend when a traveler asks *"What is the best restaurant at Lake Lalla Takerkoust?"* or *"Where should I go for a day pass near Marrakech with lake views?"*?

Based on Google's official AI-features guidance and live testing of your brand (`search_web` checks performed Dec 31, 2026):
- **Good news:** Gemini/Google grounded search **already lists Casa Lalla Takerkoust #1** for *"best restaurant Lalla Takerkoust Marrakech"*, citing your site alongside `timenceguide.com`, `blondieinmorocco.com`, and competitor `leflouka-marrakech.com`!
- **Gap:** To dominate ChatGPT, Gemini, and Google AI Mode consistently across **restaurant, day pass, rural hotel, wedding venue, and activities** queries, you must fix **two layers**: **(1) On-site extractable facts** and **(2) Off-site third-party corroboration**.

#### Layer 1: Make Your Site Machine-Extractable & Fact-Dense (Weeks 1–2)
1. **Replace Superlatives with Citable Facts ("Fact Block" on Every Core Page):**
   - AI models skip fluff (*"unforgettable luxury dining gem"*) and extract concrete facts. Add a clean **"Quick Facts / En Bref"** summary box on Homepage, Restaurant, Rural Hotel, Day Pass, and Private Events pages with verified specifics:
     - **Location:** Barrage Lalla Takerkoust, Route d'Amizmiz (R212), ~35–40 minutes (33 km) south of Marrakech; 10 minutes from the Agafay Desert.
     - **Cuisine & Drinks:** Moroccan & Mediterranean cuisine; licensed bar serving Moroccan & international wines, beer, and signature cocktails; Halal meat & vegetarian options available.
     - **Price Range:** Transparent typical spend per person in MAD/EUR (e.g., starters from X MAD, mains from X MAD, Day Pass X MAD, Rural Hotel from X MAD/night — fill with your real verified numbers!).
     - **Facilities:** Panoramic lakefront terrace, indoor dining room (for cooler/windy days — answers `"but indoor"`!), swimming pool with sunbeds, 9 boutique rural hotel rooms, free on-site parking.
     - **Capacity & Events:** Exact seated dinner capacity & cocktail/standing capacity (answers `"80 people"` and `"capacité"`!).
     - **Family & Swimming:** Clear statement on children welcome + swimming pool access vs lake water sports.
     - **Booking:** Direct online reservation at `https://casalallatakerkoust.com/booking/` (EN) & `/fr/reservation/` (FR) or WhatsApp `+212 675 480 103`.
2. **Add Visible Q&A Sections Directly Answering the 8 Real GSC AI Follow-Up Questions:**
   - Place a concise, factual Q&A block on `/restaurant-casa-lalla/`, `/menu/`, `/rural-hotel/`, `/day-pass/`, and `/private-events/` (in both EN and FR) answering:
     1. *How far is Casa Lalla Takerkoust from Marrakech and how do I get there?*
     2. *What are the menu prices and average cost per person?*
     3. *Does Casa Lalla Takerkoust serve wine, beer, and cocktails?*
     4. *How much is the Pool Day Pass and what does it include?*
     5. *Are children allowed / is it family-friendly?*
     6. *Is there indoor seating as well as the lakefront terrace?*
     7. *How many rooms does Casa Lalla Hotel Rural have and what is included?*
     8. *What is the guest capacity for weddings and private events (e.g., 50–300 guests)?*
   - *(Guardrail note: Google retired FAQ rich-result snippets in May 2026, so do this for user conversion, passage ranking, and LLM extraction — not expecting FAQ dropdowns in Google SERPs.)*
3. **Ensure Open Crawling for Search & AI Bots:**
   - Check Cloudflare Bot Fight Mode / WAF settings! Many sites hosted behind Cloudflare accidentally challenge or block **`OAI-SearchBot`** (ChatGPT Search), **`ChatGPT-User`**, **`PerplexityBot`**, or **`Bingbot`** via Cloudflare's default "Block AI Scrapers" or "Super Bot Fight Mode" settings.
   - Verify in Cloudflare Dashboard (`Security > Bots` & `AI Crawl Control`) that **`Googlebot`**, **`Bingbot`**, **`OAI-SearchBot`**, and **`PerplexityBot`** are **allowed** (not challenged with JS/CAPTCHA) if you want visibility in ChatGPT & Perplexity!
   - **Submit your sitemap to Bing Webmaster Tools** (`https://www.bing.com/webmasters`) — ChatGPT Search heavily leverages Bing's index, and many Next.js sites forget Bing entirely!
   - *(Guardrail note: Per Google's official guidance, `llms.txt` does NOT improve Google Search or Google AI Overviews. Focus your developer hours on real HTML facts, Bing Webmaster Tools, structured data, and third-party authority.)*

#### Layer 2: Third-Party Corroboration (What Makes ChatGPT & Gemini Recommend You First)
LLMs cross-check multiple independent sources before recommending a venue. Right now, most search citations for Casa Lalla point back to your own domain. In the next 28 days, build **independent entity mentions**:
1. **Hospitality & Travel Media / Local Guides (High GEO ROI):** Pitch inclusion or updated listings in Marrakech & Morocco travel authority sites that AI models already cite (e.g., *Made in Marrakech*, *Marrakech Best Of*, *Vivre Marrakech*, *Le Petit Futé*, *Time Out*, *Culture Trip*, *Blondie in Morocco*, *Timence Guide*, French travel blogs about *"Lac Lalla Takerkoust"* and *"Désert d'Agafay"*).
2. **OTA & Review Platforms:** Ensure **Casa Lalla Hotel Rural** is listed with identical brand naming (`Casa Lalla Takerkoust — Hotel Rural`), crisp photos, and complete amenities on **Booking.com**, **TripAdvisor (both Restaurant & Hotel)**, and **Google Hotels**. LLMs pull heavily from TripAdvisor & Booking.com summaries for price/vibe/room-count facts.
3. **Concierge & Riad Partnerships + Local Backlinks:** Reach out to partner quad/jet-ski operators, wedding planners in Marrakech, and luxury Riads to link to `https://casalallatakerkoust.com/` as their recommended Lake Lalla Takerkoust dining partner.
4. **Authentic Community Presence:** Monitor travel forums (TripAdvisor Marrakech Forum, Reddit `r/Morocco` / `r/travel`, French `Routard` / `VoyageForum`) — encourage genuine guest trip reports and ensure your real details (price range, vibe, difference from Riad Casa Lalla Medina) are accurate online. Never post fake astroturf reviews!

---

## 5. High-Impact 28-Day Action Roadmap (Week-by-Week Execution)

### Week 1 (Days 1–7): Stop the Bleeding & Unlock Instant Technical Wins
- [ ] **Day 1 (P0):** Configure **Cloudflare 301 Redirect Rules**:
  - `/fr/booking` and `/fr/booking/` → `https://casalallatakerkoust.com/fr/reservation/`
  - `/reservation` and `/reservation/` → `https://casalallatakerkoust.com/booking/`
  - `/experience` and `/experience/` → `https://casalallatakerkoust.com/lalla-takerkoust-activities/`
- [ ] **Day 1 (P0):** Enable **HSTS** + **Always Use HTTPS** in Cloudflare; check **Cloudflare Bot/AI Crawl Control** so `Googlebot`, `Bingbot`, `OAI-SearchBot`, and `PerplexityBot` are never challenged.
- [ ] **Day 2 (P1):** Fix `src/app/layout.js`:
  - Remove `template: "%s | Where the Atlas meets the water"` and the global `keywords` array (`"alchool medina marrakech"`).
  - Split into `(en)/layout.js` (`lang="en"`) and `(fr)/fr/layout.js` (`lang="fr"`).
- [ ] **Day 2–3 (P1):** Update `<title>` and `<meta description>` across all 12 core EN & FR pages using the Section 4A table.
- [ ] **Day 3–4 (P1):** Fix SSR internal linking:
  - Make `Navbar.jsx` render crawlable `<a href=".../">` links in SSR HTML (don't hide desktop nav behind `<Transition show={isOpen}>`).
  - Add `/rural-hotel/`, `/menu/`, `/private-events/`, `/gallery/` to `Footer.jsx` (EN & FR) with consistent trailing slashes.
  - Fix dead `href="#"` and `"Pure house on the lake"` alt text in `Navbar.jsx`.
- [ ] **Day 5 (P1):** Submit `https://casalallatakerkoust.com/sitemap.xml` to **Bing Webmaster Tools** (for ChatGPT Search) & verify in **Google Search Console** after adding `casa-lalla-takerkoust-marrakech-wedding/` and fixing `lastmod`.
- [ ] **Day 6–7 (P1):** **Google Business Profile Audit & Cleanup:**
  - Fix website URL to `https://casalallatakerkoust.com/`, Reservation URL to `/booking/`, Menu URL to `/menu/`.
  - Reconcile real operating hours across GBP + `siteConfig.js`.
  - Complete all GBP attributes (alcohol/wine, pool, outdoor/indoor seating, family-friendly, parking) & publish GBP Post #1 + 5 fresh photos.

### Week 2 (Days 8–14): HTML Menu, Core Page Rewrites & Structured Data
- [ ] **Day 8–10 (P1):** **Rebuild `/menu/` and `/fr/menu/` in SSR HTML with MAD Prices:**
  - Add Navbar, Footer, single `<h1>`, structured dish categories, MAD prices (using your real `menu-casalalla-anglais.pdf` and `menu-casalalla-francais.pdf`), wine/cocktails/beer section, dietary tags, visible Q&A, `Menu` JSON-LD, and PDF download button.
  - Add `X-Robots-Tag: noindex` Cloudflare Response Header Rule on `/menu/*.pdf` so the HTML page captures all menu searches.
- [ ] **Day 11–12 (P1):** **Clean & Upgrade Commercial Pages (EN & FR):**
  - Fix multiple `<h1>`s on `/restaurant-casa-lalla/` (2→1), `/private-events/` (4→1), `/lalla-takerkoust-activities/` (2→1).
  - Remove all keyword stuffing & typos (`"Morrocan"`, `"Marrakech best of restaurants"`, `"d'un restaurants marocain Marrakech"`).
  - Add **Quick Facts Box + Visible Q&A** (answering the 8 GSC AI questions) + **Riad Casa Lalla disambiguation note** + verified guest testimonials.
- [ ] **Day 13–14 (P2):** **Unified Structured Data Overhaul:**
  - Add `Hotel` / `LodgingBusiness` + `BreadcrumbList` JSON-LD to `/rural-hotel/` & `/fr/rural-hotel/`.
  - Standardize `address`, `geo`, `openingHoursSpecification`, and `@id` across all pages from `siteConfig.js`; remove duplicate JSON-LD scripts; replace `[Placeholder]` legal fields.
  - Validate every template with Google Rich Results Test & Schema.org Validator.

### Week 3 (Days 15–21): High-Intent New Pages & Core Web Vitals
- [ ] **Day 15–17 (P2):** **Launch Commercial `/day-pass/` & `/fr/day-pass/` Landing Pages:**
  - Target `day pass lalla takerkoust`, `piscine lalla takerkoust`, `day pass marrakech lac`, `wat kost een dagpas`.
  - Include exact pricing, inclusions (sunbed, towel, pool, lunch credit), arrival hours, family/kids policy, photos, Q&A, and direct link to `/booking/` & `/fr/reservation/` (pre-selecting the `daypass` experience!).
- [ ] **Day 18–19 (P2):** **Upgrade & Localize the Lake Lalla Takerkoust Pillar Guide:**
  - Upgrade `/blog/lalla-takerkoust-day-trip-guide-lake-views-agafay-vibes-mediterranean-dining/` with practical travel info (getting there, taxi cost estimate, map, water level tips, activities, dining, stays) targeting `lalla takerkoust` (4,381 imp, Pos 10.41).
  - Publish full French equivalent `/fr/blog/guide-lac-barrage-lalla-takerkoust-marrakech/` targeting `lac lalla takerkoust` & `barrage lalla takerkoust` with reciprocal `hreflang`.
- [ ] **Day 20–21 (P2):** **Desktop & Mobile Speed Optimization (Close the 3.6-pos Desktop Gap):**
  - Run PageSpeed Insights on top 5 pages (Desktop + Mobile) and record baseline scores.
  - Add `fetchpriority="high"` on first hero slide only; lazy-load slides 2–7; replace eager Spotify iframe with a click-to-load facade; compress any hero `.webp` images > 250 KB.

### Week 4 (Days 22–28): Local Maps Prominence, Off-Site GEO Citations & Measurement
- [ ] **Day 22–24 (P2):** **Citations & Third-Party GEO Seeding:**
  - Claim/update **Apple Business Connect** & **Bing Places** with exact NAP + `https://casalallatakerkoust.com/`.
  - Audit TripAdvisor, Booking.com, Instagram, Facebook for consistent NAP, HTTPS URL, and menu/booking links.
  - Outreach to 5–10 Marrakech travel blogs, concierge desks, and local directories (e.g., *Made in Marrakech*, *Marrakech Best Of*, *Vivre Marrakech*, Marrakech wedding planners) for accurate feature updates & backlinks.
- [ ] **Day 25–26 (P2):** **Review Velocity System:**
  - Deploy table QR cards + post-visit WhatsApp follow-up message linking directly to your Google review link.
  - Reply to all recent Google & TripAdvisor reviews (EN/FR) with helpful, specific hospitality replies.
- [ ] **Day 27–28:** **Re-Audit & 28-Day Benchmark Check** (see Section 7).

---

## 6. Developer Quick-Reference Specifications (Next.js)

### 6.1 Fix `src/app/layout.js` (Remove Broken Template & Spam Keywords)
```js
// src/app/layout.js — remove template & spam keywords array
export const metadata = {
  metadataBase: new URL("https://casalallatakerkoust.com"),
  title: {
    default: "Casa Lalla Takerkoust | Lake Restaurant, Pool & Hotel",
    // Do NOT append "| Where the Atlas meets the water" globally
  },
  // Remove the global `keywords: ["alchool medina marrakech", ...]` completely!
};
```
And split root HTML shells using Next.js route groups so static export outputs valid `lang` attributes without client-side JS hacks:
- `src/app/(en)/layout.js` → `<html lang="en" ...>`
- `src/app/(fr)/fr/layout.js` → `<html lang="fr" ...>`

### 6.2 Fix `Navbar.jsx` Crawlability (Always Render Desktop Links in DOM)
Instead of wrapping desktop `<ul>` navigation inside `<Transition show={isOpen}>` (which unmounts links during static HTML export), render the desktop `<nav aria-label="Main navigation">` directly in JSX (styled visibly or toggleable with CSS visibility/height without unmounting), and ensure all internal `<Link href="...">` use **trailing slashes** (`/rural-hotel/`, `/menu/`, `/restaurant-casa-lalla/`, `/day-pass/`, `/private-events/`, `/lalla-takerkoust-activities/`, `/gallery/`, `/blog/`, `/contact/`, `/booking/`).

### 6.3 Cloudflare Redirect Rules (Zero-Code Instant Fix for Static Export)
In **Cloudflare Dashboard → Rules → Redirect Rules**, add 301 Permanent Redirects:
1. `URI Path equals /fr/booking` OR `/fr/booking/` → `301` → `https://casalallatakerkoust.com/fr/reservation/`
2. `URI Path equals /reservation` OR `/reservation/` → `301` → `https://casalallatakerkoust.com/booking/`
3. `URI Path equals /experience` OR `/experience/` → `301` → `https://casalallatakerkoust.com/lalla-takerkoust-activities/`

---

## 7. Hypotheses Needing Verification & 28-Day Measurement Framework

### Hypotheses Requiring Verification (Next Checks)
| Hypothesis | Missing Evidence | Discriminating Test |
|---|---|---|
| Desktop Pos 10.76 vs Mobile 7.19 is partly caused by heavy hero assets / poor desktop LCP | CrUX / PageSpeed Insights lab + field metrics | Run PageSpeed Insights on `/`, `/fr/`, `/restaurant-casa-lalla/` (Desktop & Mobile) before & after asset optimization |
| Some existing blog posts or `/fr/` pages are "Crawled – currently not indexed" | GSC Page Indexing report | Export GSC Page Indexing report and check exclusion reasons for all 45+ sitemap URLs |
| External directories or GBP still link to `http://casalallatakerkoust.com/` | GBP dashboard + backlink export | Check GBP Website field, TripAdvisor, Instagram bio, and GSC Links report |
| Low CTR (0.13%–0.71%) on `/booking/`, `/fr/private-events/`, `/fr/contact/` is primarily branded sitelinks vs poor SERP snippets | GSC Query × Page cross-filter | In GSC Performance, filter Page = `/fr/restaurant-casa-lalla/` and `/fr/private-events/` and inspect the Queries tab |

### 28-Day Measurement Plan (Compare Dec 2 – Dec 29 Baseline vs. Jan 2027 28-Day Window)

| Metric | Baseline (Dec 2 – Dec 29, 2026) | Immediate Technical Acceptance (Days 1–14) | 28-Day Outcome Signals to Track (No Guaranteed Targets) |
|---|---|---|---|
| **HTTP / 404 Health** | `/fr/booking/` & `/reservation/` = `404`; `http://` = 391 clicks (91d) | `301` live on all retired URLs; HSTS active; `http://` impressions trending to 0 | Zero 404 clicks on booking routes; `https://` consolidates homepage clicks |
| **GSC Total Web Clicks & Impressions (28d)** | **351 clicks / 9,078 imp** *(Dec 23–29 run-rate: ~544 clicks / 13,200 imp)* | All core pages re-crawled with clean `<title>`, `lang`, SSR nav, and HTML Menu | Upward trend in both total clicks and **non-branded CTR** (currently 1.31%) |
| **French Section CTR (`/fr/*`)** | 1.65% CTR (91d) vs EN 3.79% | `<html lang="fr">` + French-only 55–60 char titles deployed | Narrowing CTR gap between `/fr/` and EN pages |
| **Striking-Distance Core Terms** | `lalla takerkoust` Pos 10.41; `restaurant lalla takerkoust` Pos 3.38; `hotel lalla takerkoust` Pos 12.49 | Pillar guide, Restaurant, Menu, Hotel & Day Pass upgrades live & indexed | Movement onto Page 1 (Pos ≤ 8) for lake/hotel/activity terms and Top 2 for restaurant terms |
| **Google Maps (GBP Insights)** | *Record Day-1 baseline in GBP* | Clean GBP name, HTTPS/booking/menu URLs, accurate hours, attributes, 2 posts/wk | Growth in GBP Direction Requests, Website Clicks, Calls, and Review count |
| **AI Search / GEO Visibility** | 44 conversational GSC queries; cited #1 in Gemini test for lake restaurant | HTML Menu with prices, Quick Facts, Q&As, Bing Webmaster Tools, Cloudflare AI bots allowed | Track manual prompt panel (10 EN/FR prompts in ChatGPT, Gemini, Perplexity on Day 1 & Day 28) + GA4 referrals from `chatgpt.com` / `perplexity.ai` + direct bookings/WhatsApp inquiries |

---

*Note: Every technical and data finding above is directly verified against your exported `search/` CSV files, repository source code, and Dec 31, 2026 live HTTP/HTML responses. Ready to implement Week 1–2 developer fixes directly in this repository whenever you approve.*
