// Controleert de gebouwde website (site/) tegen de menukaart-pdf.
//   node tools/controleer-menu.mjs            (controleert site/)
//   node tools/controleer-menu.mjs --map _preview
// De lijst hieronder is rechtstreeks van de pdf overgetypt (bron/menukaart-origineel.pdf),
// los van content/menu.mjs. Verandert de menukaart? Pas dan BEIDE aan.

import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import gegevens from '../content/gegevens.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// --map: een andere gebouwde map controleren dan site/
const mapIndex = process.argv.indexOf('--map');
const SITE = path.resolve(ROOT, mapIndex >= 0 ? process.argv[mapIndex + 1] : 'site');

// nummer: [prijs, pepers, vegetarisch-blad op de pdf]
const PDF = {
  '2a': [13.0], '3a': [14.0], '4a': [15.0],
  '2b': [13.0], '3b': [14.0], '4b': [15.0],
  '37': [14.5, 0, true], '39': [12.5, 0, true], '40': [12.5, 0, true], '46': [16.0, 0, true],
  '5': [5.5], '6': [5.5, 0, true], '7': [6.5],
  '9': [6.0], '11': [6.0], '12': [6.0], '13': [5.0, 0, true], '14': [5.5],
  '15': [19.5], '16': [17.5], '16a': [18.5], '17': [16.0], '18': [16.0],
  '41': [14.5], '43': [17.5], '44': [19.5],
  '19': [13.5, 1], '20': [13.5, 1], '21': [13.5], '22': [13.5, 2], '23': [13.5, 1], '24': [13.5],
  '25': [15.5, 1], '26': [15.5, 1], '27': [15.5], '28': [15.5, 2], '29': [15.5, 1], '30': [15.5],
  '31': [17.5, 1], '32': [17.5, 1], '33': [17.5], '34': [17.5, 2], '35': [17.5, 1], '36': [17.5],
};
// "Add-ons for main dishes"
const PDF_EXTRAS = [2.5, 2.5, 3.5, 5.5, 5.5, 4.0, 4.5, 4.5, 4.0, 2.5];
// Dranken in volgorde; frisdrankgroep (Coca-Cola t/m Spa) als één regel van € 3,50
const PDF_DRANKEN = [3.5, 4.5, 4.5, 4.5, 8.0, 4.5, 5.5, 5.5, 3.5, 3.5];
const TIJDEN = { ma: '11:30–21:15', di: '11:30–21:15', wo: '11:30–21:15', do: '11:30–21:15', vr: '11:30–21:15', za: '11:30–21:15', zo: '13:00–20:45' };
// keuken sluit (opgegeven door de eigenaar op 2026-12-05, staat niet op de pdf)
const KEUKEN = { ma: '21:00', di: '21:00', wo: '21:00', do: '21:00', vr: '21:00', za: '21:00', zo: '20:30' };

// controlepunten uit de opdracht
const CONTROLE = { '2a': 13.0, '2b': 13.0, '3a': 14.0, '3b': 14.0, '4a': 15.0, '4b': 15.0, '19': 13.5, '25': 15.5, '31': 17.5, '16a': 18.5 };

const fouten = [];
const ok = [];
const fout = (m) => fouten.push(m);

function prijsUit(tekst) {
  const m = tekst.replace(/\u00a0/g, ' ').match(/€\s?(\d+)[,.](\d{2})/);
  return m ? Number(`${m[1]}.${m[2]}`) : NaN;
}

for (const taal of ['nl', 'en']) {
  const bestand = path.join(SITE, taal === 'nl' ? 'index.html' : 'en/index.html');
  const html = await readFile(bestand, 'utf8');

  // gerechten: elk gerecht (rij in een lijst of vakje in een raster) heeft data-nr en data-prijs,
  // en de zichtbare (of voor schermlezers voorgelezen) prijs moet daarmee kloppen.
  const gerechten = {};
  const gerechtRe = /<(li|td) class="gerecht[^"]*" id="nr-[^"]+" data-nr="([^"]+)" data-prijs="([^"]+)" data-peper="(\d)" data-labels="([^"]*)"[^>]*>([\s\S]*?)<\/\1>/g;
  for (const [, soort, nr, dataPrijs, peper, labels, inhoud] of html.matchAll(gerechtRe)) {
    const prijsTekst = soort === 'li' ? inhoud.match(/class="rij__prijs">([^<]+)</)[1] : inhoud.match(/class="vh">([^<]+)</)[1];
    const tekstPrijs = prijsUit(prijsTekst);
    if (Number(dataPrijs) !== tekstPrijs) fout(`[${taal}] nr. ${nr}: getoonde prijs ${tekstPrijs} wijkt af van ${dataPrijs}`);
    if (gerechten[nr]) fout(`[${taal}] nr. ${nr} staat twee keer op de site`);
    const l = labels.split(' ');
    // pepers: in een lijst als label bij het gerecht, in een raster bij de saus (zie hieronder)
    const pepers = soort === 'li' ? (inhoud.match(/class="i i--peper"/g) || []).length : Number(peper);
    gerechten[nr] = { prijs: tekstPrijs, pepers, vega: l.includes('vegetarisch'), halal: l.includes('halal-kip'), varken: l.includes('varkensvlees') };
  }
  // raster: de zichtbare pepers in de rijkop moeten kloppen met elk nummer in die rij
  for (const [, kop, cellen] of html.matchAll(/<tr><th scope="row">([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)) {
    const zichtbaar = (kop.match(/class="i i--peper"/g) || []).length;
    for (const [, nr, peper] of cellen.matchAll(/data-nr="([^"]+)" data-prijs="[^"]+" data-peper="(\d)"/g)) {
      if (Number(peper) !== zichtbaar) fout(`[${taal}] nr. ${nr}: ${zichtbaar} pepers zichtbaar in de rij, data zegt ${peper}`);
    }
  }
  const nrsSite = Object.keys(gerechten);
  const nrsPdf = Object.keys(PDF);
  for (const nr of nrsPdf) if (!gerechten[nr]) fout(`[${taal}] nr. ${nr} staat op de pdf maar niet op de site`);
  for (const nr of nrsSite) if (!PDF[nr]) fout(`[${taal}] nr. ${nr} staat op de site maar niet op de pdf`);
  for (const [nr, [prijs, pepers = 0, vega = false]] of Object.entries(PDF)) {
    const g = gerechten[nr];
    if (!g) continue;
    if (g.prijs !== prijs) fout(`[${taal}] nr. ${nr}: prijs ${g.prijs} op site, ${prijs} op pdf`);
    if (g.pepers !== pepers) fout(`[${taal}] nr. ${nr}: ${g.pepers} pepers op site, ${pepers} op pdf`);
    if (g.vega !== vega) fout(`[${taal}] nr. ${nr}: vegetarisch-label klopt niet met de pdf`);
  }
  for (const [nr, prijs] of Object.entries(CONTROLE)) {
    if (gerechten[nr]?.prijs !== prijs) fout(`[${taal}] controlepunt nr. ${nr} (${prijs}) klopt niet`);
  }
  // halal alleen bij kip, nooit samen met varkensvlees
  for (const [nr, g] of Object.entries(gerechten)) {
    if (g.halal && g.varken) fout(`[${taal}] nr. ${nr}: halal-kip en varkensvlees tegelijk`);
  }
  ok.push(`[${taal}] ${nrsSite.length} gerechten, nummers en prijzen gelijk aan de pdf`);

  // extra's
  const extrasBlok = html.match(/<section class="paneel paneel--extras"[\s\S]*?<\/section>/)[0];
  const extras = [...extrasBlok.matchAll(/class="extra__prijs">([^<]+)</g)].map((m) => prijsUit(m[1]));
  if (JSON.stringify(extras) !== JSON.stringify(PDF_EXTRAS)) fout(`[${taal}] extra's: ${extras} ≠ pdf ${PDF_EXTRAS}`);
  const ruilBlok = extrasBlok.match(/extras__blok--ruil[\s\S]*?<\/div>/)[0];
  if (!/\+ €\s?2[,.]50/.test(ruilBlok.replace(/\u00a0/g, ' '))) fout(`[${taal}] ruilen: + € 2,50 ontbreekt`);
  ok.push(`[${taal}] ${extras.length} extra's gelijk aan de pdf (ruilen + € 2,50 apart)`);

  // dranken
  const drankBlok = html.match(/<section class="paneel paneel--dranken"[\s\S]*?<\/section>/)[0];
  const dranken = [...drankBlok.matchAll(/class="extra__prijs">([^<]+)</g)].map((m) => prijsUit(m[1]));
  if (JSON.stringify(dranken) !== JSON.stringify(PDF_DRANKEN)) fout(`[${taal}] dranken: ${dranken} ≠ pdf ${PDF_DRANKEN}`);
  ok.push(`[${taal}] ${dranken.length} drankregels gelijk aan de pdf`);

  // contact en tijden
  const tel = [...html.matchAll(/href="tel:([^"]+)"/g)].map((m) => m[1]);
  if (!tel.length || tel.some((t) => t !== '+31203657971')) fout(`[${taal}] verkeerde tel-link: ${[...new Set(tel)]}`);
  if (!html.includes('020 365 7971')) fout(`[${taal}] telefoonnummer 020 365 7971 ontbreekt`);
  if (!html.includes('Johan Cruijff Boulevard 81') || !html.includes('1101 DL')) fout(`[${taal}] adres ontbreekt`);
  const route = html.match(/href="(https:\/\/www\.google\.com\/maps\/dir\/[^"]+)"/);
  if (!route || !decodeURIComponent(route[1].replace(/\+/g, ' ')).includes('Johan Cruijff Boulevard 81, 1101 DL Amsterdam')) fout(`[${taal}] routelink klopt niet`);
  for (const [dag, tijd] of Object.entries(TIJDEN)) {
    const rij = html.match(new RegExp(`<tr data-dag="${dag}">[\\s\\S]*?</tr>`));
    if (!rij || !rij[0].includes(tijd)) fout(`[${taal}] openingstijd ${dag} is niet ${tijd}`);
  }
  const zondagNoot = html.match(/<tr data-dag="zo">[\s\S]*?<span class="tijden__noot">([^<]+)<\/span>/)?.[1];
  const bovenaan = html.match(/<p class="hero__vandaag">([\s\S]*?)<\/p>/)?.[1];
  if (!zondagNoot?.includes('12:00') || !bovenaan?.includes(`<span data-uitzondering="zo"><br>${zondagNoot}</span>`)) {
    fout(`[${taal}] uitzondering voetbal zondag 12:00 ontbreekt bovenaan of wijkt af van de openingstijden`);
  }
  // keuken: per dag in de paginadata en kort in de bovenkant (zonder JavaScript)
  const paginaData = JSON.parse(html.match(/<script type="application\/json" id="pagina-data">([\s\S]*?)<\/script>/)[1]);
  for (const [dag, tijd] of Object.entries(KEUKEN)) {
    if (paginaData.tijden[dag]?.keuken !== tijd) fout(`[${taal}] keuken ${dag} sluit niet om ${tijd}`);
  }
  const keukenKort = html.match(/<span data-keuken>([^<]*)<\/span>/);
  if (!keukenKort || !keukenKort[1].includes('21:00') || !keukenKort[1].includes('20:30')) fout(`[${taal}] keukentijden ontbreken bovenaan`);
  // 21:00 mag alleen als keukentijd voorkomen, nooit als sluitingstijd van de zaak (die is 21:15)
  const zonderKeuken = html.replace(/<script type="application\/json" id="pagina-data">[\s\S]*?<\/script>/, '').replace(/<span data-keuken>[^<]*<\/span>/, '');
  if (zonderKeuken.includes('21:00')) fout(`[${taal}] 21:00 staat op de site als sluitingstijd (de zaak sluit 21:15; alleen de keuken om 21:00)`);
  const keukenNoot = html.match(/<p class="tijden__keuken">([^<]*)<\/p>/);
  const kwartier = taal === 'nl' ? 'een kwartier voor sluitingstijd' : '15 minutes before closing time';
  if (!keukenNoot || !keukenNoot[1].includes(kwartier)) fout(`[${taal}] bij openingstijden ontbreekt dat de keuken ${kwartier} sluit`);
  ok.push(`[${taal}] keuken sluit ma–za 21:00 en zo 20:30 (een kwartier voor sluitingstijd), 21:00 alleen bij de keukentijd`);
  ok.push(`[${taal}] ${tel.length} tel-links naar +31203657971, adres, routelink en openingstijden kloppen`);

  // Alleen de bevestigde sluitingsmelding op de Arena-pagina mag een dialoog openen.
  const titel = taal === 'nl' ? 'Feestdagen' : 'Holiday closure';
  const dialoog = '<dialog id="arena-sluiting"';
  const kop = `<h2 id="sluiting-titel">${titel}</h2>`;
  let controle = html;
  if (gegevens.sluiting) {
    if (!html.includes(dialoog) || !html.includes(kop) || !html.includes('<p class="sluiting" hidden>')) {
      fout(`[${taal}] sluitingsmelding ontbreekt`);
    }
    controle = html.replace(dialoog, '').replace(kop, '');
  }
  // verboden onderdelen en beweringen die de zaak niet heeft bevestigd
  for (const woord of ['winkelmand', 'shopping cart', 'checkout', 'inloggen', 'log in', 'bezorgkosten', '<form', 'open keuken', 'open kitchen', 'feestdag', 'kung pao', '<dialog', '.pdf']) {
    if (controle.toLowerCase().includes(woord)) fout(`[${taal}] bevat '${woord}'`);
  }
}

// ---------- hoofdpagina asiankitchen.nl ----------
// Echte site: site-hoofdpagina/ komt in de hoofdmap van de hosting, site/ in de map Arena.
// Preview: de hoofdpagina staat in <map>/hoofdpagina/ en de Arena-site in <map>.
const PREVIEW_MAP = mapIndex >= 0;
const HOOFD = PREVIEW_MAP ? path.join(SITE, 'hoofdpagina') : path.resolve(ROOT, 'site-hoofdpagina');
if (!existsSync(path.join(HOOFD, 'index.html'))) {
  fout(`hoofdpagina ontbreekt (${path.relative(ROOT, HOOFD)}/index.html)`);
} else {
  for (const taal of ['nl', 'en']) {
    const pagina = taal === 'nl' ? path.join(HOOFD, 'index.html') : path.join(HOOFD, 'en/index.html');
    const html = await readFile(pagina, 'utf8');
    const map = path.dirname(pagina);
    const tel = [...html.matchAll(/href="tel:([^"]+)"/g)].map((m) => m[1]);
    if (!tel.length || tel.some((t) => t !== '+31203657971')) fout(`[hoofd ${taal}] verkeerde tel-link`);
    for (const tekst of ['Johan Cruijff Boulevard 81', '1101 DL', 'Vijzelstraat 5a', '1017 HD', '11:30–21:15', '13:00–20:45']) {
      if (!html.includes(tekst)) fout(`[hoofd ${taal}] '${tekst}' ontbreekt`);
    }
    if (!/href="[^"]*Munt\/#!\/Home"/.test(html)) fout(`[hoofd ${taal}] knop naar Vijzel (Munt/#!/Home) ontbreekt`);
    if (html.includes('21:00')) fout(`[hoofd ${taal}] 21:00 staat op de hoofdpagina`);
    if (gegevens.sluiting) {
      const artikelen = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
      const metMelding = artikelen.filter(el => el.includes('class="sluiting"'));
      if (metMelding.length !== 1 || !metMelding[0].includes('aria-labelledby="h-arena"')) {
        fout(`[hoofd ${taal}] alleen Arena hoort een sluitingsmelding te hebben`);
      }
    }
    for (const woord of ['winkelmand', 'shopping cart', 'checkout', 'inloggen', 'log in', '<form', '<dialog', '.pdf']) {
      if (html.toLowerCase().includes(woord)) fout(`[hoofd ${taal}] bevat '${woord}'`);
    }
    // elke eigen link moet naar een bestaand bestand wijzen (Arena/ = de map site/)
    let n = 0;
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|tel:|mailto:|#)/.test(ref) || ref.includes('Munt/')) continue;
      let doel = path.resolve(map, ref.split(/[?#]/)[0]);
      if (!PREVIEW_MAP) {
        const arenaMap = path.join(HOOFD, 'Arena');
        if (doel === arenaMap || doel.startsWith(arenaMap + path.sep)) doel = path.join(SITE, path.relative(arenaMap, doel));
      }
      if (ref.endsWith('/') || ref === './' || ref === '../') doel = path.join(doel, 'index.html');
      n++;
      if (!existsSync(doel)) fout(`[hoofd ${taal}] link '${ref}' wijst naar niets`);
    }
    ok.push(`[hoofd ${taal}] Arena en Vijzel met adres, tel-link en ${n} eigen links die allemaal bestaan`);
  }
}

// kruiscontrole met de eerdere import in Asian Kitchen OS (als die op deze computer staat)
const OS = process.env.AK_OS_MENU_DATA || path.resolve(ROOT, '../AK/asian-kitchen-os/packages/database/src/seed/menu-data.ts');
if (existsSync(OS)) {
  const ts = await readFile(OS, 'utf8');
  let n = 0;
  for (const m of ts.matchAll(/number: '([^']+)',[\s\S]*?priceCents: (\d+)/g)) {
    if (!PDF[m[1]]) continue;
    n++;
    if (PDF[m[1]][0] * 100 !== Number(m[2])) fout(`kruiscontrole: nr. ${m[1]} is ${m[2]} cent in Asian Kitchen OS`);
  }
  ok.push(`kruiscontrole met Asian Kitchen OS: ${n} gerechten vergeleken`);
}

for (const m of ok) console.log('OK   ' + m);
for (const m of fouten) console.log('FOUT ' + m);
console.log(fouten.length ? `\n${fouten.length} fout(en) gevonden.` : '\nAlles klopt.');
process.exit(fouten.length ? 1 : 0);
