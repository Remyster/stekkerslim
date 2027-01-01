# Pinterest-pins — wachtrij en log

Bijgehouden voor twee slash-commands:
- `/pinterest-pin` — één pin per keer (ad hoc).
- `/pinterest-batch` — wekelijkse batch van 5 pins (vaste donderdag-afspraak, zie agenda).

Elke keer dat een commando draait, pakt Claude het bovenste item met status "open", maakt er een pin van, en zet de status om naar "live" (met datum) zodra de pin echt gepubliceerd is door Remy.

## Wachtrij

| # | Pagina | URL | Board (Pinterest) | Status | Datum live |
|---|--------|-----|--------------------|--------|------------|
| 1 | Thuisbatterij beslisvolgorde | `https://stekkerslim.nl/saldering-2027-thuisbatterij-beslisvolgorde.html` | Zonnepanelen & Besparen | live | 2026-09-03 |
| 2 | Indevolt SolidFlex 3000 AC review | `https://stekkerslim.nl/indevolt-solidflex-3000-review.html` | Zonnepanelen & Besparen | live | 2026-09-03 ¹ |
| 3 | Energiebespaar-calculator | `https://stekkerslim.nl/energiebespaar-calculator.html` | Zonnepanelen & Besparen | live | 2026-09-03 ¹ |
| 4 | Beste slimme stekker 2026 | `https://stekkerslim.nl/beste-slimme-stekker-2026.html` | Zonnepanelen & Besparen | live | 2026-09-03 ¹ |
| 5 | Dynamisch energiecontract | `https://stekkerslim.nl/dynamisch-contract.html` | Zonnepanelen & Besparen | live | 2026-09-03 ¹ |
| 6 | P1-meter + Home Assistant koppelen | `https://stekkerslim.nl/smarthome-p1-meter.html` | Zonnepanelen & Besparen | live | 2026-09-24 ¹ |
| 7 | Home Assistant energie besparen | `https://stekkerslim.nl/homeassistant-energie-besparen.html` | Zonnepanelen & Besparen | live | 2026-09-25 |
| 8 | Sluipverbruik meten en oplossen | `https://stekkerslim.nl/sluipverbruik-meten-oplossen.html` | Zonnepanelen & Besparen | live | 2026-09-24 ¹ |
| 9 | Misleidende thuisbatterij-verkoop herkennen | `https://stekkerslim.nl/misleidende-thuisbatterij-verkoop-herkennen.html` | Zonnepanelen & Besparen | live | 2026-09-24 ¹ |
| 10 | Thuisbatterij simuleren in Home Assistant | `https://stekkerslim.nl/thuisbatterij-simuleren-home-assistant.html` | Zonnepanelen & Besparen | live | 2026-09-24 ¹ |
| 11 | Slimme thermostaat installeren | `https://stekkerslim.nl/slimme-thermostaat-installeren.html` | Zonnepanelen & Besparen | live | 2026-10-01 |
| 12 | Kwartierprijzen + slimme stekker | `https://stekkerslim.nl/kwartierprijzen-slimme-stekker.html` | Zonnepanelen & Besparen | live | 2026-10-01 |
| 13 | Zonnepanelen onderpresteren | `https://stekkerslim.nl/zonnepanelen-onderpresteren.html` | Zonnepanelen & Besparen | live | 2026-10-01 |
| 14 | Wasmachine op dynamisch tarief | `https://stekkerslim.nl/wasmachine-dynamisch-tarief.html` | Zonnepanelen & Besparen | live | 2026-10-01 |
| 15 | Beste smart lampen 2026 | `https://stekkerslim.nl/smart-lampen.html` | Zonnepanelen & Besparen | live | 2026-10-01 |
| 16 | Smarthome uitleg — protocollen & platformen | `https://stekkerslim.nl/smarthome-uitleg.html` | Zonnepanelen & Besparen | live, ingepland door Remy | 2026-10-08 ² |
| 17 | Slimme stekkers per merk | `https://stekkerslim.nl/slimme-stekkers.html` | Zonnepanelen & Besparen | live, ingepland door Remy | 2026-10-08 ² |
| 18 | HomeWizard Energy Display review | `https://stekkerslim.nl/homewizard-energy-display-review.html` | Zonnepanelen & Besparen | live, ingepland door Remy | 2026-10-08 ² |
| 19 | Zonnestroom zelf gebruiken zonder thuisbatterij | `https://stekkerslim.nl/zonnestroom-zelf-gebruiken-zonder-thuisbatterij.html` | Zonnepanelen & Besparen | live, ingepland door Remy | 2026-10-08 ² |
| 20 | Saldering 2027 | `https://stekkerslim.nl/saldering-2027.html` | Zonnepanelen & Besparen | live, ingepland door Remy | 2026-10-08 ² |
| 21 | Tapo P115 vs P410M eindoordeel | `https://stekkerslim.nl/tapo-p115-p410m-eindoordeel.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 22 | Netcongestie uitgelegd | `https://stekkerslim.nl/netcongestie-uitgelegd.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 23 | Terugleverkosten zonnepanelen | `https://stekkerslim.nl/terugleverkosten.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 24 | Energiekosten berekenen (calculator) | `https://stekkerslim.nl/calculator-energiekosten.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 25 | HomeWizard Energy Display deel 2 | `https://stekkerslim.nl/homewizard-energy-display-deel2.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 26 | Tapo P115 vs P410M review deel 1 | `https://stekkerslim.nl/tapo-p115-p410m-review.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 27 | Stroomprijs record juni 2026 | `https://stekkerslim.nl/stroomprijs-record-juni-2026.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 28 | Calculator laadpaal | `https://stekkerslim.nl/calculator-laadpaal.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 29 | Calculator warmtepomp | `https://stekkerslim.nl/calculator-warmtepomp.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 30 | Zonnestroom na 2027 | `https://stekkerslim.nl/zonnestroom-na-2027.html` | Zonnepanelen & Besparen | live | 2026-10-23 |
| 31 | Smartstuff W1MC review | `https://stekkerslim.nl/smartstuff-w1mc-review.html` | Zonnepanelen & Besparen | ingepland 2026-12-23 20:00 | |
| 32 | Zonnestroom automatiseren met Home Assistant | `https://stekkerslim.nl/zonnestroom-automatiseren-home-assistant.html` | Zonnepanelen & Besparen | ingepland 2026-12-24 20:00 | |
| 33 | Loont een plug-in thuisbatterij in 2026? | `https://stekkerslim.nl/loont-plug-in-thuisbatterij-2026.html` | Zonnepanelen & Besparen | ingepland 2026-12-25 20:00 | |
| 34 | Terugverdientijd zonnepanelen 2026 | `https://stekkerslim.nl/terugverdientijd-zonnepanelen-2026.html` | Zonnepanelen & Besparen | open | |
| 35 | Plug-in thuisbatterij calculator | `https://stekkerslim.nl/calculator-thuisbatterij.html` | Zonnepanelen & Besparen | ingepland 2026-12-22 20:00 | |
| 36 | Top 5 thuisbatterijen (nieuwe lichte variant) | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2026-12-28 20:00 | |
| 37 | Beste slimme stekker (nieuwe lichte variant) | `https://stekkerslim.nl/beste-slimme-stekker-2026.html` | Zonnepanelen & Besparen | ingepland 2026-12-29 20:00 | |
| 38 | Sluipverbruik (nieuwe lichte variant) | `https://stekkerslim.nl/sluipverbruik-meten-oplossen.html` | Zonnepanelen & Besparen | ingepland 2026-12-30 20:00 | |
| 39 | Zonnestroom zelf gebruiken (nieuwe lichte variant) | `https://stekkerslim.nl/zonnestroom-zelf-gebruiken-zonder-thuisbatterij.html` | Zonnepanelen & Besparen | ingepland 2026-12-31 20:00 | |
| 40 | Slimme thermostaat ("Stook jij alleen voor de kat?", Gemini-foto) | `https://stekkerslim.nl/slimme-thermostaat-installeren.html` | Zonnepanelen & Besparen | ingepland 2027-01-01 20:00 | |
| 41 | Zendure €849 ("Laatste oliebol. Volle batterij."), Gemini-foto | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2027-01-02 20:00 | |
| 42 | Top 5 ("Bewaar de zon voor vanavond"), Gemini-foto | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2027-01-03 20:00 | |
| 43 | HomeWizard ("Gereedschap? Niet nodig"), Gemini-foto | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2027-01-04 20:00 | |
| 44 | Top 5 ("Verhuizen? Hij gaat mee"), Gemini-foto | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2027-01-05 20:00 | |
| 45 | HomeWizard ("Kabelspaghetti? Welnee."), Gemini-foto | `https://stekkerslim.nl/thuisbatterij-top5-2026.html` | Zonnepanelen & Besparen | ingepland 2027-01-06 20:00 | |

¹ Remy bevestigde op 8 okt 2026 dat deze pins inmiddels live staan. De exacte
publicatiedatum is niet vastgelegd; hier staat de datum waarop de pin gemaakt is
(batch 1 = 3 sept, batch 2 = 24 sept). Behandel die datums als bij benadering.

² Op 8 okt 2026 door Remy zelf ingediend met "Publish at a later date". De
gekozen publicatiedata zijn niet vastgelegd; 2026-10-08 is de datum waarop de pins
zijn aangemaakt en ingepland, niet per se de datum waarop ze verschijnen.

Nieuwe items: voeg gewoon een rij toe onderaan de tabel (status "open"). Volgorde in de tabel = volgorde van posten.

**Board-opmerking (3 sept 2026):** het Pinterest-account heeft geen aparte boards voor "Thuisbatterij", "Smarthome/Reviews" of "Energie besparen/Tools" — alleen "Zonnepanelen & Besparen" is topically passend. Tot Remy nieuwe boards aanmaakt, gaat alles daarheen.

## Richtlijnen per pin
- **Formaat afbeelding:** verticaal, 1000×1500px (2:3), Pinterest-standaard.
- **Titel:** bevat het hoofdzoekwoord van de pagina, max ~100 tekens.
- **Beschrijving:** 2-4 zinnen, natuurlijke taal, geen keyword-stuffing, eindigt met zachte CTA ("Lees het volledige artikel op StekkerSlim.nl").
- **Bestemmingslink:** altijd de volledige `https://stekkerslim.nl/...` URL uit de tabel, geen affiliate-link direct als pin-bestemming (Pinterest-beleid) — de affiliate links zitten al op de pagina zelf.
- **Merk:** logo/tekst "StekkerSlim.nl" zichtbaar in de afbeelding (kleine watermark, geen dominante branding).
- **Kleuren:** consistent met de site — groen `#00D17A`, navy `#0B1628`, accent `#FFD23F`.
- **Alt-tekst:** altijd invullen (korte objectieve beschrijving van de afbeelding), apart veld van de beschrijving.
- **AI-Modified toggle:** altijd aanzetten in Pinterest — de afbeeldingen zijn AI-gegenereerd via Gemini.
- ~~**Inplannen kan niet meer (1 okt 2026):** de optie "Publish at a later date" is uit de pin-builder verdwenen.~~ **Achterhaald op 8 okt 2026:** de optie staat er gewoon weer, naast "Publish immediately", en is die dag ook gebruikt. Het was dus tijdelijk of een A/B-test, geen permanente wijziging. Pins kunnen weer in één sessie gemaakt en over de week gespreid worden.

## Log (gepubliceerd)
- **2026-09-03** — Thuisbatterij beslisvolgorde → board "Zonnepanelen & Besparen" (geen apart Thuisbatterij-board beschikbaar op het account) → https://nl.pinterest.com/pin/398639004542610496/ — afbeelding via Gemini (Flash), gemarkeerd als AI-Modified.
- **2026-09-03** — Items #2 t/m #5 (Indevolt review, Energiebespaar-calculator, Beste slimme stekker 2026, Dynamisch energiecontract): afbeeldingen gegenereerd in Gemini, titel/beschrijving/alt-tekst/link/AI-toggle ingevuld door Claude in Pinterest, upload + board/planning/publiceren gedaan door Remy zelf. Zet ze op "live" met datum + pin-URL zodra bevestigd.
- **2026-09-24** — Batch 2: items #6 t/m #10 (P1-meter+HA, HA energie besparen, Sluipverbruik, Misleidende thuisbatterij-verkoop, Thuisbatterij simuleren in HA) — 5 afbeeldingen gegenereerd in Gemini (Flash, isometrisch 3D). Item 8 (Sluipverbruik) had eerst een foute headline ("...en Home Assistant" i.p.v. "...en oplossen") door vermenging met de vorige prompt — herkend en gecorrigeerd in dezelfde chat. Wachtrij aangevuld met smarthome-clusterpagina's conform de contentrichting sinds 24 sept 2026. Alle 5 afbeeldingen door Remy geüpload in Pinterest pin-builder; titel/beschrijving/alt-tekst/link/AI-toggle door Claude ingevuld. Item #7 (HA energie besparen) door Remy ingepland op 2026-09-25 12:00; de overige 4 staan op "Publish immediately" en wachten op publiceren door Remy zelf. Zet elk item op "live" met datum + pin-URL zodra bevestigd.

- **2026-10-01** — Batch 3: items #11 t/m #15 (Slimme thermostaat, Kwartierprijzen + slimme stekker, Zonnepanelen onderpresteren, Wasmachine op dynamisch tarief, Beste smart lampen 2026) — 5 afbeeldingen in één Gemini-chat (Flash, split-screen voor/na). Wachtrij was leeg en is aangevuld met 5 nieuwe pagina's; de batch mengt bewust smarthome (thermostaat, lampen, kwartierprijzen) met twee praktische besparingsonderwerpen. Remy heeft alle 5 afbeeldingen zelf in één keer in de pin-builder geladen (5 concepten tegelijk); Claude vulde per concept titel, beschrijving, alt-tekst, link en de AI-Modified-toggle in. Board blijft "Zonnepanelen & Besparen" — gecontroleerd in de board-dropdown, er zijn nog steeds geen smarthome-/thuisbatterij-boards. **Alle 5 zijn op 1 oktober 2026 direct gepubliceerd.** De planningsoptie ("Publish at a later date") was niet meer beschikbaar in de pin-builder, dus inplannen kon niet — alles staat live vanaf die datum.

- **2026-10-08** — Batch 4: items #16 t/m #20 (Smarthome uitleg, Slimme stekkers per merk, HomeWizard Energy Display review, Zonnestroom zelf gebruiken, Saldering 2027) — 5 afbeeldingen in één Gemini-chat, nieuwe stijl: warm fotografisch (zie hieronder). De wachtrij was leeg: alle oudere items stonden op live. Drie van de vijf komen uit het smarthome-cluster, Zonnestroom en Saldering 2027 zijn erbij gekozen omdat saldering het meest tijdgebonden onderwerp op de site is (stopt over nog geen drie maanden) — dat is bestaande content verspreiden, geen nieuwe vergelijkingscontent, dus het botst niet met de contentrichting van 24 sept. Remy heeft de 5 afbeeldingen zelf geüpload; Claude vulde per pin titel, beschrijving, alt-tekst, link en de AI-Modified-toggle in, en controleerde daarna in de DOM dat alle vijf links en toggles klopten en dat er geen leeg zesde formulier openstond. **Remy heeft alle vijf zelf gepubliceerd met "Publish at a later date".**
  - **Leerpunt:** Gemini's invoerveld pakt een `type`-actie niet altijd op; de tweede prompt verdween spoorloos en moest opnieuw. Controleer na het typen met een screenshot óf de tekst in het veld staat, en klik daarna op de verzendknop via een `find`-ref in plaats van een vaste coördinaat — de knop verschuift mee met de hoogte van het invoerveld.

- **2026-10-23** — Batch 5 + 6: items #21 t/m #30 (Tapo eindoordeel, Netcongestie, Terugleverkosten, Energiekosten-calculator, HomeWizard Energy Display deel 2, Tapo review deel 1, Stroomprijs record, Calculator laadpaal, Calculator warmtepomp, Zonnestroom na 2027) — 10 afbeeldingen in één Gemini-chat, stijl close-up productfocus. Wachtrij was leeg en is aangevuld in twee rondes van 5. Remy uploadde alle 10 in één keer in de pin-builder; Claude vulde titel, beschrijving, alt-tekst, link en AI-Modified-toggle in (refs per formulier, na controle welke afbeelding bij welk formulier hoort). **Remy heeft alle tien zelf gepubliceerd** (publicatiemodus niet vastgelegd).
  - **Leerpunten:** (1) Gemini verstuurt met Enter in het invoerveld; dat is betrouwbaarder dan een coördinaat-klik, omdat de viewport en daarmee de knop kan verschuiven. (2) Beschrijving is een contenteditable DIV: `form_input` werkt alleen voor titel, beschrijving en alt-tekst vereisen klik + type. (3) Onderaan de pagina kan de toggle-positie verschuiven; controleer de laatste pin met een screenshot.

- **2026-12-21** — Batch 7: items #31 t/m #35 (Smartstuff W1MC review, Zonnestroom automatiseren met HA, Loont plug-in thuisbatterij, Terugverdientijd zonnepanelen, Thuisbatterij calculator) — 5 afbeeldingen in één Gemini-chat ("P1-dongle Blauwdruk Ontwerp"), stijl blauwdruk/schematisch diagram. Eerste pin-batch sinds de pauze van 15-11. Claude vulde titel, beschrijving, alt-tekst, link en AI-Modified-toggle in en plande op Remy's verzoek vier pins zelf in via "Publish at a later date": #35 op 22-12, #31 op 23-12, #32 op 24-12, #33 op 25-12, telkens 20:00. **#34 (terugverdientijd) staat nog open:** Remy uploadde de eerste Gemini-versie met verzonnen bedragen (€4.200, 8 panelen, ~6,5 jaar; de pagina rekent met €4.500 voor 10 panelen en 5,5–12 jaar). Die moet vervangen worden door de tweede versie zonder bedragen.
  - **Leerpunten:** (1) Gemini zet bij infographics snel eigen cijfers in beeld; controleer elke afbeelding met getallen tegen de pagina en vraag desnoods een versie zonder bedragen. (2) Na "Publish at a later date" staat datum standaard op morgen en tijd op 12:00 PM; de datumkiezer is een kalender (klik op de dag), de tijd een dropdown met menuitems (`find` "08:00 PM"). Controleer met JS op `input[placeholder="MM/DD/YYYY"]`. (3) Een coördinaat-klik op de AI-toggle opende per ongeluk "Add a brand partner" omdat het formulier verschoof na de alt-tekst; gebruik de checkbox-ref.

- **2026-12-27** — Batch 8: items #36 t/m #39, nieuwe lichte stijl. Afbeeldingen zelf getekend met HTML/SVG en Chrome in plaats van Gemini (Remy: "dan heb je Gemini niet meer nodig"). Claude uploadde alles en plande de vier pins na akkoord in, 28 t/m 31 december 20:00. Script `maak.py`, beelden en teksten staan in `Pictures/StekkerSlim-pins/2026-12-27`.
  - **Leerpunten:** (1) Uploaden kan met `file_upload` op het bestandsveld, zolang het bestand in de projectmap of de scratchpad staat. (2) "Later publiceren" en "Add alt text" reageren op een coördinaat-klik, niet betrouwbaar op een ref. (3) Controleer datum, tijd en link met JS vóór Publish.

**Pin-URL's hoeven niet.** Remy heeft ze niet bij de hand en ze voegen niets toe aan de wachtrij: status + datum is genoeg om te weten wat al gepind is. Vraag er dus niet standaard om. Wel op te halen van zijn profiel als er ooit een reden is (bijvoorbeeld om te zien welke pin verkeer trekt).
  - **Twee leerpunten uit deze ronde.** (1) In Gemini stond **Deep Research** standaard aangevinkt; de eerste prompt startte daardoor een onderzoeksplan in plaats van een afbeelding. Chip uitzetten (knop "Deep Research deselecteren") en een nieuwe chat beginnen vóór de eerste prompt. (2) Bij meerdere pin-concepten op één pagina staan de formulieren **niet** in de volgorde van de zijbalk en zijn blinde coördinaat-klikken onbetrouwbaar: de eerste link belandde bij de verkeerde pin. Werkwijze die wél werkt: `find` op "destination link" geeft alle refs, dan per ref `scroll_to` + screenshot om te zien bij welke pin hij hoort, en daarna per pin `read_page` voor titel/beschrijving/alt-refs.

## Laatst gebruikte beeldstijl
- **Batch 8 (27 dec 2026), nu de standaard:** licht en simpel. Pastelachtergrond, grote navy kop met gele streep, één platte tekening met dikke lijnen, navy balk onderaan met de site. Geen donkere achtergronden meer. Eind januari vergelijken op uitgaande klikken. Daarna vervangen door de fotostijl hieronder; #36 t/m #39 zijn de tekeningen.
- **Pin #40 (27 dec 2026), vanaf nu de standaard:** realistische Gemini-foto van een herkenbaar moment, met een grappige kop. Pastelvlak met kop bovenin, foto eronder, navy balk. Tekst zetten we er zelf op (`pinterest-sjabloon/foto.py`).
- **Batch 7 (21 dec 2026)**: blauwdruk/schematisch diagram — technische tekening met dunne lichtgroene lijnen (#00D17A) op een navy rasterachtergrond (#0B1628), labels en maatlijnen, gele accentvakken (#FFD23F) voor de kernboodschap. Koptekst bovenaan in twee regels: eerste geel, tweede wit; StekkerSlim.nl-watermerk rechtsonder. Volgende batch: alle vijf basisstijlen en blauwdruk zijn nu gebruikt; kies een combinatie of iets nieuws (bijv. papier-collage of donker neon).
- **Batch 5 (23 okt 2026)**: close-up productfocus — één object centraal (stekker, isolator met kabel, zonnepaneel-aansluiting met prijskaartje, kWh-meter, Energy Display), dramatisch licht, ondiepe scherptediepte, bijna geen omgeving, navy (#0B1628) met groene gloed (#00D17A) en gele accenten (#FFD23F). Koptekst bovenaan in twee regels: eerste geel, tweede wit; StekkerSlim.nl-watermerk rechtsonder (soms erg zacht). Volgende batch: nog niet gebruikt is een schematische/diagram-stijl.
- **Batch 4 (8 okt 2026)**: warm fotografisch — fotorealistische scènes met warm
  avond- of middaglicht (zonsondergang door een raam, schemering boven een dak),
  navy schaduwen (#0B1628), dunne groene lichtdraden (#00D17A) die apparaten of
  zonnepanelen met elkaar verbinden, ondiepe scherptediepte. Koptekst bovenaan in
  twee regels: eerste regel geel (#FFD23F), tweede wit. StekkerSlim.nl-watermerk
  rechtsonder. Volgende batch: kies weer iets anders — nog niet gebruikt zijn
  close-up productfocus zonder omgeving, en een schematische/diagram-stijl.
- **Batch 3 (1 okt 2026)**: split-screen voor/na — verticale deling in het midden, linkerhelft grijs en gedimd (de oude situatie), rechterhelft met groene gloed (#00D17A) en het slimme alternatief, navy achtergrond (#0B1628), headline bovenaan met het eerste deel in geel (#FFD23F), StekkerSlim.nl-watermerk rechtsonder. Volgende batch: kies weer iets anders, bijvoorbeeld warm fotografisch-achtig of close-up productfocus.
- **Batch 2 (24 sept 2026)**: isometrisch 3D — kleine isometrische scènes (meterkast, huiskamer, laptop-dashboard), navy achtergrond (#0B1628), groene gloed (#00D17A) voor positieve/tip-pagina's, gele/amberkleurige waarschuwingsstijl (#FFD23F als dominant) voor de misleiding-pagina, StekkerSlim.nl-watermerk rechtsonder. Volgende batch (`/pinterest-batch`): kies een andere stijl, zie opties in de skill zelf.
- **Batch 1 (3 sept 2026)**: flat minimal infographic — platte iconen/illustraties, navy achtergrond (#0B1628), groene gloed (#00D17A), gele accenten (#FFD23F), StekkerSlim.nl-watermerk rechtsonder.
