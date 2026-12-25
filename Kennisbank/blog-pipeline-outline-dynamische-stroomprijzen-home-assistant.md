# Stap 4: blogoutline, dynamische stroomprijzen in Home Assistant (all-in)
Datum: 23 december 2026
Gekozen onderwerp: Dynamische stroomprijzen in Home Assistant: de echte all-in prijs instellen
Doelbestand: `dynamische-stroomprijzen-home-assistant.html` (NIEUWE pagina, bestaat nog niet in de repo)
Gemaakt door: Claude Code (stap 4), met de repo-bestanden op schijf voor me

## Wat de repo zegt over overlap (nagetrokken, niet op gezag van stap 2/3)
Stap 2 vroeg: "Staat er al een HA-sensor op `kwartierprijzen-slimme-stekker.html`?" Antwoord uit het bestand: **ja, maar op de kale beursprijs.** In de sectie `#met-home-assistant` staat een voorbeeldautomatisering met de conditie `sensor.nordpool_kwh_nl_eur < 0.10`, en een alinea hoger staat letterlijk dat het om "tarieven van de beurs, exclusief vaste opslagen van je leverancier" gaat. Er is geen all-in template, geen helper, geen factuurcontrole.

Verder raken drie pagina's het onderwerp, zonder het uit te werken:
- `homeassistant-energie-besparen.html` (`#kwartierprijzen`, `#stappenplan`): één zin "Voeg een prijs-sensor toe via een Nord Pool-integratie, je leverancier-integratie, of een eigen template sensor". Geen uitwerking.
- `dynamisch-contract.html` (`#hoe-werkt-het`): de formule in woorden ("spotprijs + leveranciersopslag + energiebelasting + btw"). Contractuitleg, geen Home Assistant.
- `thuisbatterij-simuleren-home-assistant.html`: noemt dat `energy_import_tariff`/`energy_export_tariff` ook een EnergyZero- of Nordpool-templatesensor accepteren. Eén zin.

Conclusie: stap 3 heeft gelijk met NIEUWE BLOG. De nieuwe pagina is het uitgewerkte antwoord waar deze vier pagina's nu met één zin naar wijzen. Kannibalisatie blijft beperkt als de pagina strikt bij "de prijs in Home Assistant goed krijgen" blijft. Contractkeuze en besparingsrekensommen horen op `dynamisch-contract.html`, het automatiseren zelf op `wasmachine-dynamisch-tarief.html` en `kwartierprijzen-slimme-stekker.html`.

**Voor stap 9 (niet nu doen):** de voorbeeldconditie op `kwartierprijzen-slimme-stekker.html` rekent op de kale prijs. Daar hoort een korte zin plus link naar de nieuwe pagina bij ("deze drempel is de kale beursprijs; wil je op je echte tarief sturen, zie ..."). Niet herschrijven, alleen aanvullen.

## 1. Title tag
**Dynamische stroomprijzen in Home Assistant (all-in)**
51 tekens (node gemeten). Stap-3-voorstel, ongewijzigd; hun telling (51) klopt.

## 2. Meta description
**Stel dynamische stroomprijzen in Home Assistant in met EnergyZero of Nord Pool. Reken met opslag, belasting en btw voor het echte all-in tarief.**
144 tekens (node gemeten). Stap-3-voorstel, ongewijzigd; hun telling (144) klopt.

## 3. H1
**Dynamische stroomprijzen in Home Assistant: de echte all-in prijs instellen**
75 tekens. Bevat het doelzoekwoord "dynamische stroomprijzen" + "Home Assistant", conform `seo-richtlijnen.md`.

## 4. Doelgroep
Nederlandse Home Assistant-gebruikers met een dynamisch stroomcontract die al een prijssensor hebben (meestal Nord Pool) of er één willen toevoegen, en die merken dat de prijs in Home Assistant niet klopt met wat ze betalen. Ze kunnen een integratie toevoegen en een helper aanmaken; YAML hoeven ze niet uit het hoofd te kennen. Lezers zonder dynamisch contract worden doorverwezen naar `dynamisch-contract.html`, niet opgevangen.

## 5. Primaire zoekintentie
Probleemoplossing en uitvoering: "waarom is de stroomprijs in Home Assistant lager dan op mijn rekening, en hoe stel ik de echte prijs in".

## 6. Artikelbelofte (2 zinnen)
Je zet in Home Assistant een prijssensor neer die de prijs toont die jij echt betaalt, inclusief opslag, energiebelasting en btw, via EnergyZero of met een eigen template-sensor en helpers. Daarna leg je hem naast de app of factuur van je leverancier, zodat je dashboard en je automatiseringen op het juiste getal sturen.

## 7. Complete H2/H3-structuur
Streefomvang: ongeveer 1600 tot 2200 woorden plus YAML-blokken. Volgorde licht aangepast ten opzichte van stap 3 (zie onderdeel "Wat erin zit").

- H2: Waarom de kale beursprijs in Home Assistant te laag is
- H2: Wat je nodig hebt (en wanneer dit niet de moeite is)
- H2: Optie 1: de EnergyZero-integratie
- H2: Optie 2: Nord Pool plus een eigen all-in sensor
  - H3: Helpers aanmaken voor opslag, energiebelasting en btw
  - H3: De template-sensor in YAML
  - H3: Wat er níet in de kWh-prijs hoort
- H2: Controleren tegen je leveranciersapp of factuur
- H2: De sensor gebruiken in je energiedashboard en automatiseringen
  - H3: Energiedashboard
  - H3: Automatiseringen: drempels opnieuw kiezen
- H2: Veelgemaakte fouten
- H2: Veelgestelde vragen
- (afsluitend blok) Volgende stap / CTA

## 8. Per sectie: doel, kernpunten, verplichte feitchecks, voorgestelde eigen asset

### Waarom de kale beursprijs in Home Assistant te laag is
- Doel: in maximaal 200 woorden het probleem herkenbaar maken. Lezer moet na deze sectie weten dat zijn sensor waarschijnlijk alleen de marktprijs toont.
- Kernpunten: de prijs die een marktprijs-integratie toont is de groothandelsprijs; daar komen per kWh nog de opslag van je leverancier, energiebelasting en btw bij. Het gevolg in Home Assistant: je energiedashboard rekent te lage kosten uit, en een drempel als "start onder X euro" gaat af op momenten dat jouw echte prijs hoger is dan je denkt. De verhouding tussen kaal en all-in kan per uur flink verschillen, omdat de opslag en belasting vast zijn en de marktprijs niet.
- Formule in woorden mag uit `dynamisch-contract.html` komen, met link. Niet de contractuitleg herhalen.
- Feitcheck: dat de Nord Pool-integratie alleen de basisprijs zonder btw en extra kosten levert (bron stap 2: HA-docs Nord Pool), bij schrijven opnieuw in de docs lezen.
- Eigen asset: één grafiek uit Remy's Home Assistant met marktprijs en all-in prijs over dezelfde periode (zie fotoplan, foto 3). Dit is het sterkste beeld van het hele artikel.

### Wat je nodig hebt (en wanneer dit niet de moeite is)
- Doel: randvoorwaarden en eerlijke afhaakmomenten.
- Kernpunten: draaiende Home Assistant; een dynamisch contract (per uur of per kwartier afgerekend, zie feitcheck); je contractgegevens: opslag per kWh en of die incl. of excl. btw is opgegeven. Optioneel een P1-meter voor het dashboard (link `smarthome-p1-meter.html`).
- Eerlijk: wie een vast of variabel contract heeft, heeft hier niets aan; een vaste prijs in het energiedashboard invullen is dan genoeg. Wie alleen wil zien wanneer stroom goedkoop is (relatief), kan met de kale prijs prima uit de voeten, want de goedkoopste uren blijven de goedkoopste uren. De all-in sensor is pas echt nodig als je euro's wilt zien of absolute drempels gebruikt.
- Feitcheck: geen.
- Eigen asset: geen.

### Optie 1: de EnergyZero-integratie
- Doel: de makkelijkste route eerst (tone-of-voice: makkelijkste oplossing eerst).
- Kernpunten (uit stap 2, alle vier opnieuw checken): officiële integratie met een sensor voor de all-in prijs en een voor de marktprijs; keuze tussen uur- en kwartierprijzen; ververst elke 10 minuten; de actie `energyzero.get_energy_prices` haalt prijzen voor een periode op, met of zonder btw.
- De belangrijkste kanttekening, prominent: de all-in sensor rekent met de opbouw van EnergyZero. Zit je bij een andere leverancier, dan is die all-in prijs níet jouw prijs. Gebruik dan de marktprijs-sensor van EnergyZero als basis voor optie 2.
- Feitcheck: wat precies in de EnergyZero all-in prijs zit (inkoopvergoeding, energiebelasting, btw); de 10-minuten-verversing; de uur/kwartier-optie. Allemaal in de HA-docs nalezen bij schrijven.
- Eigen asset: screenshot van het configuratiescherm van de integratie en de twee sensoren (foto 1).

### Optie 2: Nord Pool plus een eigen all-in sensor
- Doel: de route voor iedereen die niet bij EnergyZero zit. Hier zit het unieke stuk van het artikel.
- Kernpunten: basis is een marktprijs-sensor (Nord Pool-integratie of de marktprijs-sensor van EnergyZero). Daarbovenop een template-sensor die opslag en energiebelasting optelt en met de btw-factor vermenigvuldigt. Leveranciersintegraties uit de community (stap 2 noemt een custom component voor Frank Energie en Essent) kort noemen als alternatief, zonder link of aanbeveling tenzij stap 6 de bron zelf heeft bekeken.
- Feitcheck: dat de Nord Pool-integratie het Nederlandse gebied dekt (stap 2: niet geverifieerd). Hoe de entity in de huidige officiële integratie heet; het voorbeeld op `kwartierprijzen-slimme-stekker.html` gebruikt `sensor.nordpool_kwh_nl_eur`, dat kan de naamgeving van een oudere of custom integratie zijn. Niet overnemen zonder controle.

#### H3: Helpers aanmaken voor opslag, energiebelasting en btw
- Doel: drie `input_number`-helpers zodat een tariefwijziging (bijvoorbeeld per 1 januari) een getal in de UI is en geen YAML-wijziging.
- Kernpunten: helper voor opslag (EUR/kWh), helper voor energiebelasting (EUR/kWh), helper voor btw (procent). Stappen via Instellingen > Apparaten en diensten > Helpers. Stap, minimum en maximum zinnig kiezen (bijvoorbeeld 4 decimalen voor EUR/kWh).
- **Geen bedragen invullen in het artikel.** Waarden als 0,00 of als placeholder tonen, met de opdracht ze van je contract en de Belastingdienst te halen.
- Feitcheck: menupad in de actuele HA-versie.
- Eigen asset: screenshot van de drie helpers (foto 2), met Remy's eigen waarden onscherp of weggelaten als hij die niet wil tonen.

#### H3: De template-sensor in YAML
- Doel: één kopieerbaar blok dat werkt.
- Kernpunten: state = (marktprijs + opslag + energiebelasting) × (1 + btw/100), afgerond op 4 decimalen; `unit_of_measurement: EUR/kWh`; een `availability`-regel zodat de sensor "niet beschikbaar" wordt als de bron wegvalt, in plaats van een prijs van 0 te melden. Uitleggen per regel in gewone taal.
- Als de opslag in het contract incl. btw is opgegeven, moet de formule anders: dan valt die opslag buiten de btw-vermenigvuldiging. Dit expliciet benoemen, het is een echte valkuil.
- De HA-docs van Nord Pool zijn volgens stap 2 intern inconsistent (21% in de tekst, 25% in het YAML-voorbeeld). **Geen van beide cijfers overnemen**, en ook niet op de pagina noemen als feit tenzij stap 6 het zelf in de docs ziet.
- Feitcheck: welke `device_class`/`state_class` de energiedashboard-prijsentiteit nodig heeft; of de YAML in de huidige HA-versie zo werkt. **Alleen YAML publiceren die Remy zelf draait.**
- Eigen asset: de YAML uit Remy's eigen configuratie (geen screenshot nodig, codeblok volstaat).

#### H3: Wat er níet in de kWh-prijs hoort
- Doel: de tweede klassieke fout voorkomen.
- Kernpunten: vaste leveringskosten per maand, netbeheerkosten en de vermindering energiebelasting zijn bedragen per maand of jaar, niet per kWh. Die tel je niet bij de kWh-prijs op, anders wordt je sensor juist te hoog. Wie ze in het dashboard wil zien, houdt ze apart.
- Feitcheck: dat netbeheerkosten en vermindering energiebelasting in NL vaste bedragen zijn en niet per kWh (algemeen bekend, maar in één zin bij Rijksoverheid/ACM nalezen).
- Eigen asset: geen.

### Controleren tegen je leveranciersapp of factuur
- Doel: het onderscheidende stuk. Grote sites doen dit niet.
- Kernpunten: kies minimaal 48 uur; noteer per uur (of kwartier) de waarde van je sensor en de prijs in de app van je leverancier; kijk naar het verschil. Kleine afrondingsverschillen zijn normaal; een vast verschil per kWh wijst op een vergeten of dubbel opgetelde post; een procentueel verschil wijst op btw (incl/excl-fout). Een kleine beslisboom (zie onderdeel 9).
- Feitcheck: geen extern, wel: de resultaten zijn Remy's eigen.
- Eigen asset: geen. **Remy heeft geen dynamisch contract (bevestigd 23-12-2026).** Deze sectie is dus een methode voor de lezer, zonder eigen resultaat. Dat zegt de pagina eerlijk in één zin ("ik heb zelf geen dynamisch contract, dus deze check kan ik niet voor je voordoen"). Geen verzonnen vergelijking.

### De sensor gebruiken in je energiedashboard en automatiseringen
#### H3: Energiedashboard
- Kernpunten: bij het netverbruik kies je "gebruik een entiteit met de huidige prijs" en selecteer je de nieuwe sensor. Dashboardkosten worden vanaf dat moment berekend, niet met terugwerkende kracht (feitcheck).
- Teruglevering: per 1 januari 2027 stopt de saldering (link `saldering-2027.html`). De vergoeding voor teruggeleverde stroom is dan niet meer gelijk aan je leveringsprijs, dus gebruik voor teruglevering niet dezelfde all-in sensor. Eén alinea, geen rekensom; details per contract verschillen.
- Feitcheck: het exacte keuzeveld in de dashboardinstellingen; of kosten met terugwerkende kracht herberekend worden.
- Eigen asset: screenshot van de dashboardinstelling met de sensor gekozen (foto 4).

#### H3: Automatiseringen: drempels opnieuw kiezen
- Kernpunten: wie overstapt van kale naar all-in prijs, moet absolute drempels opnieuw kiezen, want alle waarden schuiven omhoog. Een drempel als "onder 0,10" op de kale prijs betekent iets heel anders op de all-in prijs. Relatieve triggers (goedkoopste uren van de dag) werken met beide sensoren. Doorlinken naar `wasmachine-dynamisch-tarief.html` en `kwartierprijzen-slimme-stekker.html` voor de automatisering zelf; die niet hier opnieuw uitschrijven.
- Feitcheck: geen.
- Eigen asset: geen.

### Veelgemaakte fouten
- Doel: scanbare lijst, 4 tot 5 punten, elk 1 tot 2 zinnen.
- Kernpunten: (1) btw-cijfer of belastingtarief uit een oud voorbeeld overnemen; (2) opslag incl. btw nog een keer met btw vermenigvuldigen; (3) vaste maandkosten in de kWh-prijs stoppen; (4) de EnergyZero all-in sensor gebruiken bij een andere leverancier; (5) uurprijzen instellen terwijl je leverancier per kwartier afrekent, of omgekeerd.
- Feitcheck: punt 5 hangt af van wat leveranciers in 2027 hanteren, zie herchecklijst.

### Veelgestelde vragen
Zie onderdeel 11. Exact gelijk aan de FAQPage-markup.

## 9. Praktisch: stappenplan + beslisboom bij afwijkingen
**Stappenplan (samenvattend blok bovenaan of als inhoudsopgave):**
1. Zit je bij EnergyZero? Installeer de integratie, gebruik de all-in sensor, ga naar stap 5.
2. Anders: zorg voor een marktprijs-sensor (Nord Pool of de EnergyZero-marktprijs).
3. Maak drie helpers: opslag, energiebelasting, btw. Vul ze vanaf je contract en de Belastingdienst.
4. Voeg de template-sensor toe en herstart of herlaad templates.
5. Leg de sensor 48 uur naast je leveranciersapp.
6. Zet de sensor in je energiedashboard en pas absolute drempels in je automatiseringen aan.

**Beslisboom bij een verschil met je leveranciersapp:**
- Verschil van een paar tienden van een cent, wisselend plus en min → afronding, klaar.
- Elk uur hetzelfde bedrag te laag of te hoog → een post vergeten of dubbel (opslag of energiebelasting).
- Verschil groeit mee met de prijs (procentueel) → btw-fout, vaak opslag incl. btw die nog eens met btw is vermenigvuldigd.
- Verschil alleen op bepaalde kwartieren binnen een uur → je rekent met uurprijzen terwijl je leverancier per kwartier afrekent (of andersom).

Geen rekenvoorbeeld met echte bedragen: stap 2 kon belasting en opslag niet vaststellen. Als stap 6 een voorbeeld wil, dan alleen met Remy's eigen gecontroleerde contractcijfers en de geverifieerde energiebelasting 2027, met bron en datum.

## 10. Interne links (alle op schijf nagetrokken op 23-12-2026)
| URL | Ankertekst | Waar in het artikel |
|---|---|---|
| `/dynamisch-contract.html` | hoe een dynamisch energiecontract werkt | sectie 1 (formule) en "Wat je nodig hebt" (wie nog geen contract heeft) |
| `/kwartierprijzen-slimme-stekker.html` | kwartierprijzen gebruiken met een slimme stekker | H3 Automatiseringen + fout 5 |
| `/wasmachine-dynamisch-tarief.html` | wasmachine op dynamisch tarief draaien | H3 Automatiseringen |
| `/smarthome-p1-meter.html` | P1-meter koppelen met Home Assistant | "Wat je nodig hebt" + H3 Energiedashboard |
| `/homeassistant-energie-besparen.html` | energie besparen met Home Assistant | afsluitend blok |
| `/saldering-2027.html` | saldering stopt per 1 januari 2027 | H3 Energiedashboard (teruglevering) |
| `/thuisbatterij-simuleren-home-assistant.html` | thuisbatterij simuleren met je eigen tarief | optioneel, H3 Energiedashboard (gebruikt dezelfde prijssensor) |

Zes uitgaande links is genoeg; de laatste alleen als hij natuurlijk past.

**Teruglinken (stap 9):** `kwartierprijzen-slimme-stekker.html` (bij de `nordpool`-conditie), `homeassistant-energie-besparen.html` (bij de zin "eigen template sensor" in `#stappenplan`), `thuisbatterij-simuleren-home-assistant.html` (bij de zin over `energy_import_tariff`). Dat zijn drie, conform de checklist. `zonnestroom-automatiseren-home-assistant.html` (voorstel stap 3) bestaat wel, maar gaat over teruglevering als trigger, niet over prijs; alleen toevoegen als daar een natuurlijke plek is.

## 11. FAQ (5 vragen, antwoorden als richting voor stap 6)
1. **Wat is het verschil tussen de marktprijs- en de all-in-sensor in Home Assistant?**
   De marktprijs is de groothandelsprijs per kWh. De all-in prijs telt daar opslag, energiebelasting en btw bij op, en ligt dus vrijwel altijd hoger. Voor kosten in je dashboard en vaste prijsdrempels heb je de all-in prijs nodig.
2. **Kan ik de EnergyZero-integratie gebruiken als ik bij een andere leverancier zit?**
   Ja, maar alleen de marktprijs-sensor. De all-in sensor rekent met de opbouw van EnergyZero en klopt niet voor jouw contract. Gebruik de marktprijs als basis voor een eigen template-sensor.
3. **Waarom klopt de prijs van de Nord Pool-integratie niet met mijn energierekening?**
   Omdat die integratie alleen de basisprijs levert, zonder btw en zonder de kosten van je leverancier en de overheid. Dat is geen fout van de integratie, je moet die posten zelf optellen.
4. **Hoe pas ik mijn opslag of energiebelasting aan zonder YAML te bewerken?**
   Door ze in `input_number`-helpers te zetten en in je template naar die helpers te verwijzen. Een wijziging is dan een getal in de UI.
5. **Rekent mijn leverancier per uur of per kwartier af, en wat stel ik in?**
   Dat staat in je contract of de app van je leverancier. Stel in Home Assistant hetzelfde interval in, anders wijken je sensor en je factuur binnen het uur van elkaar af. (Antwoord pas definitief na feitcheck, zie onderdeel 13.)

## 12. Nuchtere CTA
Geen contract-affiliate als hoofd-CTA: de lezer heeft al een dynamisch contract, en een vergelijker hier verwatert de inhoud (`affiliate-regels`, niet stapelen).
- **Hoofd-CTA:** interne doorverwijzing naar `wasmachine-dynamisch-tarief.html`: "Prijssensor staat? Laat je wasmachine er dan op starten." Klopt met wat die pagina doet.
- **Secundair, alleen in "Wat je nodig hebt":** HomeWizard P1 Meter via Daisycon 18407 (`partner.homewizard.com/c/?si=18407&li=1795784&wi=419188`, `rel="noopener sponsored"`) voor wie nog geen verbruiksdata in Home Assistant heeft. Eén knop, geen tweede productpartner ernaast.
- Optioneel, onderaan in één zin: wie nog geen dynamisch contract heeft, leest eerst `dynamisch-contract.html` (daar staan de contract-CTA's al). Geen eigen leveranciersknop op deze pagina.

## 13. Feiten die vlak voor publicatie opnieuw gecontroleerd moeten worden
1. Energiebelasting op elektriciteit per kWh voor 2027 en het btw-tarief op energie (Belastingdienst / Rijksoverheid). Alleen nodig als er een getal op de pagina komt; liever helemaal geen bedragen.
2. Of leveranciers in 2027 per uur of per kwartier afrekenen, en of dat per leverancier verschilt.
3. Nord Pool-integratie (HA-docs): dekt het NL-gebied, levert basisprijs zonder btw en kosten, actuele entity-naamgeving.
4. EnergyZero-integratie (HA-docs): all-in én marktprijs-sensor, wat er in all-in zit, uur/kwartier-keuze, 10-minuten-verversing, actie `energyzero.get_energy_prices` met/zonder btw.
5. Energiedashboard: veld "entiteit met huidige prijs", vereiste eenheid/attributen, wel of geen herberekening met terugwerkende kracht.
6. Bestaan en status van de community-integraties voor Frank Energie en Essent (stap 2: custom component juni 2026). Niet noemen als de bron niet bekeken is.
7. Saldering per 1 januari 2027 (staat vast in `seo-richtlijnen.md`), maar stap 2 citeerde hiervoor een HA-docspagina als bron; die bron niet gebruiken.

## 14. Fotoplan (5 foto's, allemaal screenshots door Remy)
1. **EnergyZero-integratie met de twee sensoren** (sectie Optie 1). Laat zien hoe de lezer kan herkennen welke sensor all-in is en welke kaal; in tekst is dat abstract. Maker: Remy, screenshot. Ook nodig als Remy geen EnergyZero-klant is: de integratie werkt zonder contract (feitcheck).
2. **De drie helpers** (H3 Helpers). Toont hoe het eruitziet als het goed staat; scheelt de lezer zoekwerk in het menu. Maker: Remy, screenshot.
3. **Geschiedenisgrafiek marktprijs vs. all-in over 48 uur, in één grafiek** (sectie 1). Maakt het probleem in één oogopslag zichtbaar: de twee lijnen lopen parallel maar met een flink gat. Maker: Remy, screenshot. Belangrijkste foto.
4. **Energiedashboard-instelling met de nieuwe sensor gekozen** (H3 Energiedashboard). Het juiste keuzeveld is in tekst lastig te beschrijven. Maker: Remy, screenshot.
5. ~~Sensorwaarde naast leveranciersapp~~ vervalt: Remy heeft geen dynamisch contract (23-12-2026). Vervanging: **de template-sensor in het entiteitenoverzicht met zijn huidige waarde en de attributen** (H3 YAML), zodat de lezer ziet hoe een werkende sensor eruitziet. Maker: Remy, screenshot.

Alt-teksten en `loading="lazy"` + `max-width` in stap 6. Geen fabrikantbeelden nodig, geen bestaande foto's hergebruiken (HomeWizard-reviewfoto's zijn verboden buiten die twee pagina's).

## 15. Eigen materiaal van Remy
| Wat | Waar | Wat Remy moet doen | Kan het artikel zonder? |
|---|---|---|---|
| Werkende template-sensor + helpers in eigen HA | H3 Helpers, H3 YAML | EnergyZero- of Nord Pool-integratie toevoegen, 3 helpers + template aanmaken, YAML kopiëren | **Nee.** Ongeteste YAML publiceren is precies wat de site niet wil. |
| 48 uur geschiedenis marktprijs vs. all-in | Sectie 1, foto 3 | Sensor 2 dagen laten lopen, één geschiedenisgrafiek met beide sensoren | Ja, maar dan zwak. Sterk aanbevolen. |
| Vergelijking met eigen leveranciersapp, 4 tot 6 uren | Sectie Controleren, foto 5 | Per uur sensorwaarde en app-prijs noteren; vermelden welk verschil er was en wat de oorzaak bleek | **Vervalt.** Remy heeft geen dynamisch contract (bevestigd 23-12-2026). De sectie blijft als methode staan, zonder eigen resultaat, en de pagina zegt dat eerlijk. Geen verzonnen vergelijking. |
| Eigen fout of verrassing tijdens het instellen | Veelgemaakte fouten | Opschrijven wat er bij het bouwen misging (bijv. btw dubbel, entity-naam anders dan verwacht) | Ja, maar het is de goedkoopste manier om de pagina persoonlijk te maken. |
| Screenshots integratie, helpers, dashboard | Foto 1, 2, 4 | Screenshots tijdens het bouwen | Ja, maar dan wordt het navertelde docs-uitleg (beslisregel 2). |

Volgorde voor Remy: eerst bouwen en 48 uur laten draaien, daarna pas stap 6.
