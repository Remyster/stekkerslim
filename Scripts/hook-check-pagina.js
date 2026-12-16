#!/usr/bin/env node
/**
 * hook-check-pagina.js — Claude Code-hook rond check-pagina.js.
 *
 * Draait automatisch na elke Edit/Write van Claude op een .html-pagina in de
 * root van de repo (ingesteld in .claude/settings.json).
 *
 * Meldt alleen NIEUWE fouten: controles die in de versie in git (HEAD) nog
 * goed gingen en na de bewerking falen. Reden: op 16 december 2026 faalden 54
 * van de 55 pagina's al op één of meer punten (oude title-lengtes, geen
 * FOTO-plaatshouders op oude artikelen, enz.). Alles melden zou bij elke
 * kleine prijsfix tien oude fouten opleveren, en dan leert iedereen de
 * melding te negeren. Een nieuwe pagina, die nog niet in git staat, krijgt
 * wel de volledige lijst.
 *
 * Exitcode 2 + tekst op stderr = Claude krijgt de melding te zien en moet het
 * herstellen. Exitcode 0 = niets aan de hand (of geen pagina).
 * Fouten in de hook zelf blokkeren nooit: dan exit 0 met een waarschuwing.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const REPO = path.resolve(__dirname, '..');

// Controles die op een gewone pagina-edit niet zinnig zijn om op te blokkeren.
// "Foto-plekken aangegeven" is bedoeld voor de blog-pipeline (stap 6): op een
// gepubliceerd artikel zijn de foto's al echt geplaatst of bewust weggelaten.
const NEGEER_BIJ_BESTAAND = ['Foto-plekken aangegeven'];

// "Title max 60 tekens (81)" -> "Title max 60 tekens": het getal mag veranderen
// zonder dat het een nieuwe fout is.
const sleutel = (naam) => naam.replace(/\s*\([^)]*\)\s*$/, '').trim();

function leesInvoer() {
  try { return JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { return {}; }
}

function main() {
  const invoer = leesInvoer();
  const bestand = invoer.tool_input && invoer.tool_input.file_path;
  if (!bestand || !/\.html?$/i.test(bestand)) return 0;

  const abs = path.resolve(invoer.cwd || REPO, bestand);
  // Alleen pagina's direct in de repo-root. Geen Kennisbank, geen reviewversies elders.
  if (path.dirname(abs) !== REPO || !fs.existsSync(abs)) return 0;

  const { controles } = require('./check-pagina.js');
  const rel = path.basename(abs);

  // controles() leest process.argv[2] voor de bestandsnaam (_SP-check) en de
  // map (afbeeldingen-check). Die moeten naar het echte bestand wijzen.
  process.argv[2] = abs;

  const nu = controles(fs.readFileSync(abs, 'utf8')).filter((x) => !x.ok);
  if (nu.length === 0) return 0;

  let oud = null;
  try {
    oud = execFileSync('git', ['show', 'HEAD:' + rel], {
      cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024,
    });
  } catch { /* nieuw bestand, nog niet in git */ }

  let nieuw;
  let kop;
  if (oud === null) {
    nieuw = nu;
    kop = 'check-pagina.js: NIEUWE pagina ' + rel + ' faalt op ' + nu.length + ' controle(s):';
  } else {
    const alFout = new Set(controles(oud).filter((x) => !x.ok).map((x) => sleutel(x.naam)));
    nieuw = nu.filter((x) => !alFout.has(sleutel(x.naam)) && !NEGEER_BIJ_BESTAAND.includes(sleutel(x.naam)));
    kop = 'check-pagina.js: deze bewerking van ' + rel + ' breekt ' + nieuw.length +
      ' controle(s) die in HEAD nog goed gingen:';
  }
  if (nieuw.length === 0) return 0;

  const regels = [kop];
  nieuw.forEach((x) => regels.push('  FOUT ' + x.naam + '\n       ' + x.uitleg));
  regels.push('Herstel dit in ' + rel + ' voordat je verdergaat. Volledig rapport: node Scripts/check-pagina.js ' + rel);
  process.stderr.write(regels.join('\n') + '\n');
  return 2;
}

try {
  process.exit(main());
} catch (e) {
  process.stderr.write('hook-check-pagina.js liep zelf vast (blokkeert niet): ' + e.message + '\n');
  process.exit(0);
}
