---
description: Wekelijkse linkbuilding-ronde — reacties checken, follow-ups en 2-3 nieuwe linkverzoeken mailen vanaf info@stekkerslim.nl, loggen en de volgende agenda-afspraak met concrete taken zetten
---

Wekelijkse outreach-ronde voor backlinks (woensdag, of wanneer Remy `/mailen` typt). Doel: een paar echte links van Nederlandse smarthome-, Home Assistant- en P1-sites en van merken die we gereviewd hebben, zodat Google de site serieuzer neemt en de niet-geïndexeerde pagina's alsnog oppakt. Puur linkverzoeken en reviewcontact, geen betaalde links.

**Bron van waarheid: `D:\Mijn Drive\Remy-Vault\Projecten\StekkerSlim-bestanden\backlink-outreach.md`** (privé, in de vault). Deze repo is openbaar: zet het logboek, mailadressen, afspraken of verkoopaantallen nooit in de repo of in een commitbericht. Lees dat bestand eerst helemaal: wie is wanneer gemaild, wie heeft gereageerd, wie is afgevallen en waarom. Nooit iemand mailen die daar al als "afgevallen" of "niet meer benaderen" staat.

## Harde regels

1. **Altijd vanaf info@stekkerslim.nl.** Mail namens de site gaat nooit vanaf remyegberts@gmail.com.
   - **Gebruik NIET `mcp__claude_ai_Gmail__send_message` of `mcp__claude_ai_Gmail__reply` om te versturen.** Die hebben geen afzenderveld en versturen altijd vanaf het gmail-adres (zo misgegaan op 16-12-2026).
   - Versturen gaat via Gmail in Chrome (`mail.google.com`), met in het Van-veld het alias "Remy Stekkerslim <info@stekkerslim.nl>". De Van-regel verschijnt pas als het Aan-veld focus heeft. Bij een antwoord in een bestaande thread: klap het antwoordveld uit, klik op de afzender en kies het alias. Controleer met een screenshot vóór je op Verzenden klikt dat er "info@stekkerslim.nl" staat.
   - Hangt de browser (Gmail laadt niet, net als Facebook/Pinterest in dec 2026): maak de mail als concept met `mcp__claude_ai_Gmail__create_draft` (in de juiste thread) en zeg Remy dat hij in het concept het Van-veld op info@stekkerslim.nl zet en zelf verstuurt. Nooit als fallback alsnog via de connector versturen.
   - De Gmail-connector mag wel gebruikt worden om te **lezen** (reacties zoeken, threads openen).
2. **Pas versturen na akkoord van Remy.** Laat alle concepten in één overzicht zien (aan wie, onderwerp, volledige tekst). Eén akkoord voor de hele lijst is genoeg; past Remy iets aan, toon dat item opnieuw.
3. **Geen verzonnen e-mailadressen.** Een adres moet op de eigen site van de partij staan (contact-, pers- of colofonpagina) of uit een eerdere mailwisseling komen. Alleen een contactformulier: dat formulier via de browser invullen na akkoord, of noteren als "formulier, handmatig".
4. **Geen ruil die de inhoud raakt.** Niets aanbevelen wat Remy niet zelf getest heeft in ruil voor een link (zie HAProfs, sept 2026). Wel: een testexemplaar voor een eerlijke review, of een gewone link omdat de pagina nuttig is. Gratis ontvangen samples altijd vermelden. Bereik eerlijk en bescheiden noemen.
5. **Niet mailen:** de grote concurrenten (Frank Energie, Gaslicht.com, Consumentenbond, EasySwitch, Energienerds.nl). Die linken niet naar een concurrent. Thuisbatterij-sites hebben lage prioriteit (contentrichting sinds 24-09-2026: smarthome-cluster eerst).
6. **Follow-up-ritme:** eerste follow-up na minimaal 3 weken zonder reactie, maximaal één follow-up. Daarna status "geen reactie, afgesloten". Een follow-up moet iets nieuws bieden (nieuwe review, nieuwe meetdata), geen kale herinnering.

## Wat we aanbieden (in volgorde van kracht)

- **Fabrikanten van gereviewde producten** een link naar hun eigen review vragen: Indevolt (deel 1 + 2), Smartstuff (W1MC), Tapo, HomeWizard, Athom en Zuidwijk (Marcel linkt principieel niet).
- **Smarthome-/HA-sites en -blogs:** `smartstuff-w1mc-review.html` (eigen meetdata, 1 s vs 5 s, P1-OUT-valkuil) en `smarthome-p1-meter.html` (de best rankende pagina).
- **Overige:** `energiebespaar-calculator.html` of een andere calculator voor "handige links"-pagina's.

Check vóór het noemen van een pagina dat hij bestaat en geen doorverwijzing is (`grep -c 'http-equiv="refresh"' <bestand>`), anders toont de linkpreview "Verplaatst:".

## Stappen

### 1. Reacties checken
Zoek in Gmail (connector, alleen lezen) op reacties van iedereen in `backlink-outreach.md` met status "verstuurd" of "reactie afwachten", sinds de vorige ronde: `from:(adres1 OR adres2 ...) newer_than:14d`, en ook `to:info@stekkerslim.nl in:inbox newer_than:14d` op onbekende afzenders over links/reviews. Per reactie: samenvatten voor Remy en een antwoordconcept maken als dat nodig is.

### 2. Follow-ups bepalen
Wie heeft minimaal 3 weken niet gereageerd en nog geen follow-up gehad? Die komen op de lijst voor deze ronde (volgens regel 6).

### 3. 2-3 nieuwe doelen
Eerst de lijst "nog te controleren" en "niet verstuurd" in `backlink-outreach.md` aflopen. Leeg? Zoek 1-2 nieuwe: Nederlandse smarthome-/Home Assistant-blogs, P1-/ESPHome-hardwareverkopers, "handige links"-pagina's van energiecoöperaties of buurtinitiatieven. Per kandidaat: bestaat de site nog, wordt hij bijgehouden (posts van het laatste jaar), en is er een echt contactadres? Twijfel: niet mailen, wel noteren.

### 4. Concepten schrijven en voorleggen
Kort, persoonlijk en in het Nederlands (Engels bij buitenlandse merken). Noem wat je van hún site gezien hebt, wat de pagina hun lezers oplevert, één of twee links, en geen verplichting. Geen opsommingen, geen verkooppraat. Ondertekenen als "Remy Egberts, StekkerSlim.nl". Voorleggen volgens regel 2.

### 5. Versturen
Volgens regel 1, via de browser vanaf info@stekkerslim.nl. Antwoorden en follow-ups in de bestaande thread. Na versturen in de map Verzonden controleren dat afzender info@stekkerslim.nl is.

### 6. Loggen
Werk `backlink-outreach.md` in de vault bij (pad bovenaan): per partij datum, adres, wat gevraagd is, status. Ook de afvallers met reden. Niet committen en niet pushen: het logboek hoort niet in de openbare repo.

### 7. Maandelijks (eerste ronde van de maand)
Search Console → Links → "Externe links, meest gelinkte sites": nieuwe linkende domeinen noteren in `backlink-outreach.md`. Komt er een link binnen van iemand die we gemaild hebben, zet de status op "gelinkt" met de URL van de linkende pagina.

### 8. Volgende afspraak zetten
Maak in Google Calendar een **losse** (niet terugkerende) afspraak voor de volgende woensdag, 21:00-21:45 (20:00 is de QA-audit), titel "StekkerSlim — /mailen (linkbuilding)". In de beschrijving de concrete taken voor die ronde, met namen en datums:
- welke reacties verwacht worden (wie, sinds wanneer);
- welke follow-ups dan aan de beurt zijn (wie, eerste mail op welke datum);
- welke nieuwe doelen klaarliggen of nog gecontroleerd moeten worden;
- of het de maandelijkse GSC-linkcheck is;
- onderaan: "Start: terminal → cd Documents\Stekkerslim → claude → /mailen".
Een terugkerende afspraak niet gebruiken: elke week moet er een nieuwe in met de actuele taken.

### 9. Afsluiten
Korte samenvatting voor Remy: reacties, verstuurd (aan wie), afgevallen, nieuwe links gevonden, en de datum van de volgende afspraak. Daarna een entry in de vault (`Projecten/StekkerSlim.md`) en de memory.
