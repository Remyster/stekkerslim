---
description: Wekelijkse batch van 4 Pinterest-pins met realistische Gemini-foto's, na akkoord ingepland
---

Maak in één sessie **4 nieuwe Pinterest-pins** voor StekkerSlim.nl: allemaal met een **realistische Gemini-foto** en een grappige of herkenbare kop. Besluit van Remy op 27-12-2026, na de pin "Stook jij alleen voor de kat?": dit soort foto's trekt mensen aan.

## Stijl, voor alle vier
- Licht en simpel, voor gewone mensen. Geen donkere achtergronden.
- Eén grote kop van ongeveer 5 tot 8 woorden, één beeld, navy balk onderaan met `stekkerslim.nl`. Formaat 1000×1500.
- Kleuren: navy `#0B1628`, groen `#00D17A`, geel `#FFD23F`, plus een pastelachtergrond.
- Getallen en claims alleen als ze op de pagina staan. Controleer dat in het bestand zelf.

## Stap 1: onderwerpen kiezen
Open `Kennisbank/pinterest-pins.md`. Neem open rijen uit de wachtrij en vul aan tot 4. Een nieuwe variant van een pagina die goed klikt mag ook. Link nooit naar een doorverwijspagina (`grep -c 'http-equiv="refresh"' <bestand>`).

Bedenk per pagina eerst het herkenbare moment uit het dagelijks leven, en zoek het haakje in het artikel zelf. Voorbeeld: "stookte door als ik op mijn werk zat" werd een slapende kat boven de radiator. Vier verschillende taferelen, dus niet vier keer een kat.

## Stap 2: foto's maken
1. Gemini (`gemini.google.com/app`), Deep Research-chip uit. Eén prompt per foto, versturen met Enter, ongeveer 30 seconden wachten.
2. Vraag een fotorealistische, lichte foto, verticaal 2:3: daglicht, gewoon bewoond Nederlands huis, 35mm, onderwerp in de onderste helft. **Zonder tekst, cijfers, logo's of watermerk.**
3. Controleer het beeld op rare details, zoals verkeerde stopcontacten, poten of handen. Bij twijfel opnieuw.
4. Download na akkoord van Remy: foto openen, menu rechtsboven, Downloaden. Komt als `Gemini_Generated_Image_*.jpeg` in Downloads. Werkte op 27-12-2026.

Doe nooit alsof een Gemini-foto een eigen foto, eigen meting of echt getest product is. Heeft Remy een eigen foto die past, dan gaat die voor. De foto's in de technische regels van `CLAUDE.md` blijven beperkt tot hun eigen pagina's.

## Stap 3: opmaken
Gebruik `Kennisbank/pinterest-sjabloon/foto.py`: pastelvlak met kop bovenin, foto eronder, navy balk. Kop, onderregel, achtergrondkleur en uitsnede per pin aanpassen, daarna PNG via Chrome headless. Werk in de scratchpad, want `file_upload` accepteert alleen bestanden uit de scratchpad of de projectmap. `maak.py` (tekeningen) blijft bewaard als reserve.

## Stap 4: voorleggen
Laat alle vier zien met titel, beschrijving, alt-tekst, link en datum. **Pas inplannen na akkoord van Remy.** Eén akkoord voor de hele batch is genoeg.

## Stap 5: inplannen
Via `nl.pinterest.com/pin-builder/`, één pin per keer:
- Afbeelding met `file_upload` op het bestandsveld.
- Titel, beschrijving (2-4 zinnen), alt-tekst en volledige link. Board "Zonnepanelen & Besparen".
- "Mark as AI-Modified" altijd aan.
- "Publish at a later date", één pin per dag om 20:00.
- "Later publiceren" en "Add alt text" reageren op een coördinaat-klik, niet betrouwbaar op een ref.
- Lees titel, link, datum, tijd en AI-label met JS terug vóór de klik op Publish. Controleer daarna de lijst Scheduled Pins.

## Stap 6: loggen
Werk `Kennisbank/pinterest-pins.md` bij: status, datum, en per pin **tekening** of **foto**. Vergelijk na 30 dagen de uitgaande klikken per soort. Bij kleine aantallen is een verschil een aanwijzing, geen bewijs.
