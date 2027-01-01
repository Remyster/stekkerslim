# StekkerSlim.nl — Changelog

Logboek van wat er aan de site veranderd is en waarom, nieuwste bovenaan.
De actuele werking, regels en open punten staan in `CLAUDE.md`.

*Verplaatst uit `CLAUDE.md` op 16 december 2026. Wijzigingen van na 14 oktober 2026
staan in de git-log en de Kennisbank (o.a. `Kennisbank/qa-audit.md`).*

---

### 1 januari 2027 — Dode links gerepareerd, contactgegevens uit de repo
Drie links die niets deden (#218): "Veelgestelde vragen" en "Blog" in de footer van `index.html`, en "Bereken jouw situatie" op `thuisbatterij-energielabel-2026.html`. Ook de sprong naar Contact op `over-ons.html` en het kruimelpad op `smarthome-p1-meter.html`. Contact- en afspraakgegevens staan voortaan alleen in de vault (#88).

### 1 januari 2027 — Laatste salderingszinnen, eigen batterijverhaal en telefoonweergave
Losse zinnen die nog deden alsof saldering moest stoppen zijn bijgewerkt op 16 pagina's, met `dateModified` en sitemap (#205). Ook "na 2027" is "vanaf 2027" geworden waar dat hoort (#216). Zoekresultaat "Saldering stopt 2027" heet nu overal "Saldering gestopt in 2027". `dynamisch-contract.html` noemt nu ook €0,05–€0,075 (#206). Op `saldering-2027.html` en `loont-plug-in-thuisbatterij-2026.html` staat nu hetzelfde: de Indevolt is in gebruik, en er is geen dynamisch contract (#207, #215). Tabellen schuiven op telefoonbreedte binnen hun eigen vak en drie kaartenblokken breken af, zodat pagina's niet meer zijwaarts schuiven (#208). Oud reservebestand van de projectinstructies verwijderd (#210).

### 1 januari 2027 — Cookiemelding met Weigeren en Accepteren op alle pagina's
Nieuw gedeeld script `cookies.js` vervangt het losse GA4-blok op 57 pagina's. Google Analytics laadt pas na Accepteren; Weigeren wist de `_ga`-cookies. Keuze aanpassen kan via "Cookiekeuze" in de footer en op `privacy.html`. De oude melding op `index.html` is weg. Let op bij cijfers: GA4 telt vanaf nu alleen bezoekers die accepteren, dus lager dan in 2026.

### 1 januari 2027 — Poll weg, cookietekst eerlijk, zonnepanelen-calculator zonder saldering
Poll op `index.html` verwijderd: die begon met vaste cijfers, terwijl eronder stond dat het stemmen van bezoekers waren. Cookiemelding (alleen op `index.html`) en `privacy.html` noemen nu Google Analytics en affiliate-cookies; "geen tracking" en "door gebruik ga je akkoord" zijn weg. `calculator-zonnepanelen.html` rekent standaard vanaf 2027 (zonder saldering); de oude situatie staat achter de knop "Tot 2027". Google Analytics vraagt nu vooraf toestemming, zie de entry over de cookiemelding.

### 1 januari 2027 — Saldering is gestopt: twaalf pagina's bijgewerkt
Aftellers en "nog ~5 maanden"-teksten vervangen door "saldering is gestopt" op index, blog, calculator-thuisbatterij, calculator-energiekosten, saldering-2027, smarthome-p1-meter, beste-slimme-stekker-2026, dynamisch-contract, dynamisch-contract-zonnepanelen-thuisbatterij, energiecontract-vergelijken-2026, loont-plug-in-thuisbatterij-2026 en plug-in-batterij-laden. Oorzaak: het script dat de maanden bijwerkte stopte onder één maand, waardoor de vaste tekst bleef staan; dat script en de dagentellers zijn weg. Ook meta, schema en FAQ. In `loont-plug-in` is "nu kopen of wachten" herschreven en een niet onderbouwde besparing van "honderden euro's" weggehaald. Terugleververgoeding gelijkgetrokken met `saldering-2027.html`. `dateModified` en sitemap op 2027-01-01. Gevonden door Checkie (#196).

### 1 januari 2027 — Top 5-pagina: saldering is gestopt, extra meter bij HomeWizard
`thuisbatterij-top5-2026.html`: aftelteller weg en alle teksten die nog "saldering stopt" zeiden bijgewerkt (ook meta, og en FAQ-schema). Terugleververgoeding gelijkgetrokken met `saldering-2027.html` (€0,05–€0,075 bruto). Bij de HomeWizard Plug-In Battery staat nu dat er ook een P1 Meter of kWh Meter nodig is; "stekker erin, app openen, klaar" was te mooi. Gevonden door Checkie. `dateModified` en sitemap op 2027-01-01.

### 1 januari 2027 — Test met paginacode in één winkellink
`thuisbatterij-top5-2026.html`: de Zendure-link heeft nu `ws=top5`. Zo laat Daisycon per pagina zien waar klikken en verkopen vandaan komen. Alleen deze ene link als test; de andere links volgen pas als de code in Daisycon verschijnt.

### 28 december 2026 — W1MC-review: gratis ontvangen aangevuld
In `smartstuff-w1mc-review.html` stond alleen dat de W1MC gratis was. Toegevoegd in de intro en de disclaimer: ook de HomeWizard P1 Meter en de SlimmeLezer Mini waren gratis ontvangen. `dateModified` en sitemap op 28-12. Gevonden door Checkie bij het nakijken van een linkverzoek. Live in ffe0710.

### 18 december 2026 — Link naar gastbijdrage HomeAssistantTips
`smarthome-p1-meter.html`: in het blok "HomeWizard of SlimmeLezer Mini?" een gewone redactionele link toegevoegd naar Remy's gastartikel op homeassistanttips.nl (drie P1-lezers vergeleken). Frank Mazzone vroeg om een link terug, en Remy gaf akkoord. Bewust één contextuele link en geen footer- of sitebrede link, omdat wederzijdse sitebrede links op linkruil lijken. W1MC heet daar nu ook Wifi Adapter. dateModified en lastmod 2026-12-18.

### 18 december 2026 — W1MC-review bijgewerkt na feedback van Smartstuff
Martijn (Smartstuff) las de review en gaf zes punten; vijf zijn verwerkt in `smartstuff-w1mc-review.html`. **Naam:** het product heet Wifi Adapter, W1MC is het typenummer (title, h1, meta, schema, FAQ, blogkaart). **P1-uitgang:** niet langer "de valkuil" maar uitgelegd als bewuste keuze: oudere modellen gaven wel stroom door, de meter kan geen twee apparaten voeden (herstartlus), dus voeding komt nu extern, op de dongle of het tweede apparaat; data gaat gewoon door. Rood waarschuwingsblok werd een geel tip-blok. **DSMR-API:** open source, andere firmware flashen kan. **Zonder Home Assistant:** met DSMR-API geen app en geen abonnement, data blijft lokaal; eindoordeel en FAQ aangepast. **SSID-sensor:** Smartstuff ziet hem werken op ESPHome 2026.11.2, tekst zegt nu "bij mij". Niet in de tekst: de herstartlog (Martijn kijkt mee als Remy hem nog heeft). Ook de P1-uitgang-zin in `slimmelezer-mini-review.html` aangepast. dateModified + sitemap lastmod 2026-12-18 op beide pagina's.

### 16 december 2026 — Drie prijs-/linkfixes uit de QA-audit
**Bol-Marstek:** de Bol-knoppen voor de Marstek Venus E 3.0 incl. P1-meter (niet leverbaar sinds de audit van 8 dec) verwijderd op plug-in-batterij-laden, smarthome-producten, thuisbatterij-top5-2026 en thuisbatterij-zonder-zonnepanelen-2026; de Marstek.nl-knop blijft. Niet overgestapt op de Venus E 4.0: dat is nieuwe thuisbatterij-content (specs, prijzen), en daar zetten we volgens de contentstrategie niet meer op in. **Zendure:** affiliatelink op dezelfde 4 pagina's wees naar de 2400 AC; nu naar de 2400 AC+ (de link uit de affiliatetabel). Niet live getest: glp8.net en zendure.nl waren vanaf deze machine niet bereikbaar (429). **Energy+:** HomeWizard rekent €0,99/maand via de app óf €11,95/jaar via de website; de site noemde alleen de maandprijs. Jaarprijs aangevuld op 5 pagina's (homeassistant-energie-besparen ×2, homewizard-energy-display-review, kwartierprijzen-slimme-stekker, slimme-stekkers, wasmachine-dynamisch-tarief).

### 16 december 2026 — Smartstuff W1MC-review live
Nieuwe pagina `smartstuff-w1mc-review.html`: W1MC (ESPHome) 16 dagen naast de HomeWizard P1 Meter op dezelfde meter. Zelfde kWh (dagtotalen tot 0,002 kWh gelijk), maar elke 1 s vs 5 s; 0 gaten, 1 herstart; P1-OUT levert geen voeding (SlimmeLezer Mini viel uit). 5 eigen HA-screenshots als WebP (MAC vervaagd, IP/BSSID weggelaten). Directe link naar smart-stuff.nl (geen affiliate). Sitemap, blog.html, links vanuit smarthome-p1-meter en slimmelezer-mini-review, Kennisbank bijgewerkt. Open: foto's dongle/verpakking (FOTO-comments), energiedashboard omzetten, sitemap opnieuw indienen + indexering aanvragen.

### 14 oktober 2026 — Eigen meetdata toegevoegd aan smarthome-p1-meter.html
Remy stuurde 4 eigen screenshots/foto's uit zijn Home Assistant-setup aan: het typeplaatje van zijn HomeWizard P1 Meter (bevestigt **HWE-P1-RJ12**, geen RJ11), de entiteitenkaart (Energie import/export, Tarief, Vermogen), het "Netwerkverbinding configureren"-scherm voor het energiedashboard, en de maandgrafiek zelf (772,43 kWh import, 540,09 kWh export, netto 232,34 kWh). Toegevoegd op de drie relevante plekken in het artikel (stap 1 aansluiten, stap 4 sensoren, sectie Dashboard instellen) — dit was het laatste open punt uit de smarthome-cluster-strategie: de pagina was sterk op uitleg, zwak op eigen bewijs. `dateModified` → 2026-10-14, sitemap lastmod bijgewerkt, div-balans en JSON-LD gevalideerd, visueel gecontroleerd in Chrome. Gepusht naar GitHub.

### 14 oktober 2026 — QA-audit: Indevolt-prijs gezakt, range verbreed
Geautomatiseerd script: geen problemen (61 affiliate-links, interne links, sitemap, afbeeldingen allemaal ok). Browser-check tidd.ly/ds1.nl-links (Feenstra ×2, Philips Hue, AliExpress): allemaal werkend. Prijzen gecheckt: HomeWizard P1 Meter €24,95 ✅, HomeWizard Plug-In Battery €1.195 ✅, SlimmeLezer Mini €22,25 ✅, Marstek Bol.com €1.250 en Marstek.nl €1.199 (beide binnen bestaande site-ranges) ✅. **Indevolt SolidFlex 3000 AC actieprijs gezakt van €849 naar €789** (adviesprijs €1.099 ongewijzigd) — range verbreed naar €789–€1.099 op 5 plekken: calculator-thuisbatterij.html, plug-in-batterij-laden.html, thuisbatterij-top5-2026.html (×2), indevolt-solidflex-3000-review.html (×2, incl. lopende tekst). Gepusht naar GitHub. Daarna 12 pagina's aangeboden voor indexering in Search Console (zie hieronder).

### 11 oktober 2026 — SlimmeLezer Mini binnen, eerste vergelijking live

- **SlimmeLezer Mini (Zuidwijk) binnengekomen.** `smarthome-p1-meter.html` uitgebreid: hardware-kaart vervangen door specifiek product (€22,25, ESPHome voorgeflashed) + nieuwe vergelijkingsbox HomeWizard vs SlimmeLezer Mini (app/account vs geen app, schermpje vs geen schermpje, ecosysteem vs puur Home Assistant). Disclosure toegevoegd: gratis ontvangen, geen affiliate-link, geen betaalde samenwerking. Geen eigen testresultaten gefabriceerd — dat volgt pas als Remy er echt mee gedraaid heeft.
- **Bedankmail naar de maker van de SlimmeLezer verstuurd.** Geen backlink te verwachten, puur reviewmateriaal.
- **sitemap.xml**: lastmod smarthome-p1-meter.html → 2026-10-11 (echte inhoudswijziging, geen nav-only).
- **Nog open:** zelf testen (stabiliteit ESPHome-koppeling, HA-herkenning) en met eigen meetdata/screenshots aanvullen zodra er genoeg draaiuren zijn.


### 24 september 2026 — Site herbouwd rond het smarthome-cluster

De contentstrategie hierboven was gedocumenteerd maar nog nergens in de site zelf doorgevoerd. Dat is nu gedaan. Kern van het probleem: de winnende pagina (`smarthome-p1-meter.html`, #4 in Google, 44 van de 130 klikken) was met 1392 woorden een van de dunste artikelen, kreeg weinig interne links, en stond nergens als hoofdingang — terwijl de niet-rankende thuisbatterij/saldering-pagina's alle prominente posities hadden.

- **Smarthome-dropdown in de nav, sitebreed (45 pagina's).** De losse link `Smarthome` → dropdown met P1 meter + Home Assistant, Home Assistant automatiseren, Sluipverbruik opsporen, Beste slimme stekkers, Slimme thermostaat, Alle smarthome-producten. Mobiel menu idem. Gevolg: `smarthome-p1-meter.html` ging van 28 naar 46 inkomende links, `homeassistant-energie-besparen.html` van 17 naar 46, `sluipverbruik-meten-oplossen.html` van 5 naar 46.
- **Latente nav-bug gevonden en gefixt.** Een dropdown heeft markup + CSS + JS nodig. Op 7 pagina's ontbrak de `.nav-dropdown`-CSS en op 6 de hover-JS, omdat die pagina's nooit een dropdown hadden gehad (hun `Calculators` was een gewone link). Zonder die fix waren de submenu-links daar als losse zichtbare links in de navbalk gevallen. Beide toegevoegd; alle 74 inline JS-blokken en 22 JSON-LD-blokken daarna gevalideerd (`node --check` / `json.loads`), 0 fouten. Visueel gecontroleerd in Chrome op index.html en blog.html.
- **`smarthome-p1-meter.html` uitgebreid: 1392 → 2908 woorden.** Nieuw: DSMR-versietabel (2.2/3.0 en 4.x leveren geen voeding via de P1-poort en hebben dus een losse USB-voeding nodig, 5.0+ wel; data elke 10 sec vs elke seconde), sectie over P1-splitters (passief vs actief, HomeWizard actieve splitter €27,95 voor 3 poorten), troubleshooting in 6 stappen (geen data, integratie niet gevonden, unavailable-sensor, wifi in de meterkast, gas blijft leeg, afwijking t.o.v. omvormer), en een FAQ met 6 vragen + `FAQPage`-schema. Alle technische claims geverifieerd via HomeWizard, Zuidwijk en de DSMR-specificatie — niet uit het hoofd.
- **Feitelijke correctie:** de P1-poort werd "RJ11" genoemd; het is een RJ12-aansluiting met 6 pinnen (lijkt op een telefoonstekker, vandaar de verwarring).
- **Homepage geherprioriteerd.** Hero-CTA nu P1 meter + Home Assistant (calculator naar secundair), thema-ingangen omgedraaid (P1+HA eerst met groene rand, thuisbatterij naar derde), "Populaire artikelen" bevatte drie pagina's die vrijwel niemand leest → nu P1-meter (featured) + sluipverbruik + saldering. Title/description/OG herschreven naar de smarthome-hoek. **Ook een echt gat gedicht:** `energiebespaar-calculator.html` stond sinds 4 augustus nergens in het calculator-raster op de homepage — nu de uitgelichte eerste kaart.
- **blog.html:** de twee smarthome-secties naar boven (stonden 4e en 5e), filterbalk met Smarthome vooraan, "Start hier"-tegels leiden nu met de P1-meter-gids.
- **Interne links in de cluster gedicht:** `smarthome-uitleg.html` en `smart-lampen.html` hadden geen "Meer lezen"-blok en linkten niet naar P1-meter/Home Assistant — toegevoegd in het bestaande pill-patroon. `thuisbatterij-simuleren-home-assistant.html` linkte 3× naar thuisbatterij-pagina's en 1× naar de cluster — omgedraaid. `_SP`-zoekarray: 4 ontbrekende smarthome-pagina's toegevoegd op 42 pagina's (alle arrays daarna gevalideerd als JSON).
- **Verouderde tekst gefixt:** "nog ~5 maanden tot saldering stopt" → "~3 maanden" op 3 pagina's. Let op: deze tekst wordt client-side door het TreeWalker-countdown-script overschreven, dus het was geen zichtbare bug — alleen de ruwe HTML was verouderd.
- **sitemap.xml:** lastmod alleen gebumpt voor de 9 pagina's met écht zichtbare inhoudswijziging, niet voor de 37 met alleen nav/`_SP`-wijzigingen — conform de les uit het lastmod-incident van 8 augustus. Sitemap blijft geldig XML, 46 URL's, 15 verschillende lastmod-datums.
- **Los hiervan gevonden en gefixt:** `thuisbatterij-energielabel-2026.html` miste een `</div>` — `article-body` (max-width 800px) werd nooit gesloten, waardoor de hele onderkant van de pagina inclusief de footer in die 800px-container geperst werd. Dit stond al vóór deze sessie in de repo. Alle 51 pagina's zijn nu div-gebalanceerd.

### 7 september 2026 — Site Guardian-pipeline ronde 1: prijs- en productstatusfixes

Externe AI-pipeline (Gemini → Perplexity → Grok → Nimble → Claude Code). Alleen de Nimble-prijstabel was aangeleverd; stap 1–3 nog leeg.

- **HomeWizard "slim laden" stond nog als beta** op 6 plekken in `plug-in-batterij-laden.html` en `calculator-thuisbatterij.html` ("april 2026, besloten beta voor een selecte groep"). HomeWizard lanceerde de functie op **2 juni 2026 gratis voor alle Plug-In Battery-eigenaren** (geen Energy+ nodig), met drie strategieën: "nul op de meter", "slim en buurtvriendelijk" en "slim met dynamisch tarief". Batterij herrekent elke 15 min op weersverwachting, verwachte opwek en stroomprijzen. HomeWizard noemt het nog early access. Vergelijkingstabel-badge Beta → ✅ Ja, waarschuwingsbox herschreven, USP's en conclusie bijgewerkt.
- **`thuisbatterij-zonder-zonnepanelen-2026.html`**: instapprijs "minimaal €650 (Indevolt)" bestaat niet — goedkoopste is SolidFlex 2000 ECO ± €730–€770. Ook stond de Marstek (5,12 kWh) in een zin over "2–3 kWh" batterijen. Zin herschreven.
- **Marstek Venus E 3.0 prijzen gelijkgetrokken** (5 bestanden): Bol-knoppen €1.200–€1.400 → €1.200–€1.300, algemene range €1.150–€1.400 → €1.150–€1.300. Geverifieerd: bol.com €1.250 (adviesprijs €1.300), Marstek.nl €1.199. De €1.400-bovengrens bestond nergens meer.
- **Zendure €849–€1.089 bewust ongewijzigd**: €849 is een actieprijs op zendure.nl met doorgestreepte €1.089. De range klopt precies.
- Datumlabels "mei/april 2026" → september 2026.
- **`Kennisbank/qa-audit.md`** uitgebreid met twee lessen: (1) productstatus-claims ("beta", "binnenkort", "nog niet") verouderen even hard als prijzen en zijn schadelijker — grep daar elke ronde op; (2) een ✅ van een prijs-AI betekent alleen "valt binnen de range", niet "de range klopt".
- Commits: `927795b`, `cfacc6d`.

### 5 augustus 2026 — Nieuwe pagina thuisbatterij simuleren in Home Assistant

- **thuisbatterij-simuleren-home-assistant.html**: Nieuwe pagina live. Remy kwam de gratis, open-source HACS-integratie `battery_sim` tegen en wilde die direct delen — simuleert een thuisbatterij op je eigen P1-data in Home Assistant zonder fysieke batterij nodig te hebben. Bevat installatie-stappen, YAML-voorbeeld voor geavanceerde setup (efficiëntie-curves, tariefkoppeling, zonnepanelen), hardware-opties (HA Green aanbevolen, HA Yellow uit productie sinds okt 2025), FAQ-sectie (FAQPage schema) en Article/BreadcrumbList schema. "Mijn eigen resultaten"-sectie is nog een placeholder — Remy heeft `battery_sim` zelf nog niet getest, dat volgt later met eigen screenshots/cijfers.
- **sitemap.xml**: nieuwe pagina toegevoegd (lastmod 2026-08-05, priority 0.85).
- **blog.html**: nieuw kaartje bovenaan de Smarthome & DIY-sectie + toegevoegd aan het site-zoek-array.
- **smarthome-p1-meter.html**: interne link toegevoegd in de "Wat levert het op?"-sectie naar de nieuwe pagina.
- Alle em-dashes (—) in het artikel vervangen door komma's/dubbele punten/haakjes op Remy's verzoek.

### 4 augustus 2026 — Nieuwe pagina energiebespaar-calculator + sitebrede nav-uitrol

- **energiebespaar-calculator.html**: Nieuwe gratis tool live, o.b.v. bouwplan van StekkerSlim Bouwer. Laat bezoekers per slim device zien wat ze kunnen besparen — 3 losse blokken (slimme stekker / slimme thermostaat / P1-meter + Home Assistant), elk met eigen €/maand-indicatie en CTA, i.p.v. één totaalgetal (beter voor affiliate-tracking per device). Input: wat heb je al, aantal bewoners, verwarmingstype, contracttype (vast/dynamisch). Rekenlogica o.b.v. gemiddelde verbruikscijfers per bewonersaantal, consistent met bestaande claims elders op de site (stekker €50–150/jr, thermostaat €100–200/jr, P1+HA €150–400/jr). Geen merchant-schema (alleen Article/BreadcrumbList/FAQPage). Tado bewust niet als directe affiliate-CTA gebruikt (Awin 86413 staat nog op pending) — CTA verwijst naar `slimme-thermostaat-installeren.html`. Canonical, OG-tags (og-image.png), GA4 aanwezig.
- **Sitebrede navigatie**: nav-dropdown "Calculators", mobiel menu, footer-lijst en interne site-zoekbalk (`_SP`-array) op alle ~44 pagina's bijgewerkt zodat de nieuwe calculator overal vindbaar is.
- **Interne links**: toegevoegd vanuit `homeassistant-energie-besparen.html`, `beste-slimme-stekker-2026.html` en `smarthome-p1-meter.html` naar de nieuwe calculator.
- **sitemap.xml**: nieuwe pagina toegevoegd (lastmod 2026-08-04, priority 0.85). Nog te doen: Remy dient de sitemap zelf opnieuw in bij Search Console.

### 29 juli 2026 — Blog featured card + filter fix + Indevolt op homepage

- **blog.html featured card**: Vervangen van "Loont een plug-in thuisbatterij in 2026?" → Indevolt SolidFlex 3000 AC review als de grote uitgelichte kaart. Badge "Getest — Juli 2026".
- **blog.html filter buttons**: Bug gefixed — categorie-filter werkte niet (er gebeurde niks bij klikken). Selector uitgebreid van `.section[data-cat]` naar `.section[data-cat],.featured-card[data-cat]`. Tevens `data-cat="review"` toegevoegd aan featured card zodat hij correct verbergt bij andere categorie-filters.
- **index.html**: Indevolt review spotlight toegevoegd onder de 3 artikelen (groene border, 🔬 emoji, "Nieuwste review · Juli 2026"), linkt naar indevolt-solidflex-3000-review.html.

### 29 juli 2026 — Nieuwe pagina beslisvolgorde + blog-volgorde fix

- **saldering-2027-thuisbatterij-beslisvolgorde.html**: Gepulld van GitHub (gepubliceerd 28 juli). Titel herzien van "Saldering 2027: deze 4 stappen vóór je een batterij koopt" → "Thuisbatterij kopen? Volg eerst deze 4 stappen" om cannibalisatie op saldering-zoekwoorden te vermijden. H1, meta description en blog-kaartje bijgewerkt. Tag gewijzigd van "Saldering 2027" → "Thuisbatterij".
- **blog.html**: Nieuw kaartje verplaatst naar bovenkant van de Zonnepanelen & Saldering 2027-sectie (stond onderaan).

### 24 juli 2026 — Grote sitebreed update + kennisbank sync

**Redesign (3 pagina's, o.b.v. masterplan-2026.md):**
- **index.html**: nieuw homepage-redesign uitgerold
- **energiecontract-vergelijken-2026.html**: redesign + canonical + dateModified 2026-07-24
- **thuisbatterij-top5-2026.html**: redesign + kWh-chart volgorde fix, €454/kWh Zendure, dateModified

**Product schema fix (FASE 0 — Search Console):**
- `tapo-p115-p410m-eindoordeel.html`, `homewizard-energy-display-review.html`, `homewizard-energy-display-deel2.html`: @type Product → Thing, AggregateRating/Brand verwijderd
- `beste-slimme-stekker-2026.html`: alle 4 ListItems Product → Thing, Brand verwijderd

**Sticky CTA sitebreed (FASE 2):**
- Alle 35 artikelpagina's: sticky bottom CTA (toont na 35% scroll, verdwijnt bij 92%)
- Per categorie: Frank Energie (contract/stroomprijzen), HomeWizard (smarthome), calculator-thuisbatterij (batterij), calculator-zonnepanelen (zon), Energiekiezer (energiekosten), Coolblue Tapo (reviews)

**WebP afbeeldingen + lazy loading:**
- Alle review-foto's omgezet naar WebP (doos-display: 3760KB → 638KB, etc.)
- `loading="lazy"` sitebreed op alle img-tags

**Live countdown JS:** TreeWalker script op 16 pagina's — berekent live hoeveel maanden tot 1 jan 2027.

**Scroll-reveal + hover-lift:** IntersectionObserver (`.rv`/`.vi`) + hover-lift op product/calc cards — 40+ pagina's.

**blog.html (FASE 5):** Category filter bar (7 knoppen) + auto emoji card-thumbs per categorie via JS.

**vragen.html (FASE 5):** 5 nieuwe FAQ items + FAQPage JSON-LD schema (9 vragen totaal).

**over-ons.html (FASE 5):** E-E-A-T paragraaf, "Wat ik getest heb" review-cards (HomeWizard + Tapo), milestone box (eerste commissie €3,97, 23 april 2026, bezoeker uit België).

**Gaslicht.com (Awin 8520) toegevoegd:**
- `energiecontract-vergelijken-2026.html`: derde CTA-card
- `dynamisch-contract.html`: derde CTA-card

**Keuzehulp widget (dynamisch-contract.html):** 2 vragen → 3 contract-adviezen (vast/variabel/dynamisch) met animated result + affiliate CTA.

**Prijs-chart (beste-slimme-stekker-2026.html):** Animated bar chart, IntersectionObserver triggert CSS width-transitie.

**Contract CTA-band alle 5 calculators:** Dark navy cross-sell blok boven footer, Energiekiezer affiliate link.

**Div fixes:**
- `calculator-zonnepanelen.html`: stray `</div>` verwijderd (opens=closes=122)
- `calculator-thuisbatterij.html`: 3 orphaned regels verwijderd (pre-existing mismatch) → 137/137

**Kennisbank bijgewerkt en gepusht:**
- `blogs-gepubliceerd.md`: thuisbatterij-kopen + wasmachine-dynamisch naar hoofdtabel
- `site-structuur.md`: bekende gap sectie verwijderd
- `blogs-in-progress.md`: Indevolt status bijgewerkt
- GitHub Action (`sync-drive.yml`) synct automatisch naar Google Drive na push

**Overige (29 juni 2026 sessie):**
- SEO structured data: FAQPage schema op vragen.html, Review schema op review-pagina's, ItemList op beste-slimme-stekker
- CLAUDE.md.bak toegevoegd aan repo
- amzn.to shortlinks zijn ACCEPTABEL per Remy's beslissing — alleen Marstek (niet op Amazon) is harde uitzondering

### 26 juni 2026 — Prijsupdates, homepage redesign, product buttons

**Prijsupdates (AI check sessie):**
- **smart-lampen.html**: WiZ E27 2-pack top3 €29,99 → €17,99; Philips Hue top3 link → tidd.ly/3SpRP45, prijs €142 → €168; WiZ product card "vanaf €17,99 (2 stuks)", Bol.com knop verwijderd; Tapo L535E 4-pack €80 → €56 (Coolblue), Amazon label "losse lamp €9,99", Bol.com knop verwijderd.
- **homeassistant-energie-besparen.html**: "Slimme stekker Amazon" knop verwijderd uit Energy Socket tip (we praten over HomeWizard, niet generieke stekker).
- **smarthome-p1-meter.html**: HomeWizard P1 meter prijs ~€40 → €24,95 (2 plekken); "Slimmemeterlezer" → "Slimme meterlezer" (correct Nederlands).
- **beste-slimme-stekker-2026.html**: 16A set van 4 prijs €25–€40 → €28,25; Bol.com knop in product card verwijderd (dode link); Bol.com link in Directe Links verwijderd; vergelijkingstabel Tuya → €28,25.
- **plug-in-batterij-laden.html**: Zendure €969 → €1.089; Marstek Amazon niet meer leverbaar → Bol.com (€1.389) + Marstek.nl direct (€1.299).
- **thuisbatterij-top5-2026.html**: Zendure €969 → €1.089, prijs/kWh €403 → €454; Marstek prijs → €1.299–€1.389, prijs/kWh ~€234 → ~€254, knoppen Amazon verwijderd, Bol.com + Marstek.nl toegevoegd; vergelijkingstabel bijgewerkt.
- **thuisbatterij-plug-and-play-2026.html**: Zendure €969 → €1.089; Marstek €1.299–€1.389, knoppen Bol.com + Marstek.nl.

**Homepage redesign (index.html):**
- Verwijderd: Actuele tarieven blok (gas/stroom/jaarrekening/saldering), "Waarom nu thuisbatterij" promo (3 cards), Review spotlight HomeWizard, FAQ (6 vragen), Blog grid (6 artikelen), Partners sectie (6 logo's), Contact sectie, Deel-knoppen (WhatsApp/Facebook/LinkedIn/X), Smarthome protocollen uitleg, Smarthome DIY-panel.
- Toegevoegd: 3 thema-ingangen (🔋 Plug-in thuisbatterij met groene border / ⚡ Energiecontract / 🏠 Smarthome producten), 3 artikelen grid (saldering + dynamisch + thuisbatterij-top5) + "Bekijk alle artikelen" knop, affiliate sectie ingekort naar 3 cards (Energiekiezer, Frank Energie, Vattenfall).

### 26 juni 2026 — Nieuwe pagina stroomprijs record + nieuwe onderkant sitebreed + smarthome hub rebuild
- **stroomprijs-record-juni-2026.html**: Nieuwe pagina live. Onderwerp: negatieve stroomprijzen op 24 juni 2026 (€1,20/kWh piek). Checklist doorlopen: og:image fix, hamburger nav, sitemap.xml, blog.html (Energiecontracten sectie), interne link vanuit dynamisch-contract.html.
- **Nieuwe onderkant sitebreed**: Alle 26 artikelpagina's voorzien van nieuw bottom-patroon: compacte pill-links (thema-relevant per pagina, 6 stuks) + 2-koloms CTA-blok (affiliate) + disclaimer-box. Alles op `#F4F7F2` achtergrond, geen harde kleurbreuk. Verving de oude card-grid "Lees ook" secties.
- **smarthome-producten.html volledig herbouwd als hub-pagina**: Van 843 regels productcatalogus (emoji product-images, 3-koloms raster, 6 categorieën, 20+ cards) naar clean hub-page (~350 regels). Nieuwe structuur: keuzehulp-tiles (6 stuks met anchor-links), 4 categorieën (meten / schakelen / thermostaat / opslaan), per categorie 1 hoofdkeuze + 1 alternatief + gids-link, standaard onderkant. Alle amzn.to shortlinks verwijderd: Marstek gebruikt volledige `amazon.nl/dp/B0FN7SDXMR?tag=stekkerslim-21`, overige Amazon-buttons vervangen door Bol.com/Coolblue/HomeWizard affiliate links. Mobile-menu div toegevoegd (ontbrak in oude versie).
- **C:\Users\remy\Downloads\ai check\\**: Map aangemaakt met 12 product-pagina's voor externe AI-review (smarthome-producten, beste-slimme-stekker, smart-lampen, slimme-stekkers, slimme-thermostaat, homewizard reviews ×2, thuisbatterij-top5, plug-and-play, zonder-zonnepanelen, plug-in-batterij-laden, smarthome-p1-meter, smarthome-uitleg).

### 8 juni 2026 — Nieuwe pagina thuisbatterij zonder zonnepanelen + calculator fixes
- **thuisbatterij-zonder-zonnepanelen-2026.html**: Nieuwe pagina live (8 min leestijd). Eerlijke rekensom arbitrage op dynamisch contract, drie product cards (HomeWizard ❌ niet geschikt, Zendure ✅ met Daisycon koop-knop, Marstek ✅ met Amazon koop-knop), CTA-blok Frank Energie + Vandebron, FAQPage schema, BreadcrumbList, Article schema.
- **blog.html**: Nieuw artikel bovenaan Thuisbatterij-sectie als featured row.
- **sitemap.xml**: `thuisbatterij-zonder-zonnepanelen-2026.html` toegevoegd (lastmod 2026-06-08, priority 0.80).
- **wanneer-thuisbatterij-niet-slim.html**: Interne link naar nieuwe pagina in gerelateerde sectie (verving saldering-2027 kaart).
- **Calculator minimum-tarief verlaagd naar €0,08** in alle 5 calculators (was 0,10–0,20). Reden: Remy's inkooaptarief is 13,7 ct, wat niet invoerbaar was. Aangepast in: slider min, range-label, tekstveld min, en alle interne Math.max() clamps.
- **Contract-type presets** toegevoegd aan `calculator-thuisbatterij.html` en `calculator-zonnepanelen.html`: 3 knoppen (Vast / Variabel / Dynamisch) boven de tarief-slider. Preset-waarden: Vast €0,34/€0,09, Variabel €0,28/€0,07, Dynamisch €0,22/€0,05 (inkoop/teruglever).
- **"Nog ruim 6 maanden"** sitebreed doorgevoerd: alle "nog 7 maanden" → "nog ruim 6 maanden" in 14+ bestanden, inclusief meta descriptions en OG tags. Geen enkel exemplaar meer over.
- **Bijgewerkt-datums → juni 2026**: saldering-2027.html, dynamisch-contract.html, energiecontract-vergelijken-2026.html, smarthome-p1-meter.html, terugleverkosten.html, plug-in-batterij-laden.html, beste-slimme-stekker-2026.html, thuisbatterij-top5-2026.html.
- **Pluralvormen**: thuisbatterij-top5-2026.html title + og:title + H1 "thuisbatterij" → "thuisbatterijen"; beste-slimme-stekker-2026.html H1 "slimme stekker" → "slimme stekkers".
- **saldering-2027.html urgency**: "eindigt op 31 december 2026. Heb je zonnepanelen, of overweeg je het nog?" → "stopt op 1 januari 2027. Heb je al zonnepanelen, of overweeg je ze nog?"
- **index.html banner**: "Mei 2026: nog 7 maanden" → "Juni 2026: nog ruim 6 maanden".

### 4 juni 2026 — Innova Energie live, smarthome layout fix, blog cleanup
- **Innova Energie** (Daisycon 15501) live via `fr135.net/c/?si=15501&li=1670745&wi=419188&ws=` — verplaatst van pending naar actief.
- **smarthome-producten.html**: Layout fix.
- **blog.html**: Tapo spotlight gefixed, geen "Nieuw" badges, geen "Binnenkort" sectie.

### 29 mei 2026 — Nieuwe blogpagina energielabel + leeswijzer fixes
- **thuisbatterij-energielabel-2026.html**: Nieuwe pagina gepubliceerd (8 min leestijd). Onderwerp: NTA 8800 update per 29 mei 2026 — vaste thuisbatterij (≥5 kWh, vast aangesloten) telt mee voor energielabel; plug-in modellen niet. Vergelijkingstabel plug-in vs vast, FAQ sectie (FAQPage schema), Article + BreadcrumbList schema. CTA → calculator-thuisbatterij. `og:image` gecorrigeerd van `ogimage.png` naar `og-image.png`.
- **sitemap.xml**: `thuisbatterij-energielabel-2026.html` toegevoegd (lastmod 2026-05-29, priority 0.85).
- **blog.html**: Nieuwe featured rij bovenaan Thuisbatterij-sectie toegevoegd.
- **Interne links**: Link naar energielabel-pagina toegevoegd in gerelateerde-sectie van `thuisbatterij-top5-2026.html`, `wanneer-thuisbatterij-niet-slim.html`, en `thuisbatterij-plug-and-play-2026.html`.
- **calculator-thuisbatterij.html**: GA4 tag toegevoegd, dubbele "Jouw situatie" heading gefixed, nav zoekknop-HTML toegevoegd.
- **calculator-energiekosten.html + calculator-zonnepanelen.html**: nav zoekknop-HTML toegevoegd.

### 27 mei 2026 — Product links, nav-dropdown, Feenstra, Coolblue-verwijdering
- **kwartierprijzen-slimme-stekker.html**: Sonoff/NOUS paragraaf verwijderd.
- **wanneer-thuisbatterij-niet-slim.html**: Jaarafrekening-tip toegevoegd bij de rekensom.
- **thuisbatterij-top5-2026.html**: Zendure-knop gecorrigeerd naar Daisycon (glp8.net). Indevolt bol.com-knop verwijderd. Voetnoot verplaatst.
- **terugleververgoeding-2027.html**: Coolblue thuisbatterij-kaart vervangen door interne kaart → smarthome-producten.html.
- **terugverdientijd-zonnepanelen-2026.html**: 3-koloms CTA + Feenstra zonnepanelen kaart.
- **thuisbatterij-plug-and-play-2026.html**: Nav-dropdown + zoek. Product links: Marstek → Amazon (B0FN7SDXMR), Zendure → Amazon (B0GJ5XBJ6S), Indevolt → thuisbatterij.nl.
- **smarthome-p1-meter.html**: HomeWizard koop-knop toegevoegd. Coolblue P1-kaart verwijderd.
- **plug-in-batterij-laden.html**: Zendure + Indevolt knopteksten gecorrigeerd.

### 26 mei 2026 — Jaaropgave-leeswijzer + fixes + opschoning
- **kwartierprijzen-slimme-stekker.html**: Gefixed (banner, foto-blok, div, affiliate link).
- **blog.html**: "Binnenkort — Meest gevraagd" sectie verwijderd.
- **terugleverkosten.html**: Rekenvoorbeeld herschreven (Jurgen's mail) — standaard vs actief EMS scenario.
- **calculator-energiekosten.html + thuisbatterij + warmtepomp**: Jaaropgave-leeswijzer toegevoegd.
- **Foto-regel vastgelegd**: P1inmeter.jpg, appscreenshot.jpg en doosdisplay.jpg ALLEEN in HomeWizard review-pagina's.

### 21 mei 2026 — Calculator-pagina's: voor/na-tabel + urgency
- **calculator-thuisbatterij.html**: Voor/na rekening-tabel toegevoegd (€1.850 → €920/jaar).
- **calculator-energiekosten.html**: Voor/na-tabel + canonical + urgency banner + title/H1/OG.

### 20 mei 2026 — Nieuwe pagina + bulk updates via GitHub
- **thuisbatterij-plug-and-play-2026.html**: Nieuwe pagina live.
- **Vandebron live** (Daisycon 12134): links toegevoegd aan dynamisch-contract.html + energiecontract-vergelijken-2026.html.
- **Bulk footer/navigatie update**: vele pagina's bijgewerkt.

### Feenstra affiliate — toegevoegd aan 5 pagina's (15 mei 2026)
- calculator-warmtepomp, saldering-2027, calculator-zonnepanelen, zonnestroom-na-2027, calculator-thuisbatterij.

### Eerder (april–mei 2026)
- OG tags toegevoegd aan alle 27+ pagina's (og-image.png 1200x630)
- Frank Energie CTA toegevoegd aan contractpagina's
- HomeWizard Energy Display review live (samenwerking Tamara Huber)
- Review spotlight sectie op homepage + blog.html
- Eerste commissie: 23 april 2026 — €3,97 via HomeWizard (P1 Meter + P1 Splitter), bezoeker uit België

---

## Afgevinkte takenlijsten (oud "Gedaan"-blok)

### Gedaan (24 juli 2026)
- ✅ Redesign: index.html, energiecontract-vergelijken-2026.html, thuisbatterij-top5-2026.html
- ✅ Product schema fix (editorial pages): 4 bestanden gecleand
- ✅ Sticky CTA sitebreed: 35 artikelpagina's
- ✅ WebP afbeeldingen + lazy loading sitebreed
- ✅ Live countdown JS (16 pagina's)
- ✅ Scroll-reveal + hover-lift (40+ pagina's)
- ✅ blog.html: category filter + card-thumbs
- ✅ vragen.html: 5 FAQ items + FAQPage schema
- ✅ over-ons.html: E-E-A-T + reviews + milestone
- ✅ Gaslicht.com CTA: energiecontract-vergelijken + dynamisch-contract
- ✅ Keuzehulp widget: dynamisch-contract.html
- ✅ Prijs-chart: beste-slimme-stekker-2026.html
- ✅ Contract CTA-band: alle 5 calculators
- ✅ Div fixes: calculator-zonnepanelen + calculator-thuisbatterij
- ✅ Kennisbank bijgewerkt (3 MD bestanden) + gepusht → Drive sync via GitHub Action
- ✅ Pagina's toegevoegd aan paginalijst: thuisbatterij-kopen-juli-2026.html + wasmachine-dynamisch-tarief.html

### Gedaan (26 juni 2026)
- ✅ index.html homepage redesign: 9+ secties verwijderd, 3 thema-ingangen, 3 artikelen, 3 affiliate cards
- ✅ Prijsupdates: smart-lampen, homeassistant, smarthome-p1-meter, beste-slimme-stekker, plug-in-batterij-laden, thuisbatterij-top5, thuisbatterij-plug-and-play
- ✅ Marstek Amazon niet meer leverbaar → Bol.com + Marstek.nl direct (3 pagina's bijgewerkt)
- ✅ stroomprijs-record-juni-2026.html: nieuwe pagina live + volledige checklist
- ✅ Nieuwe onderkant (pills + CTA + disclaimer) uitgerold naar alle 26 artikelpagina's
- ✅ smarthome-producten.html: volledig herbouwd als hub-pagina (4 categorieën, keuzehulp-tiles, 2 cards per categorie)
- ✅ ai check map aangemaakt in Downloads met 12 product-pagina's voor review

### Gedaan (8 juni 2026)
- ✅ thuisbatterij-zonder-zonnepanelen-2026.html: nieuwe pagina live
- ✅ blog.html: nieuwe featured row Thuisbatterij-sectie
- ✅ sitemap.xml: nieuw item toegevoegd
- ✅ wanneer-thuisbatterij-niet-slim.html: interne link naar nieuwe pagina
- ✅ Calculator minimum-tarief → €0,08 in alle 5 calculators
- ✅ Contract-type presets toegevoegd aan thuisbatterij + zonnepanelen calculator
- ✅ "Nog ruim 6 maanden" sitebreed (14+ bestanden)
- ✅ Bijgewerkt-datums → juni 2026 (8 pagina's)
- ✅ Pluralvormen thuisbatterijen + slimme stekkers in titels/H1
- ✅ saldering-2027 urgency-tekst aangescherpt

### Gedaan (29 mei 2026)
- ✅ thuisbatterij-energielabel-2026.html: nieuwe pagina
- ✅ sitemap.xml, blog.html, interne links bijgewerkt
- ✅ calculator-thuisbatterij.html: GA4, heading, nav zoekknop
- ✅ calculator-energiekosten.html + zonnepanelen: nav zoekknop

### Gedaan (27 mei 2026)
- ✅ kwartierprijzen, wanneer-thuisbatterij, thuisbatterij-top5, terugleververgoeding, terugverdientijd, plug-and-play, smarthome-p1-meter, plug-in-batterij: zie changelog hierboven

### Gedaan (26 mei 2026)
- ✅ kwartierprijzen-slimme-stekker.html gefixed
- ✅ blog.html binnenkort-sectie verwijderd
- ✅ terugleverkosten.html rekenvoorbeeld herschreven
- ✅ calculator-energiekosten + thuisbatterij + warmtepomp: jaaropgave-leeswijzer
