# Backlink outreach — smarthome-cluster

Doel: losse, persoonlijke e-mails naar Nederlandse smarthome/Home Assistant/P1-sites
om te vragen of ze willen linken naar `smarthome-p1-meter.html` (de winnende pagina
uit de contentstrategie van 24 sept 2026). Puur een linkverzoek, geen samenwerking/
productruil, geen affiliate-inzet. Ontstaan op 28 sept 2026 nadat social-scan op
Reddit structureel bleef falen (browser-issue) — Remy wilde als alternatief bedrijven
benaderen i.p.v. op fora/social te reageren.

## Verstuurd (28 sept 2026) — door Remy, via eigen mail
| # | Site | Contact | Gelinkte pagina | Status |
|---|------|---------|------------------|--------|
| 1 | Smarthomegids.nl | contactformulier | smarthome-p1-meter.html | Verstuurd, reactie afwachten |
| 2 | HAProfs.com (Smart Gateways B.V.) | support@smartgateways.nl | smarthome-p1-meter.html | **Reactie 30 sept**: Roel van Wanrooy (eigenaar) staat open voor een link, maar wil in ruil een inhoudelijke productaanbeveling van Smart Gateways op de site. Geweigerd (geen ongeteste aanbevelingen, zie contentregels CLAUDE.md) — tegenvoorstel gestuurd: eerlijke vergelijkingsreview als zij een testunit sturen, zelfde model als HomeWizard/Indevolt/Tapo. Reactie afwachten. |
| 3 | homeassistanttips.nl | info@homeassistanttips.nl | smarthome-p1-meter.html | Verstuurd, reactie afwachten |
| 4 | SlimHuys.nl | hallo@slimhuys.nl | smarthome-p1-meter.html | Verstuurd, reactie afwachten |
| 5 | Zuidwijk.com | configs@zuidwijk.com | smarthome-p1-meter.html | **Reactie 30 sept**: Marcel Zuidwijk reageerde positief en meldde een feitelijke fout in de DSMR-tabel (DSMR 4 levert wél stroom via P1, max 100mA — pagina zei ten onrechte "nee"). Gecorrigeerd op smarthome-p1-meter.html (tabel + troubleshooting + FAQ, dateModified + sitemap lastmod → 2026-09-30). **Geen link te verwachten** — Marcel linkt principieel niet naar sites waar ook zijn concurrentie wordt aangeboden. Biedt wel aan gratis een SlimmeLezer Mini (eigen open-source P1-dongle, ESP32C3, github.com/zuidwijk/SlimmeLezer) op te sturen om te testen, geen tegenprestatie gevraagd. Remy heeft geaccepteerd, adres verstuurd 30 sept, Mini onderweg. **Verzonden 7 okt**: order #32512, SlimmeLezer Mini, € 22,25 met 100% korting, PostNL T&T 3SMYPA615220130. Review-kans zodra hij binnen is (zelfde model als HomeWizard/Indevolt/Tapo), geen SEO-doel. |

### Follow-up 16 dec 2026 — linkverzoek met de W1MC-review als nieuw aanbod
| Site | Contact | Status |
|------|---------|--------|
| Smartstuff (Martijn) | info@smart-stuff.nl | Door Remy zelf gemaild 16 dec: review staat live. Reactie afwachten |
| Indevolt (Jasmine) | partnership@indevolt.com, bestaande reviewthread | Verstuurd 16 dec: verzoek om link naar deel 1 + deel 2 vanaf productpagina/reviews/blog. Reactie afwachten |
| homeassistanttips.nl | info@homeassistanttips.nl | Follow-up 16 dec in de thread van 28 sept, met W1MC-review + P1-gids. Reactie afwachten |
| SlimHuys.nl (Robin) | hallo@slimhuys.nl | Follow-up 16 dec in de thread van 28 sept, met W1MC-review + P1-gids. Reactie afwachten |
| Smarthomegids.nl | contactformulier | Niet opnieuw benaderd: alleen een formulier, browser hing deze sessie |

⚠️ De drie mails van 16 dec gingen via de Gmail-connector en dus vanaf **remyegberts@gmail.com**, niet vanaf het alias: de connector kan geen afzender kiezen. Voor mail namens de site voortaan via Gmail in de browser (alias selecteren) of Remy laten versturen.

Niet gedaan uit Remy's plan van 16 dec: energienerds.nl (grote concurrent, linkt niet), thuisbatterij.nl (al eerder benaderd), Marstek (reageert niet sinds okt). iotdomotica.nl, slimhuistech.nl en thuisbatterijgids.net eerst op bestaan en contactadres controleren.

## Productoutreach-ronde (6 okt 2026) — reviewsamples, geen linkverzoek
Aparte ronde, ander doel: hardwarefabrikanten in het smarthome-cluster vragen om een
reviewsample. Eerdere outreach zat volledig in de batterijhoek; dit is de eerste keer
in de HA/ESPHome-hoek.

| Site | Contact | Status |
|------|---------|--------|
| Athom Technology | info@athom.tech (Peter Sun) | **Reactie 8 okt 04:18**: stuurt een sample, vroeg om adres + model. Zelfde dag beantwoord: ESP32-C3 EU Plug V3 (ESPHome, 16A, HLW8032), verzoek om 2 stuks zodat de onderlinge meetspreiding tussen twee identieke stekkers getest kan worden naast de P1-meter. Drie vragen meegestuurd die vóór publicatie beantwoord moeten zijn: (1) komt de randaarde door — NL-sockets zijn type F en wasmachine/vaatwasser moeten geaard, Athom vermeldt dit nergens; (2) staat ESPHome voorgeïnstalleerd, is de BLE-proxy standaard aan, en is de YAML ergens gepubliceerd om naar te linken; (3) eigen webshop of AliExpress-winkel, en wat kost het inclusief verzending en invoerrechten naar NL. Vastgelegd: we vermelden dat het sample gratis was en sturen geen concept vooraf ter goedkeuring. Wachten op verzending. |
| Shelly | — | Verstuurd 6 okt, nog geen reactie |
| SMLIGHT | — | Verstuurd 6 okt, nog geen reactie |
| Tibber | — | Verstuurd 6 okt, nog geen reactie |

⚠️ **Let op bij antwoorden:** de Athom-reply ging per ongeluk uit vanaf
remyegberts@gmail.com in plaats van het info@stekkerslim.nl-alias waarmee de eerste
mail verstuurd was. Selecteer het alias in de afzender-dropdown vóór het typen.

## Nog niet verstuurd — bewust overgeslagen deze ronde
| # | Site | Contact | Reden |
|---|------|---------|-------|
| 6 | Robbshop.nl | servicedesk@robbshop.nl | Niet gedaan, kan later alsnog |
| 7 | The Smart Home Blog (voorheen domotica-blog.nl) | contactformulier op hellosmarthome.nl | Niet gedaan, kan later alsnog |

## Kandidaten-onderzoek (niet uitgeput — bij een volgende ronde breder zoeken)
Deze 7 kwamen uit een eerste, niet-uitputtende zoekronde op basis van de sites die
al in CLAUDE.md genoemd stonden als vergelijkbare concurrentieklasse (Smarthomegids.nl,
SlimHuys, HAProfs) plus een paar extra gevonden via zoeken (homeassistanttips.nl,
Zuidwijk.com, Robbshop.nl, The Smart Home Blog). Nog niet gezocht: bredere lijst via
bijv. Google op "p1 meter home assistant" influencers/blogs, YouTube-makers, of
andere DSMR/P1-hardwareverkopers.

## Vervolg
- Reacties bijhouden in dit bestand (wie linkt, wie niet, wie reageert helemaal niet).
- Bij een volgende ronde: overwegen 6 en 7 alsnog te versturen, en/of breder zoeken
  naar meer kandidaten.
- Zie ook `Kennisbank/social-scan-bronnen.md` — Reddit is als bron gestopt (browser-
  issue, structureel, niet incidenteel), dit is het alternatief daarvoor.

## Kandidaten ronde 2 (23 okt 2026) — webonderzoek, nog niets verstuurd
Gevonden via zoeken; contactgegevens en partnerprogramma's zijn NIET geverifieerd
(geen e-mailadressen verzonnen — eerst op de eigen site zoeken). Al eerder benaderd
en dus overgeslagen: Zendure, Sessy, Hombli, Quatt, Anker SOLIX, Sonoff, Zonneplan,
EcoFlow, Marstek, thuisbatterij.nl, Vattenfall, Athom Technology, Shelly, SMLIGHT,
Tibber, everHome, Zuidwijk, HAProfs, Smarthomegids, SlimHuys, homeassistanttips.nl.

| Prio | Bedrijf | Soort | Waarom | Kanttekening |
|------|---------|-------|--------|--------------|
| 1 | Homey Energy Dongle (Athom B.V., Eindhoven — niet Athom Technology) | P1-dongle, €39, verkocht via Coolblue/MediaMarkt | Past in P1-cluster, derde P1-lezer naast HomeWizard en SlimmeLezer | Homey-ecosysteem, minder open dan ESPHome; Coolblue-affiliate bestaat al |
| 1 | Smartstuff (Ultra X2 / Ultra Mini dongle) | P1-dongle, ESPHome/HA/Homey | Zelfde vergelijking als SlimmeLezer | Details alleen uit een communitypagina, eerst productsite checken |
| 2 | plan-d-io P1-dongle | Open-source P1-hardware | Past bij "zelf meten en sturen" | Wie verkoopt in NL is onduidelijk |
| 2 | SmartHomeShop (P1MeterKit) | P1-kit voor ESPHome | Cluster-fit | Winkel/herkomst niet gecheckt |
| 2 | Plugwise (Smile P1) | NL-bedrijf, officiële HA-integratie | Lokaal, NL-markt | Nog geen reviewplan |
| 3 | Jackery SolarVault 3 (NL-launch maart 2026, via groothandels) | Plug-in/AC-batterij, buitenlands, verkoopt in NL | Groeit hard volgens Solar Magazine | Richt zich op installateurs; hun affiliate (elders) verbiedt vergelijkbare producten promoten — botst met onze onafhankelijkheid |
| 3 | Sigenergy (Sigenmate) | Batterij, buitenlands, op Bright Energy Party | NL-aanwezigheid | Vooral installateursmarkt |
| 3 | Bluetti | Batterij, via NL-webshops | Verkoopt in NL | Geen NL-partnerprogramma gevonden |
| 3 | ThuisbatterijNederland.nl (Nieuw-Vennep) | Merkonafhankelijke installateur | Mogelijke linkruil/doorverwijzing voor installatievragen | Thuisbatterij-hoek, buiten de cluster-prioriteit |
| 4 | Smappee (BE) | P1-module | Verkoopt in NL | Cloud-API nodig in HA, botst met "lokaal"-lijn |
| 4 | Solar Magazine (industry register) | Vakmedia | Mogelijk vermelding | Voorwaarden/kosten onbekend |

Geen nieuwe Daisycon/Awin-campagnes gevonden voor Jackery, Bluetti, Growatt, Sigenergy of
Anker in NL (zoekresultaten dun) — direct in Daisycon zoeken voordat je dit aanneemt.

### Verstuurd 23 okt 2026 (info@stekkerslim.nl) — reviewsamples, ronde 2
| Bedrijf | Adres | Taal | Vraag | Status |
|---------|-------|------|-------|--------|
| Homey (Athom B.V.) | info@homey.app (algemeen adres, geen press-adres gevonden) | NL | Energy Dongle als reviewsample + vraag naar partnerprogramma voor contentmakers | Verstuurd, geen reactie |
| Smartstuff | info@smart-stuff.nl | NL | P1-dongle als reviewsample, model naar hun keuze | Verstuurd, geen reactie |
| Jackery | marketing.eu@jackery.com | EN | SolarVault 3 als reviewsample, model naar hun keuze | Verstuurd, geen reactie |
Zelfde opzet als eerdere rondes: gratis ontvangen vermelden, geen concept vooraf, bereik eerlijk bescheiden genoemd. Niet verstuurd: plan-d-io, SmartHomeShop, Plugwise, Sigenergy, Bluetti, ThuisbatterijNederland.nl.

### Verstuurd 23 okt 2026 (info@stekkerslim.nl) — aanvulling, 3 extra
| Bedrijf | Adres | Taal | Vraag | Status |
|---------|-------|------|-------|--------|
| Innr (NL, Zigbee-stekkers/lampen) | service@innr.com (enige gevonden adres) | NL | Slimme stekker (bij voorkeur met verbruiksmeting) als reviewsample + partnerprogramma | Verstuurd, geen reactie |
| ThuisbatterijNederland.nl | info@thuisbatterijnederland.nl | NL | Wederzijdse verwijzing zonder betaling of aanbevelingsplicht (wij linken bij installatievragen, zij naar P1/HA-uitleg) | Verstuurd, geen reactie |
| Victron Energy Benelux | salesbenelux@victronenergy.com | NL | Praktijkverslag Victron + Home Assistant, klein meet-/communicatieproduct in bruikleen, of doorverwijzing | Verstuurd, geen reactie |
Niet gemaild: Plugwise (alleen contactformulier), SmartHomeShop (alleen supportportaal), plan-d-io (Belgisch hobbyproject, geen product), Sigenergy en Bluetti (geen NL-contactadres gevonden). Gelogd als open: Plugwise- en SmartHomeShop-formulier eventueel handmatig invullen.

## /mailen-ronde 18 dec 2026 — alles verstuurd vanaf info@stekkerslim.nl via Gmail in de browser
Gecontroleerd in Verzonden: alle 6 mails met afzender info@stekkerslim.nl.

### Reacties
| Partij | Datum | Reactie | Actie |
|--------|-------|---------|-------|
| homeassistanttips.nl (Frank Mazzone) | 18 dec | Wil een **gastbijdrage** plaatsen, in Word, met korte bio | 18 dec geantwoord: apart artikel (geen kopie van de review, om dubbele content te vermijden) over 3 P1-dongles naast elkaar (HomeWizard, SlimmeLezer Mini, Smartstuff) met eigen grafieken + bio met link. Binnen 2 weken in Word. Akkoord van Frank afwachten |
| Smartstuff (Martijn) | 17 dec | Review goed ontvangen, plus 6 inhoudelijke punten: product heet "Wifi Adapter" (W1MC is het typenummer); dat P1-OUT geen voeding levert is een bewuste keuze (bootloop-risico, data komt wel door); DSMR-API is open source, vrije firmware; SSID-sensor werkt bij hem op ESPHome 2026.11.2; zonder HA bruikbaar zonder app/abonnement; wil log van de herstart zien | 18 dec geantwoord: punten worden in de review verwerkt, vermelding op smartstuff.nl gevraagd (geen verplichting). **Review nog aanpassen** |
| Indevolt (Jasmine) | 17 dec | Verzoek doorgestuurd naar hun SEO-collega | Afwachten |
| SlimHuys | 16 dec | hallo@slimhuys.nl **bounced** (mailbox bestaat niet) | 18 dec opnieuw gestuurd naar info@slimhuys.nl (staat op hun site) |
| HAProfs / Smart Gateways (Roel) | 2 okt (niet eerder gelogd) | Testunits zijn alleen via de webshop te koop | **Afgesloten**: geen gratis sample, geen ruil met een aanbeveling |

### Verstuurd 18 dec
| Partij | Adres | Soort | Status |
|--------|-------|-------|--------|
| homeassistanttips.nl | info@homeassistanttips.nl | Antwoord gastbijdrage | Reactie afwachten |
| Smartstuff | info@smart-stuff.nl | Antwoord + linkverzoek | Reactie afwachten |
| SlimHuys | info@slimhuys.nl | Linkverzoek (opnieuw, vorige bounced) | Reactie afwachten |
| Homey | info@homey.app | Follow-up (eerste mail 23 okt): Energy Dongle als derde in de P1-vergelijking | Laatste follow-up; na ~8 jan zonder reactie afgesloten |
| Tibber | press@tibber.com | Follow-up (eerste mail 6 okt): Pulse in de P1-vergelijking | Laatste follow-up; na ~8 jan zonder reactie afgesloten |
| Robbshop.nl | support@robbshop.nl (contactpagina; servicedesk@ uit sept klopte niet meer) | Nieuw: linkverzoek P1-gids + W1MC-review vanuit hun HA-blog | Reactie afwachten |

### Afgesloten 18 dec — geen reactie, geen follow-up (niets nieuws te bieden)
Shelly (sales.benelux@shelly.com, 6 okt), SMLIGHT (hello@smlight.tech, 6 okt), Jackery (23 okt), Innr (23 okt), Victron Benelux (23 okt), ThuisbatterijNederland.nl (23 okt).

### Nog open
- The Smart Home Blog (hellosmarthome.nl) en Smarthomegids.nl: alleen een contactformulier, handmatig
- Remy wil duurdere reviewsamples, vooral plug-in thuisbatterijen. Eerste kandidaat: HomeWizard Plug-In Battery. **Correctie:** HomeWizard is wél eerder gevraagd. Tamara Huber (t.huber@homewizard.com, thread "StekkerSlim.nl samenwerking HomeWizard") schreef op 7 juli dat het "nog te vroeg" was en dat ze "over een paar maanden" opnieuw naar de resultaten wilde kijken. Vervolgmail met verkoopcijfers in concept, wacht op Remy (Daisycon-cijfers HomeWizard)
- GSC Links-check: eerste ronde van januari

### Later op 18 dec
- **Smartstuff (Martijn), 12:43:** gaat een link naar de review opnemen op de productpagina of in een nieuwsbericht, en deelt die zodra hij klaar is. Status: **link toegezegd**.
- **W1MC-review aangepast** met de 5 inhoudelijke punten van Martijn, live in commit 0e5b5e6. Martijn nog niet apart gemeld; dat kan bij zijn linkbericht.
- **homeassistanttips.nl:** gastbijdrage verstuurd om 14:01 vanaf info@ (Word, ca. 1000 woorden, 2 eigen grafieken, bio met link naar stekkerslim.nl, links naar de W1MC-review en de P1-gids). Om 14:03 volgde een gecorrigeerde versie: in de eerste stond niet dat de HomeWizard P1 Meter ook gratis was ontvangen. Kopie in de vault: `Projecten/StekkerSlim-bestanden/`. Status: **wacht op plaatsing**.
- **homeassistanttips.nl: GELINKT (18 dec, 15:25).** Gastbijdrage online: https://homeassistanttips.nl/2026/12/18/drie-p1-lezers-home-assistant-vergelijking/ (gecorrigeerde versie met volledige disclosure). Links naar smartstuff-w1mc-review.html, smarthome-p1-meter.html en de homepage (2x in auteursblok), alle zonder nofollow/sponsored (curl-check). Geen "gastbijdrage"-label op de pagina. Frank vroeg een **link terug**. Remy akkoord: één redactionele link vanuit smarthome-p1-meter.html (blok "HomeWizard of SlimmeLezer Mini?") naar het gastartikel, live in 5a4446a. Frank daarover gemaild vanaf info@ (18 dec). Bewust geen footer- of sitebrede link.
- **Smartstuff: GELINKT (18 dec, 16:19).** Op https://smart-stuff.nl/products/w1mc/#configuraties staat de link "Lees de StekkerSlim-review: W1MC met ESPHome en Home Assistant" naar smartstuff-w1mc-review.html, zonder nofollow (curl-check). Martijn had de aanpassingen in de review al gezien.
- **HomeWizard (Tamara Huber, t.huber@homewizard.com):** 18 dec 16:22 vervolgmail verstuurd vanaf info@ in de thread "StekkerSlim.nl samenwerking HomeWizard". Inhoud: 16 HomeWizard-bestellingen via Daisycon sinds 23 apr, waaronder op 25 nov een Plug-In Battery (omzet €1.094,95, commissie €46,65), plus 4 plug-in batterijen van andere merken (3 Indevolt via Awin, 1 Zendure); de gastbijdrage op homeassistanttips. Opnieuw gevraagd om de Plug-In Battery te testen, met terugsturen als optie. Status: **reactie afwachten** (follow-up niet vóór ~8 jan).
- Smartstuff: bedankje voor de link verstuurd (18 dec 16:28, vanaf info@). Let op: in die thread staat nog een oud, onverstuurd concept van Remy van 2 dec ("Jazeker, mijn mail van ontvangst..."), dat bewust niet aangeraakt is.
- Smartstuff (18 dec 16:39): Martijn noemde de nieuwe watersensor (ESPHome/HA, binnenkort, https://smart-stuff.nl/nieuwe-watersensor-in-test/). Geantwoord vanaf info@: past wel, want StekkerSlim gaat over alles wat je met meten en automatiseren kunt besparen, niet alleen energie. Interesse in een testexemplaar zodra die beschikbaar is. Status: **wacht op Martijn**.

## /mailen-ronde 27 dec 2026

### Reacties
- **Smartstuff (Martijn), 23 dec:** stuurt een vroege versie van de Druppelteller (watermeter-sensor, ESPHome/HA, https://smart-stuff.nl/products/druppelteller/). Verzonden op 23 dec, op 27 dec nog niet binnen. Antwoord is goedgekeurd maar **wacht tot het pakket er is** (besluit Remy). Daarin ook: merk en type watermeter (openstaande vraag van Martijn van 18 dec), verwachte prijs en verkoopdatum.
- Geen nieuwe reactie van HomeWizard (laatste mail van ons 23 dec), Indevolt, SlimHuys, Robbshop, Homey en Tibber.
- Beide backlinks gecontroleerd en nog online: het gastartikel op homeassistanttips.nl en de W1MC-productpagina van Smartstuff.

### Verstuurd
| Partij | Kanaal | Soort | Status |
|--------|--------|-------|--------|
| Smarthomegids.nl | contactformulier | Enige follow-up (eerste mail 28 sept): W1MC-meetdata voor hun artikel "De beste P1 meter" | Verstuurd 27 dec, bevestiging "E-mail verzonden". Laatste follow-up; na ~17 jan zonder reactie afgesloten |
| iotdomotica.nl (Mark Lanphen) | contactformulier (https://iotdomotica.nl/contact) | Nieuw: W1MC-meetdata voor hun P1-meter-vergelijking, waarin Smartstuff en SlimmeLezer ontbreken | **Nog niet verstuurd**: ingevuld op 27 dec, maar het formulier heeft een Cloudflare-controle, Remy moet zelf op Verzenden klikken |

### Gecontroleerd, niet benaderd
- The Smart Home Blog (hellosmarthome.nl): actief, maar gesponsord door Robbshop, dat op 18 dec is gemaild. Eerst dat antwoord afwachten. Alleen een contactformulier.
- slimhuistech.nl: **afgevallen**, op de bekeken pagina's niets over Home Assistant of P1.
- yeri.be en makiuto.github.io: **afgevallen**, geen contactadres gevonden en geen Nederlandse blogs.

### Volgende follow-ups
- Vanaf 6 jan: Indevolt (16 dec). Vanaf 8 jan: Robbshop, SlimHuys. Homey en Tibber zonder reactie na 8 jan afsluiten.
- HomeWizard: bevestiging en verzenddatum van de Plug-In Battery, follow-up niet vóór 13 jan.
- GSC Links-check: eerste ronde van januari.

### Aanvulling 27 dec, 20:28-20:30 (tweede sessie, na akkoord van Remy)
Er liepen die avond twee /mailen-sessies naast elkaar. Deze regels gaan voor op de tabel en de reacties hierboven. Alle drie verstuurd vanaf info@stekkerslim.nl, gecontroleerd in Verzonden.

| Partij | Kanaal | Soort | Status |
|--------|--------|-------|--------|
| Smartstuff (Martijn) | info@smart-stuff.nl, bestaande thread | Bedankje voor de Druppelteller, met testaanpak | **Verstuurd**, dus vóór ontvangst van het pakket. Watermetertype volgt nog; prijs en verkoopdatum zijn nog niet gevraagd |
| iotdomotica.nl | info@iotdomotica.nl | Nieuw: W1MC-meetdata voor hun P1-meter-vergelijking | **Verstuurd per mail. Het ingevulde contactformulier NIET meer verzenden**, dat zou dubbel zijn. Follow-up vanaf 17 jan |
| MijnThuisEnergie.nl (Jordi Pater, Peter Hedden) | info@mijnthuisenergie.nl | Nieuw: all-in stroomprijs in Home Assistant als aanvulling op hun artikel | Verstuurd, reactie afwachten. Follow-up vanaf 17 jan |

Bekeken, niet gemaild: twoenter.nl (past goed, geen contactadres gevonden), smarthomeduurzaam.nl (test zelf niets), vergroenjeleven.nl (geen contactadres).

## /mailen-ronde 28 dec 2026
Mailteksten vooraf nagekeken door Checkie, daarna akkoord van Remy. Beide mails gecontroleerd in Verzonden: afzender info@stekkerslim.nl.

| Partij | Kanaal | Soort | Status |
|--------|--------|-------|--------|
| Smartstuff (Martijn) | martijn@smart-stuff.nl, thread "Basic EMS" | Antwoord op de aankondiging van BEMS (lokaal energiesysteem op de Ultra-dongles, bèta). Gevraagd: presets voor plug-in batterijen, gedrag bij ontbrekende prijzen, en of de W1MC echt niet kan | **Verstuurd 28 dec 13:46**, reactie afwachten |
| HomeWizard (Tamara) | t.buhling@homewizard.com, bestaande thread | Telefoonnummer doorgegeven en gevraagd of de Plug-In Battery in april kan komen (meer zon); januari blijft ook goed | **Verstuurd 28 dec 13:47**, reactie afwachten |
| Huizebruin.nl (Wobbe) | contactformulier, onderwerp "Link delen" | Nieuw: linkverzoek voor de W1MC-review vanaf de pagina over de HomeWizard P1 Meter | **Nog niet verstuurd**: ingevuld op 28 dec, Remy moet zelf het Cloudflare-vinkje zetten en verzenden. Reserveadres op de contactpagina: info@huizebruin.nl. Follow-up 3 weken na verzending |

- Smartstuff over de Druppelteller (27 dec): het is een pilotversie, de config kan nog wijzigen. Open: merk en type watermeter doorgeven zodra hij binnen is, plus vragen naar prijs en verkoopdatum.
- W1MC-review aangevuld (ffe0710): ook de HomeWizard P1 Meter en SlimmeLezer Mini waren gratis. Voortaan in elke mail over de vergelijking noemen.
- Geen nieuwe reactie van Indevolt, SlimHuys, Robbshop, Homey, Tibber, Smarthomegids, iotdomotica en MijnThuisEnergie.
- twoenter.nl: actief en passend, maar opnieuw geen mailadres of formulier gevonden. Niet verder zoeken.
- sandervankasteel.nl: **afgevallen**, Engelstalig en laatste post uit 2022.
