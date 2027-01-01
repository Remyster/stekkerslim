# StekkerSlim.nl — Project Overzicht
*Laatst bijgewerkt: 16 december 2026 — logboek staat in `CHANGELOG.md`*

## Wat is dit?
Statische HTML/CSS website over energie besparen voor Nederlandse gezinnen. Geen framework, geen build-stap — losse `.html` bestanden via GitHub Pages op **stekkerslim.nl**.

Eigenaar: Remy Egberts | Email: info@stekkerslim.nl | GitHub: Remyster/stekkerslim

## Design systeem
```css
--groen: #00D17A
--navy:  #0B1628
--licht: #F4F7F2
--accent: #FFD23F
```
Fonts: `Outfit` (headings) + `DM Sans` (body) via Google Fonts.
GA4: `G-RKF36BF7DB` — loopt via `cookies.js` (laadt pas na toestemming). Zet op elke pagina `<script src="cookies.js"></script>` in de head, nooit het losse Google-blok.

---

## Contentstrategie — smarthome-cluster prioriteit (24 sept 2026)

Search Console-analyse (16 mnd) liet zien: de thuisbatterij/dynamisch-contract/
energiecontract-vergelijker-pagina's — waar het meeste contentwerk in zit —
trekken vrijwel geen organisch verkeer. Niet door slechte titels/meta, maar
omdat de hoofdzoektermen ("thuisbatterij vergelijken", "dynamisch energiecontract
vergelijken") gedomineerd worden door Frank Energie, Gaslicht.com, Consumentenbond,
EasySwitch en Energienerds.nl. StekkerSlim staat daar niet in de top 9 — met
2-3 uur/week onderhoud niet in te halen.

Wat wél werkt: `smarthome-p1-meter.html` (HomeWizard P1-meter + Home Assistant)
staat op **#4** voor "p1 meter home assistant koppelen", tussen kleine
onafhankelijke smarthome-blogs — een heel andere, winbare concurrentieklasse.
44 van de 130 klikken over 16 maanden komen van deze ene pagina.

**Gevolg voor nieuwe content en ideation (blog-pipeline, social-scan):**
prioriteer onderwerpen in het Home Assistant / P1-meter / smarthome-techniek-
cluster boven nieuwe thuisbatterij- of dynamisch-contract-vergelijkingscontent.
Bestaande thuisbatterij-pagina's laten staan (kosten geen extra tijd), maar er
niet nieuw op inzetten. HomeWizard- en Coolblue-affiliate zijn al live (zie
hieronder) — vooral relevant om in nieuwe smarthome-content te verwerken.
Volledige analyse: `Remy-Vault/Projecten/StekkerSlim.md`, log 24-09-2026.

### De richting in één regel
**We zijn geen energievergelijker. We zijn de site die uitlegt hoe je je eigen
energieverbruik meet en stuurt — met een P1-meter, Home Assistant en slimme
apparaten — en die eerlijk zegt wanneer iets niet loont.**

Dat is geen nieuwe missie maar een scherpere: het is waar de site al wint en waar
Remy's eigen setup het echte materiaal levert. De affiliate-inkomsten blijven uit
contract- en productpartners komen, maar het *verkeer* moet uit de smarthome-hoek
komen. De CTA's gaan dus ín de smarthome-content, niet in vergelijkingspagina's
die niet gevonden worden.

### Beslisregels voor een nieuw idee
Loop deze in volgorde af. Twijfel bij 1 of 2 betekent: niet doen.

1. **Kan een kleine onafhankelijke site hier ranken?** Als de top 10 vol staat met
   Frank Energie, Gaslicht.com, Consumentenbond, EasySwitch of Energienerds: nee.
   Staan er blogs als Smarthomegids.nl, SlimHuys of HAProfs: ja, dat is onze klasse.
2. **Kan Remy dit uit eigen ervaring schrijven?** Eigen metingen, screenshots, een
   fout die hij zelf maakte. Zo niet, dan wordt het navertelde uitleg en daar
   onderscheiden we ons niet mee.
3. **Versterkt het het cluster?** Kan het minstens twee bestaande smarthome-pagina's
   in- en uitlinken? Losse pagina's buiten het cluster helpen niemand.
4. **Pas daarna:** kan er een affiliate-CTA in die eerlijk past bij de inhoud?
   Dit is stap 4, niet stap 1. Een pagina die niet gevonden wordt, converteert nul.

### Wat we bewust níet meer doen
- Nieuwe vergelijkingspagina's voor thuisbatterijen, energiecontracten of leveranciers.
- Bestaande thuisbatterij-pagina's verder uitbreiden of herschrijven, tenzij er een
  feitelijke fout of verouderde prijs in staat (dat blijft `/qa-audit`-werk).
- Content kiezen op affiliate-commissie in plaats van op vindbaarheid.

### Wat we in plaats daarvan doen
- **Bestaande winnaars dieper maken.** Rankt een pagina, dan is hij de investering
  waard. `smarthome-p1-meter.html` is op 24 sept van 1392 naar 2908 woorden gegaan
  precies om deze reden. Dit gaat vóór nieuwe pagina's schrijven.
- **Eigen bewijs toevoegen.** De smarthome-pagina's zijn nu sterk op uitleg en zwak
  op eigen meetdata. Screenshots en cijfers uit Remy's eigen Home Assistant zijn het
  belangrijkste dat ontbreekt, en het enige wat de grote sites niet kunnen kopiëren.
- **Het cluster uitbreiden langs praktische problemen**, niet langs zoekwoorden:
  waar lopen mensen vast met een P1-meter, ESPHome, Zigbee, een warmtepomp of een
  laadpaal in Home Assistant.

### Wanneer herzien we dit?
Opnieuw tegen de data houden bij de volgende Search Console-analyse, en in elk geval
als een van deze dingen gebeurt: het smarthome-cluster groeit niet in klikken over
~3 maanden (dan is de aanname fout), of een thuisbatterij-pagina begint alsnog
spontaan te ranken (dan was de concurrentie-inschatting te pessimistisch). De
nulmeting is: 130 klikken over 16 maanden, waarvan 44 van `smarthome-p1-meter.html`.

---

## Affiliate netwerken & IDs
| Netwerk | ID |
|---------|-----|
| Daisycon | 419188 |
| Awin | 2816288 |
| Amazon Associates | stekkerslim-21 |
| Bol.com | 1510756 |

### Affiliate links — LIVE & ACTIEF
| Partner | Netwerk | Link/ID |
|---------|---------|---------|
| HomeWizard | Daisycon 18407 | `partner.homewizard.com/c/?si=18407&li=1795784&wi=419188` |
| Essent consument | Daisycon 9787 | `lt45.net/c/?si=9787&li=1437653&wi=419188` |
| Vattenfall | Daisycon 2036 | `lt45.net/c/?si=2036&li=119986&wi=419188` |
| Frank Energie | Daisycon 16978 | `jf79.net/c/?si=16978&li=1731992&wi=419188` |
| Essent Zakelijk | Daisycon 13190 | `lt45.net/c/?si=13190&li=1579477&wi=419188` |
| Energiekiezer | Awin 68288 | `awin1.com/cread.php?awinmid=68288&awinaffid=2816288` |
| Gaslicht.com | Awin 8520 | `awin1.com/cread.php?awinmid=8520&awinaffid=2816288` |
| Coolblue | Awin 85161 | `awin1.com/cread.php?awinmid=85161&awinaffid=2816288` |
| Coolblue Energie | Awin 85163 | `tidd.ly/4v0P2x4` |
| Amazon | Associates | `amazon.nl/dp/[ASIN]?tag=stekkerslim-21` — gebruik volledige link, niet amzn.to shortlinks |
| Bol.com | 1510756 | `partner.bol.com/click/...` |
| AliExpress | Daisycon 7630 | `ds1.nl/c/?si=7630&li=1354896&wi=419188` |
| Coen⁺ (voorheen CVtotaal) | Daisycon 14618 | `rkn3.net/c/?si=14618&li=1629338&wi=419188&ws=&dl=` — cv-ketels, warmtepompen, radiatoren, airco. 4–5% commissie, attributie 100 dagen |
| Essent Laadpassen | Daisycon 19834 | `glp8.net/c/?si=19834&li=1847638&wi=419188&ws=` — €20 per lead, attributie 14 dagen. Geen deeplink mogelijk, alleen vaste tekstlinks/banners |
| Feenstra | Awin 25642 (zonnestroomboiler) + tidd.ly shortlinks | Hybride warmtepomp: `tidd.ly/4nyh7bI` · Zonnepanelen: `tidd.ly/4nF1kYI` · Thuisbatterij: `tidd.ly/4tE0Q6i` · Zonnestroomboiler: `awin1.com/cread.php?awinmid=25642&awinaffid=2816288&campaign=Feenstra+NL` |
| Vandebron | Daisycon 12134 | Dynamisch: `lt45.net/c/?si=12134&li=1535052&wi=419188&ws=&dl=energie%2Fenergiecontract%2Fdynamisch` · Variabel: `...variabel` · Vast: `...vast` |
| Innova Energie | Daisycon 15501 | `fr135.net/c/?si=15501&li=1670745&wi=419188&ws=` |
| Zendure NL | Daisycon 20779 | `glp8.net/c/?si=20779&li=1881195&wi=419188&ws=&dl=products%2Fzendure-solarflow-2400-ac-plus%3Fvariant%3D48055928717567` ✅ goedgekeurd |
| Indevolt | Awin 110350 | `awin1.com/cread.php?awinmid=110350&awinaffid=2816288&ued=https%3A%2F%2Fnl.indevolt.com%2Fproducts%2Fsolidflex-3000-ac-thuisbatterij` — kortingscode STEKKERSLIM5 (−5%) |

### Bekende product links
| Product | Kanaal | Link | Prijs |
|---------|--------|------|-------|
| Marstek Venus E 3.0 | Bol.com (affiliate) | ❌ verwijderd 16-12-2026 — "incl. P1-meter" niet meer leverbaar op Bol, alle Bol-knoppen weg | — |
| Marstek Venus E 3.0 | Marstek.nl (direct, geen affiliate) | `marstek.nl/product/marstek-venus-e-3-0-plug-charge-thuisbatterij-5-12-kwh-incl-p1-meter/` | €1.049 laatste voorraad, op = op (gecheckt 23-12-2026, binnen site-range €1.049–€1.300) |
| Zendure SolarFlow 2400 AC+ | Daisycon 20779 (goedgekeurd) | `glp8.net/c/?si=20779&li=1881195&wi=419188&ws=&dl=products%2Fzendure-solarflow-2400-ac-plus%3Fvariant%3D48055928717567` | €849 actie (adviesprijs €1.289, gecheckt 23-12-2026) |
| Indevolt SolidFlex 3000 AC | Awin 110350 (affiliate) | zie tabel hierboven — code STEKKERSLIM5 voor 5% korting | €749 actie (adviesprijs €1.099, gecheckt 23-12-2026, binnen site-range €749–€1.099) |

⚠️ **Marstek Venus E 3.0 is NIET meer leverbaar via Amazon** (ASIN B0FN7SDXMR). En sinds 16-12-2026 ook niet meer via Bol.com (niet leverbaar). Alleen Marstek.nl direct (`rel="noopener"`, geen affiliate). Overstap naar de Venus E 4.0 bewust niet gedaan: valt onder "thuisbatterij-pagina's niet uitbreiden".

### Affiliate — PENDING
- Pricewise Energie (Daisycon 18646) — **aangevraagd 6 okt 2026**, wacht op beoordeling door de adverteerder (duurt een paar dagen). De eerdere notitie "goedgekeurd juli 2026" klopte niet: de media Stekkerslim was nooit aangemeld bij deze campagne
- Tado (Awin 86413) — status onbekend, Awin niet gecontroleerd sinds juli 2026

### Affiliate — VERVALLEN
- Vaillant (Daisycon 20260) — campagne bestaat niet meer, Daisycon geeft "Program not found" (gecontroleerd 6 okt 2026)

### Affiliate — GOEDGEKEURD (nieuw juli 2026)
- Frank Energie (Daisycon 16978) — goedgekeurd juli 2026, al live via jf79.net

⚠️ **Les (6 okt 2026):** de statussen in dit bestand liepen fors uit de pas met de
werkelijkheid in Daisycon. CVtotaal was hernoemd naar Coen⁺ en niet aangemeld,
Pricewise stond als "goedgekeurd" maar was nooit aangemeld, Essent Laadpassen stond als
"pending" maar kon gewoon direct aangemeld worden, en Vaillant bestond niet meer.
Controleer affiliate-status in Daisycon zelf voordat je hem hier overneemt.

### Review partnerships
- **Indevolt SolidFlex 3000 AC** — product + P1 meter ontvangen, review live op `indevolt-solidflex-3000-review.html`. Affiliate live (Awin 110350) met kortingscode STEKKERSLIM5 (−5%), toegevoegd aan calculator-thuisbatterij.html (12 augustus 2026). Contract getekend als particulier (geen BTW/KvK).
- **Marstek Venus E Mini** — vroege partnershipgesprekken, contact Vivi. Nog geen content-commitment.

### Affiliate — AFGEWEZEN
Independer, Eneco, Milieucentraal

---

## Pagina's — volledig overzicht
| Type | Bestand | Status |
|------|---------|--------|
| Homepage | `index.html` | Live |
| Blog overzicht | `blog.html` | Live |
| Calculator zonnepanelen | `calculator-zonnepanelen.html` | Live |
| Calculator energiekosten | `calculator-energiekosten.html` | Live |
| Calculator thuisbatterij | `calculator-thuisbatterij.html` | Live |
| Calculator laadpaal | `calculator-laadpaal.html` | Live |
| Calculator warmtepomp | `calculator-warmtepomp.html` | Live |
| Energiebespaar calculator | `energiebespaar-calculator.html` | Live — gepubliceerd 4 augustus 2026 |
| Thuisbatterij simuleren Home Assistant | `thuisbatterij-simuleren-home-assistant.html` | Live — gepubliceerd 5 augustus 2026 |
| Saldering 2027 | `saldering-2027.html` | Live |
| Terugleverkosten | `terugleverkosten.html` | Live |
| Terugleververgoeding 2027 | `terugleververgoeding-2027.html` | Live |
| Zonnestroom na 2027 | `zonnestroom-na-2027.html` | Live |
| Dynamisch contract | `dynamisch-contract.html` | Live |
| Energiecontract vergelijken | `energiecontract-vergelijken-2026.html` | Live |
| Beste slimme stekker 2026 | `beste-slimme-stekker-2026.html` | Live |
| P1 meter smarthome | `smarthome-p1-meter.html` | Live |
| Slimme thermostaat | `slimme-thermostaat-installeren.html` | Live |
| Home Assistant energie | `homeassistant-energie-besparen.html` | Live |
| Smarthome uitleg | `smarthome-uitleg.html` | Live |
| Smarthome producten | `smarthome-producten.html` | Live |
| Slimme stekkers | `slimme-stekkers.html` | Live |
| Smart lampen | `smart-lampen.html` | Live |
| Thuisbatterij top 5 | `thuisbatterij-top5-2026.html` | Live |
| Terugverdientijd zonnepanelen | `terugverdientijd-zonnepanelen-2026.html` | Live |
| Wanneer thuisbatterij niet slim | `wanneer-thuisbatterij-niet-slim.html` | Live |
| HomeWizard Energy Display review | `homewizard-energy-display-review.html` | Live |
| HomeWizard Energy Display deel 2 | `homewizard-energy-display-deel2.html` | Live |
| Dynamisch contract + zonnepanelen + batterij | `dynamisch-contract-zonnepanelen-thuisbatterij.html` | Live |
| Thuisbatterij plug-and-play 2026 | `thuisbatterij-plug-and-play-2026.html` | Live |
| Kwartierprijzen slimme stekker | `kwartierprijzen-slimme-stekker.html` | Live |
| Thuisbatterij energielabel 2026 | `thuisbatterij-energielabel-2026.html` | Live |
| Plug-in batterij laden | `plug-in-batterij-laden.html` | Live |
| Thuisbatterij zonder zonnepanelen | `thuisbatterij-zonder-zonnepanelen-2026.html` | Live |
| Stroomprijs record juni 2026 | `stroomprijs-record-juni-2026.html` | Live |
| Loont plug-in thuisbatterij 2026 | `loont-plug-in-thuisbatterij-2026.html` | Live — 13 min, gepubliceerd 21 jun 2026 |
| Netcongestie uitgelegd | `netcongestie-uitgelegd.html` | Live — 5 min, gepubliceerd jun 2026 |
| Tapo P115 vs P410M review deel 1 | `tapo-p115-p410m-review.html` | Live — 5 min, gepubliceerd 27 mei 2026 (gratis ontvangen van Tapo) |
| Tapo P115 vs P410M eindoordeel deel 2 | `tapo-p115-p410m-eindoordeel.html` | Live — 8 min, gepubliceerd 15 jun 2026 (gratis ontvangen van Tapo) |
| Thuisbatterij kopen juli 2026 | `thuisbatterij-kopen-juli-2026.html` | Live — gepubliceerd juli 2026 |
| Wasmachine dynamisch tarief | `wasmachine-dynamisch-tarief.html` | Live — gepubliceerd juli 2026, CTA-fix 16 juli |
| Thuisbatterij kopen beslisvolgorde | `saldering-2027-thuisbatterij-beslisvolgorde.html` | Live — gepubliceerd 28 juli 2026, titel herzien 29 juli 2026 |
| Zonnepanelen onderpresteren | `zonnepanelen-onderpresteren.html` | Live — gepubliceerd 24 augustus 2026 |
| Zonnestroom zelf gebruiken zonder thuisbatterij | `zonnestroom-zelf-gebruiken-zonder-thuisbatterij.html` | Live — gepubliceerd 9 september 2026 |
| Indevolt SolidFlex 3000 AC review deel 1 | `indevolt-solidflex-3000-review.html` | Live — reviewsamenwerking, affiliate Awin 110350 |
| Indevolt SolidFlex 3000 AC app-review deel 2 | `indevolt-solidflex-3000-app-review.html` | Live — gepubliceerd 26 augustus 2026 |
| Sluipverbruik meten en oplossen | `sluipverbruik-meten-oplossen.html` | Live — gepubliceerd 2 september 2026 |
| Misleidende thuisbatterij-verkoop herkennen | `misleidende-thuisbatterij-verkoop-herkennen.html` | Live — gepubliceerd 23 september 2026, bewust zonder affiliate-link |
| Smartstuff W1MC review | `smartstuff-w1mc-review.html` | Live — gepubliceerd 16 december 2026, gratis ontvangen, geen affiliate, eigen meetdata naast HomeWizard |
| Over ons | `over-ons.html` | Live |
| Privacy | `privacy.html` | Live |
| Vragen | `vragen.html` | Live |

---

## Logboek

Wat er wanneer veranderd is en waarom staat in **`CHANGELOG.md`**, nieuwste bovenaan.
Zet nieuwe entries dáár, niet hier. Dit bestand houdt alleen de actuele regels, de
strategie, de affiliate-gegevens en de open punten bij, zodat het klein blijft: het
wordt bij elke sessie in zijn geheel ingeladen.

---

## Open punten
*(Bijgewerkt: 11 oktober 2026)*

### URGENT — volgende sessie fixen
*(geen open urgent items)*

### Nog te doen — smarthome-cluster (prioriteit sinds 24 sept 2026)
- ⚠️ **Indexering aanvragen voor `smarthome-p1-meter.html` — nog NIET gelukt.** Op 24 sept geprobeerd, maar Search Console gaf "Quotum overschreden": het dagquotum was al op door de 11 aanvragen van de QA-audit op 23 sept. **Opnieuw doen zodra het quotum reset.** Daarna eventueel `index.html` en `blog.html` (titel gewijzigd); de overige 6 pagina's kregen alleen links erbij en zijn het quotum niet waard. **Les: plan indexeringsaanvragen niet op de dag ná een QA-audit.**
- **Géén sitemap-resubmit nodig.** Nagekeken in het Sitemaps-rapport op 24 sept: `sitemap.xml` is verzonden 16 sept, laatst gelezen 21 sept, status Succesvol, 46 ontdekte pagina's — precies het aantal in de repo. Google leest hem dus op eigen schema. Zie de checklist "Bestaande pagina bijgewerkt" in `Kennisbank/seo-richtlijnen.md`
- **Niet schrikken van "geen verwijzende sitemaps gevonden" in URL-inspectie.** Die melding stond bij `smarthome-p1-meter.html`, samen met "verwijzende pagina: geen gedetecteerd" en laatste crawl 9 juli 2025. Dat zijn stale velden: ze tonen de toestand bij de laatste crawl van die URL, en die was ruim vóór de sitemap-indiening. Geen fout, niet op jagen
- **Volgende content hoort in dit cluster.** ✅ Eigen meetdata/screenshots op `smarthome-p1-meter.html` zijn toegevoegd (14 okt 2026). Nog open: de placeholder "Mijn eigen resultaten" in `thuisbatterij-simuleren-home-assistant.html` vullen — dat is nog steeds een leeg blok op een cluster-pagina
- **`dateModified` in de Article-schema's loopt op 16 pagina's uit de pas met `sitemap.xml`** (bijv. `terugleverkosten.html`: schema 2026-03-01, sitemap 2026-08-08). Dit is oude drift van eerdere sessies, niet van 24 sept — de 9 pagina's van die ronde zijn wél in sync. **Niet blind gelijktrekken:** bij `plug-in-batterij-laden.html` is het schema juist nieuwer dan de sitemap (08-12 vs 08-08), dus per pagina bekijken welke van de twee de echte datum is. Kandidaat voor een aparte opruimronde, niet voor een bulk-actie
- **SlimmeLezer Mini zelf testen** (sinds 11 okt 2026 binnen): stabiliteit ESPHome-koppeling en HA-herkenning, daarna eigen meetdata/screenshots toevoegen aan `smarthome-p1-meter.html`. Tot dan geen testresultaten claimen
- **`_SP`-zoekarray mist nog 9 pagina's** (indevolt ×2, misleidende, netcongestie, stroomprijs-record, wasmachine, zonnepanelen-onderpresteren, zonnestroom-zelf-gebruiken, thuisbatterij-energielabel/-zonder-zonnepanelen). Hoort bij de geplande `search-index.js`-refactor, niet nog een keer 42 bestanden patchen

### Nog te doen
- **Essent Laadpassen (19834): geplaatst op 6 okt 2026** in `calculator-laadpaal.html`, in een tip-box onder de bestaande alinea over snellaadtarieven
- **Coen⁺ (Daisycon 14618): link binnen, bewust nergens geplaatst.** `calculator-warmtepomp.html` heeft al twee offerte-CTA's voor warmtepompen (Feenstra + Vattenfall); een derde installateur helpt de lezer niet en verwatert de keuze. Pas plaatsen als er een pagina komt waar cv-ketels of airco inhoudelijk centraal staan
- Pricewise Energie (Daisycon 18646): aangevraagd 6 okt 2026, wacht op beoordeling — daarna link ophalen
- Tado (Awin 86413): status nog te controleren. **Awin is voor Claude niet toegankelijk** (vraagt wachtwoord), dus dit moet Remy zelf doen
- DMARC/SPF fix nog te doen in Hostnet DNS (p=reject → p=none + SPF include:_spf.google.com)
- smarthome-p1-meter.html Zigbee card: besloten puur informatief te houden, geen knop nodig
- Sitemap resubmitten: alleen nodig als er URL's zijn bijgekomen of verwijderd, niet na elke push met tekstwijzigingen (Remy doet dit zelf via Search Console)

---

## Technische regels (niet vergeten)
- Alle affiliate links: `rel="noopener sponsored"`
- Nooit hele repo zippen — alleen gewijzigde bestanden
- Na elke push: sitemap resubmitten in Search Console als nieuwe pagina's
- CSS per pagina inline (geen gedeeld stylesheet)
- Afbeeldingen: max-width + loading="lazy" op alle img tags
- **OG image**: gebruik altijd `og-image.png` (niet `ogimage.png` — dat is de verkeerde naam)
- **Foto's P1inmeter.jpg / appscreenshot.jpg / doosdisplay.jpg**: ALLEEN gebruiken in `homewizard-energy-display-review.html` en `homewizard-energy-display-deel2.html`. Nooit elders — dit zijn review-foto's van de samenwerking met Tamara Huber.
- **Gele urgency-banner stijl**: gebruik `background:#FEF3C7;border-bottom:1px solid #F59E0B`. Geen `linear-gradient(135deg,#FFD23F,#FFB800)`.
- **Amazon links**: amzn.to shortlinks zijn ACCEPTABEL — ze werken gewoon. Enige uitzondering: Marstek Venus E 3.0 staat niet meer op Amazon, dus nooit een Amazon/amzn.to link voor Marstek gebruiken.
- **Marstek Venus E 3.0**: NIET meer op Amazon en niet meer op Bol.com (16-12-2026). Alleen Marstek.nl direct (€1.299, `rel="noopener"` zonder sponsored).
- **Calculator minimum tarief**: alle stroomtarief-sliders staan op min €0,08 (gefixt 8 juni 2026 — was 0,10–0,20, blokkeerde lage dynamische tarieven).
- **Directe links (niet-affiliate)**: `rel="noopener"` alleen, geen `sponsored`. Geldt voor Marstek.nl, thuisbatterij.nl en andere niet-affiliate verkopers.

## Affiliate link patroon
```html
<a href="https://www.awin1.com/cread.php?awinmid=68288&awinaffid=2816288&ued=https%3A%2F%2Fwww.energiekiezer.nl%2F"
   target="_blank" rel="noopener sponsored">Tekst →</a>
```

---

## Checklist nieuwe pagina — elke keer

### Tijdens bouwen
- [ ] Canonical tag aanwezig (`<link rel="canonical" href="https://stekkerslim.nl/bestandsnaam.html">`)
- [ ] OG tags aanwezig: `og:title`, `og:description`, `og:image` (gebruik `og-image.png`)
- [ ] `<title>` bevat het exacte zoekwoord
- [ ] `<h1>` bevat het exacte zoekwoord
- [ ] Minimaal 500 woorden content
- [ ] Minimaal 1 affiliate link of CTA
- [ ] `<script src="cookies.js"></script>` in de head (cookiekeuze + GA4), geen los Google-blok

### Na publicatie
- [ ] Pagina toegevoegd aan `sitemap.xml`
- [ ] Pagina toegevoegd aan `blog.html` (blogoverzicht)
- [ ] Interne link naar nieuwe pagina vanuit een bestaande relevante pagina
- [ ] Sitemap resubmitten in Google Search Console
