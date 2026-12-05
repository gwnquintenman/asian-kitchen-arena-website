# Website Asian Kitchen Arena

Informatiewebsite voor Asian Kitchen Arena (Johan Cruijff Boulevard 81, Amsterdam): menu,
afhalen, openingstijden, adres en "goed om te weten". In het Nederlands en Engels.
Eerst ontworpen voor de telefoon, daarna voor tablet en computer.

- **Preview:** https://gwnquintenman.github.io/asian-kitchen-arena-website/
  (alleen om te bekijken; komt niet in Google)
- **Kant-en-klare website:** de map `site/`. Dit is wat op de hosting moet.
- **Downloadpakketten** (map `pakket/`): `upload-naar-hosting-Arena.zip` (alleen de website) en
  `asian-kitchen-arena-website-bronbestanden.zip` (alles, ook de bronbestanden).

Het is een gewone informatiesite. Er is geen online bestellen, winkelmandje, betalen, bezorgen,
reserveren, inloggen, contactformulier of menukaart-download. Wie wil bestellen, belt
(`tel:+31203657971`) en haalt het eten op.

## Opbouw van de pagina

1. **Bovenkant** (donker, zoals de zwarte menukaart): wat je er haalt, belknop, "vandaag open",
   uitgesneden gerechtfoto's met de rode Nr.-stippen van de menukaart.
2. **Menu** in tabbladen. Elk gerecht staat op dezelfde manier: nummer, naam, prijs, wat erbij zit
   en duidelijke labels (halal kip, vegetarisch, pittig, varkensvlees). Boven het menu staat wat de
   labels betekenen. Wokgerechten zijn ingedeeld per kip, rundvlees en garnalen.
3. **Bestellen en afhalen**: in vier stappen, geen bezorging.
4. **Openingstijden en adres**, met de dag van vandaag gemarkeerd en een routeknop.
5. **Goed om te weten**: bezorgen, reserveren, halal, allergie, vegetarisch, pepers, voetbal, betalen.

## Waar pas je wat aan?

| Wat | Bestand |
|---|---|
| Gerechten, nummers, prijzen, beschrijvingen, labels (halal kip, vegetarisch, varkensvlees, pepers) | `content/menu.mjs` |
| Extra's en dranken | onderaan `content/menu.mjs` |
| Telefoonnummer, adres, openingstijden, hoe laat de keuken sluit (`keuken`), routeknop | `content/gegevens.mjs` |
| Alle andere teksten (NL en EN naast elkaar), ook de vragen bij "Goed om te weten" | `content/teksten.mjs` |
| Allergenen per gerecht (zodra de keuken ze heeft gecontroleerd) | `content/menu.mjs`, veld `allergenen` |
| Foto's | `src/images/` (originelen in `bron/foto-origineel/`) |
| Kleuren en opmaak | `src/styles.css` |

Voorbeelden (let op: een punt, geen komma):
- Prijs van nr. 15 naar € 20,00: zoek `gerecht('15', 19.5,` en maak er `gerecht('15', 20.0,` van.
- Wokgerecht nr. 19 naar € 14,00: zoek `gerecht('19', 13.5,` en maak er `gerecht('19', 14.0,` van.
  (Elk gerecht heeft zijn eigen prijs; verandert een hele groep, pas dan elke regel van die groep aan.)

**Na elke aanpassing:** dubbelklik `bouw.cmd`. Dat maakt de map `site/` opnieuw en controleert
het menu tegen de pdf. Staat er "Alles klopt.", dan is het goed. Als de menukaart zelf verandert
(nieuwe prijzen), pas dan ook de controlelijst bovenaan `tools/controleer-menu.mjs` aan.
Je kunt dit ook aan Claude vragen.

Nodig: Node.js (staat al op deze computer). Er hoeft verder niets geïnstalleerd te worden.

## Op de bestaande hosting zetten

Doe dit pas als de preview is goedgekeurd.

asiankitchen.nl staat bij **one.com**. Op de hosting staan naast elkaar:
- de hoofdpagina (losse bestanden en de mappen `css`, `js`, `images`): **niet aanraken**;
- de map `Munt`: de vestiging Vijzelstraat/Muntplein: **niet aanraken**;
- de map `Arena`: alleen deze wordt vervangen.

De nieuwe site gebruikt alleen bestanden in zijn eigen map. De hoofdpagina en Vijzel blijven
dus precies hetzelfde. De link "Arena" op de hoofdpagina (`Arena/#!/Home`) komt gewoon
bovenaan de nieuwe pagina uit.

Werkwijze: eerst de nieuwe site naast de oude zetten, testen, en dan twee mappen van naam
wisselen. Zo is de Arena-pagina geen moment kapot en kun je altijd terug.

1. Log in bij one.com en open **Bestandsbeheer / File Manager**
   (https://filemanager.one.com/). Je ziet de mappen `Arena` en `Munt`.
2. **Back-up:** selecteer de map `Arena` en download die naar je computer. Bewaar het
   zip-bestand goed.
3. Maak naast `Arena` en `Munt` een nieuwe map **`Arena-nieuw`**.
4. Open `Arena-nieuw`, upload `pakket/upload-naar-hosting-Arena.zip` en pak het zip-bestand daar
   uit. Daarna kan het zip-bestand op de server weg.
   Controleer: in `Arena-nieuw` staan nu **direct** `index.html`, `en`, `assets`, `fonts`,
   `images`, `robots.txt` en `sitemap.xml`. Staan ze in nog een extra map daaronder, verplaats
   ze dan een niveau omhoog.
5. **Test** https://www.asiankitchen.nl/Arena-nieuw/ op je telefoon: menu, tabbladen,
   belknop, routeknop, EN/NL-wissel. Alles moet werken (de oude site staat nog gewoon online).
6. **Wissel:** hernoem `Arena` naar `Arena-oud`, en daarna `Arena-nieuw` naar **`Arena`**
   (met hoofdletter A, precies zo; `arena` met kleine a werkt niet).
7. Open https://www.asiankitchen.nl/Arena/ en de hoofdpagina https://www.asiankitchen.nl/
   (klik op Arena) en ook de Vijzel-pagina (klik op Muntplein). Ververs met Ctrl+F5 of open
   op de telefoon een nieuw tabblad.
8. Iets mis? Hernoem terug: `Arena` → `Arena-nieuw` en `Arena-oud` → `Arena`. Dan staat de
   oude site er meteen weer.
9. Alles goed? Verwijder na een paar dagen de map `Arena-oud` (de back-up staat op je
   computer). Zolang die map er staat, is de oude site nog te vinden op `/Arena-oud/`.

Geen Bestandsbeheer of lukt uitpakken niet? Pak het zip-bestand dan op je computer uit en zet
de bestanden met FileZilla (SFTP, inloggegevens staan in het one.com-beheer) in `Arena-nieuw`.
Of vraag de webbouwer/one.com om stap 3 t/m 6 te doen met dit zip-bestand.

Komt de site op een ander adres dan `https://www.asiankitchen.nl/Arena/`? Pas dan
`websiteUrl` aan in `content/gegevens.mjs` en dubbelklik `bouw.cmd` voordat je uploadt.

## Hoe het gebouwd is (kort)

- Gewone statische website: HTML, CSS en een klein beetje JavaScript (tabbladen in het menu,
  "vandaag open", een vraag openklappen vanuit een link). Zonder JavaScript staat het hele menu
  gewoon onder elkaar. Bij printen komt ook het hele menu op papier.
- `build.mjs` maakt de pagina's uit `content/`. Alleen een vaste lijst bestanden gaat naar `site/`.
- `tools/controleer-menu.mjs` vergelijkt alle nummers, prijzen, pepers, labels, extra's, dranken,
  tel-links, adres en openingstijden met een losse overtypelijst van de pdf, en controleert dat
  er geen formulieren, downloads of onbevestigde beweringen op de site staan.
- `tools/preview-publiceren.mjs` zet een nieuwe versie op de previewlink (GitHub Pages,
  branch `gh-pages`, met 'niet indexeren'). De echte website verandert daar niet door.
- `tools/maak-afbeeldingen.py` maakt de webfoto's en het woordmerk uit de originelen (alleen nodig
  bij nieuwe foto's; vraagt Python met Pillow).
- Lettertypen: Barlow Condensed (koppen) en Barlow (tekst), vrije licentie (`src/fonts/OFL.txt`),
  op de eigen server; er wordt niets bij Google of andere diensten opgehaald.
- Foto's: uit de eigen menukaart-pdf (nr. 11, 13, 14, 22, 39, 40 en het logo) en de rode
  afhaalbox. Geen stockfoto's en geen gegenereerde beelden.
- Vormgeving volgens de Website Kit in de AK-vault: geen AI-trucs (geen telcijfers, verlopen,
  glaseffecten, icoontjeskaarten of slogans), alleen beweging waar die iets doet, en
  `prefers-reduced-motion` wordt gerespecteerd.

## Nog te bevestigen

1. **Allergenen per gerecht.** Er is geen gecontroleerde lijst. De site zegt dat eerlijk (bij
   "Goed om te weten") en vraagt klanten het bij het bellen te melden. Het concept van de oude
   website staat in `bron/allergenen-oude-website.md` (onvolledig: o.a. oestersaus en Gong Bao).
2. **Frisdrankprijs.** Op de pdf staat € 3,50 alleen naast Coca-Cola, met Sprite tot en met Spa
   eronder. De site toont de hele groep voor € 3,50.
3. **Overige voorgerechten.** Alleen de 5 bites van de pdf staan erop (9, 11, 12, 13, 14).
4. **Beschrijvingen** van 7, 15, 17, 18 en 41 (wonton met varkensvlees, saus van de chef,
   char siu en garnalen) komen van de oude website. Even nalezen of het nog klopt.
5. **Niet overgenomen** omdat het niet in jullie opdracht of de pdf staat: open keuken, hier eten,
   open op feestdagen, wokbakjes die warm houden, aangepaste tijden bij wedstrijden behalve de
   zondag-regel. Klopt iets daarvan en wil je het erop, zeg het dan.
6. **Kleine details:** zit er saus bij de saté en loempia's; welk merk bier; glas of fles wijn.
7. **Foto's.** Er zijn 6 echte gerechtfoto's. Meer eigen foto's maken het nog herkenbaarder.
