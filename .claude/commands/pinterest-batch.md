---
description: Wekelijkse batch van 4 Pinterest-pins (2 zelf getekend, 2 met Gemini-foto), na akkoord ingepland
---

Maak in één sessie **4 nieuwe Pinterest-pins** voor StekkerSlim.nl: **2 tekeningen** (door Claude) en **2 foto's** (Gemini). Besluit van Remy op 27-12-2026. Zo zien we ook welke soort meer klikken oplevert.

## Stijl, voor alle vier
- Licht en simpel, voor gewone mensen. Geen donkere achtergronden.
- Eén grote kop van ongeveer 5 tot 8 woorden, één beeld, navy balk onderaan met `stekkerslim.nl`. Formaat 1000×1500.
- Kleuren: navy `#0B1628`, groen `#00D17A`, geel `#FFD23F`, plus een pastelachtergrond.
- Getallen en claims alleen als ze op de pagina staan. Controleer dat in het bestand zelf.

## Stap 1: onderwerpen kiezen
Open `Kennisbank/pinterest-pins.md`. Neem open rijen uit de wachtrij en vul aan tot 4. Een nieuwe variant van een pagina die goed klikt mag ook. Link nooit naar een doorverwijspagina (`grep -c 'http-equiv="refresh"' <bestand>`). Wissel af welk onderwerp een tekening en welk een foto krijgt, anders vergelijk je onderwerpen in plaats van stijlen.

## Stap 2: twee tekeningen
Gebruik `Kennisbank/pinterest-sjabloon/maak.py` als basis: HTML met SVG, daarna een PNG via Chrome headless. Werk in de scratchpad, want `file_upload` accepteert alleen bestanden uit de scratchpad of de projectmap.

## Stap 3: twee foto's
1. Gemini (`gemini.google.com/app`), Deep Research-chip uit. Vraag een realistische, lichte foto, verticaal 2:3, met daglicht en een gewoon Nederlands huis, en met rustige ruimte bovenin voor de kop. **Vraag om een foto zonder tekst, cijfers of logo's.**
2. Controleer het beeld op rare details, zoals verkeerde stopcontacten of vreemde handen.
3. Remy downloadt de foto's; dat lukt niet betrouwbaar via de browserextensie. Laat Remy ze in een map zetten die deze sessie mag lezen.
4. Claude zet kop, streep en onderbalk eroverheen met hetzelfde sjabloon.

Doe nooit alsof een Gemini-foto een eigen foto, eigen meting of echt getest product is. Heeft Remy een eigen foto die past, dan gaat die voor. De foto's in de technische regels van `CLAUDE.md` blijven beperkt tot hun eigen pagina's.

## Stap 4: voorleggen
Laat alle vier zien met titel, beschrijving, alt-tekst, link en datum. **Pas inplannen na akkoord van Remy.** Eén akkoord voor de hele batch is genoeg.

## Stap 5: inplannen
Via `nl.pinterest.com/pin-builder/`, één pin per keer:
- Afbeelding met `file_upload` op het bestandsveld.
- Titel, beschrijving (2-4 zinnen), alt-tekst en volledige link. Board "Zonnepanelen & Besparen".
- "Mark as AI-Modified" aan bij tekeningen en Gemini-foto's.
- "Publish at a later date", één pin per dag om 20:00.
- "Later publiceren" en "Add alt text" reageren op een coördinaat-klik, niet betrouwbaar op een ref.
- Lees titel, link, datum, tijd en AI-label met JS terug vóór de klik op Publish. Controleer daarna de lijst Scheduled Pins.

## Stap 6: loggen
Werk `Kennisbank/pinterest-pins.md` bij: status, datum, en per pin **tekening** of **foto**. Vergelijk na 30 dagen de uitgaande klikken per soort. Bij kleine aantallen is een verschil een aanwijzing, geen bewijs.
