# Website Asian Kitchen Arena

Informatiewebsite voor Asian Kitchen Arena (Johan Cruijff Boulevard 81, Amsterdam): menu,
afhalen, openingstijden, adres en "goed om te weten". In het Nederlands en Engels.
Eerst ontworpen voor de telefoon, daarna voor tablet en computer.

Daarnaast staat hier ook de **hoofdpagina van asiankitchen.nl**: een korte pagina in dezelfde
stijl waar je kiest tussen Arena (naar deze site) en Vijzel (naar de bestaande Vijzel-pagina,
map `Munt` op de hosting, die zelf niet verandert).

- **Preview Arena:** https://gwnquintenman.github.io/asian-kitchen-arena-website/
- **Preview hoofdpagina:** https://gwnquintenman.github.io/asian-kitchen-arena-website/hoofdpagina/
  (allebei alleen om te bekijken; komen niet in Google)
- **Kant-en-klare website:** de map `site/` (= map `Arena` op de hosting) en de map
  `site-hoofdpagina/` (= de hoofdmap van asiankitchen.nl).
- **Downloadpakketten** (map `pakket/`): `upload-naar-hosting-Arena.zip`,
  `upload-naar-hosting-hoofdpagina.zip` en `asian-kitchen-arena-website-bronbestanden.zip`
  (alles, ook de bronbestanden).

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
| Tijdelijke sluiting van Arena (of `null` om uit te schakelen) | `content/gegevens.mjs`, onder `sluiting` |
| Hoofdpagina: adres van Vijzel en de link naar de Vijzel-pagina (`vijzel`) | `content/gegevens.mjs` |
| Hoofdpagina: teksten (NL en EN) | `content/teksten.mjs`, onder `hoofd` |
| Alle andere teksten (NL en EN naast elkaar), ook de vragen bij "Goed om te weten" | `content/teksten.mjs` |
| Allergenen per gerecht (zodra de keuken ze heeft gecontroleerd) | `content/menu.mjs`, veld `allergenen` |
| Foto's | `src/images/` (originelen in `bron/foto-origineel/`) |
| Basisopmaak | `src/styles.css` |
| Zes losse ontwerpkeuzes | `content/ontwerp.mjs` en de bijbehorende bestanden in `src/ontwerp/` |

Voorbeelden (let op: een punt, geen komma):
- Prijs van nr. 15 naar € 20,00: zoek `gerecht('15', 19.5,` en maak er `gerecht('15', 20.0,` van.
- Wokgerecht nr. 19 naar € 14,00: zoek `gerecht('19', 13.5,` en maak er `gerecht('19', 14.0,` van.
  (Elk gerecht heeft zijn eigen prijs; verandert een hele groep, pas dan elke regel van die groep aan.)

**Na elke aanpassing:** dubbelklik `bouw.cmd`. Dat maakt de map `site/` opnieuw en controleert
het menu tegen de pdf. Staat er "Alles klopt.", dan is het goed. Als de menukaart zelf verandert
(nieuwe prijzen), pas dan ook de controlelijst bovenaan `tools/controleer-menu.mjs` aan.
Je kunt dit ook aan Claude vragen.

Nodig: Node.js (staat al op deze computer). Er hoeft verder niets geïnstalleerd te worden.

## Tijdelijke sluiting van Arena

De melding verschijnt vanaf 17 december 2026 op de Arena-pagina en bij Arena op de
vestigingskeuze. Alleen de Arena-pagina opent een pop-up, één keer per tabblad als
sessieopslag beschikbaar is. Van 20 december 2026 t/m 5 januari 2027 toont de pagina
‘Vandaag gesloten’. Op 6 januari verdwijnt de melding automatisch. De Amsterdamse
datum telt, ook als de bezoeker in het buitenland is.

De datums in `content/gegevens.mjs` bepalen ook de tekst in beide talen. De bouw
neemt `src/sluiting.css` en `src/sluiting.js` op in de vier HTML-bestanden. Bij een
wijziging van alleen de melding volstaat het om die vier bestanden te vervangen.

## Eén ontwerpwijziging terugdraaien

Open [content/ontwerp.mjs](content/ontwerp.mjs). Zet alleen de gewenste keuze van `true` op
`false`. Sla op en dubbelklik `bouw.cmd`. Met `true` zet je de wijziging weer aan.

| Keuze | Wat verandert |
|---|---|
| 01-mobiel | Compactere bovenkant van Arena op de telefoon |
| 02-legenda | Uitlijning van de labels en de uitleg erboven in het menu |
| 03-tabbladen | Menubalk met pijlen die op kleine schermen onder de kopbalk blijft staan |
| 04-gerechten | Tussenruimte en uitlijning van gerechten, prijzen en labels |
| 05-vestigingen | Verdeling van de ruimte tussen Arena en Vijzel op de hoofdpagina |
| 06-fotos | Positie en grootte van de drie gerechten en de rode nummers bovenaan |

Met alle zes op `false` krijg je de vormgeving van [993180c](https://github.com/gwnquintenman/asian-kitchen-arena-website/commit/993180c877be7da90220760ea613133feee8f343) terug.
Het menu, de talen en de zondagmelding blijven bij iedere combinatie hetzelfde.
De bouw voegt alleen de gekozen stijlen toe aan `site/assets/styles.css`. De pijlen worden
alleen actief als de stijl voor tabbladen aanstaat. De hoofdpagina gebruikt dezelfde stylesheet.
Na een nieuwe bouw bevatten de HTML-bestanden een nieuwe versie van de verwijzing naar de
stylesheet. Neem bij het uploaden ook de nieuwe HTML van beide talen en beide pagina's mee.
De bouw verandert de website op one.com niet.

## Op de bestaande hosting zetten

Doe dit pas als de preview is goedgekeurd.

asiankitchen.nl staat bij **one.com**. In de hoofdmap van de hosting staan naast elkaar:
- de map `Arena`: wordt vervangen door de nieuwe Arena-site (deel A);
- de hoofdpagina, nu het bestand `index.php`: wordt vervangen door de nieuwe hoofdpagina (deel B);
- de map `Munt`: de vestiging Vijzel (Vijzelstraat 5a): **niet aanraken**;
- de mappen `css`, `js`, `images` en andere losse bestanden in de hoofdmap: **niet aanraken**.

Vijzel blijft dus precies hetzelfde. Doe eerst deel A en daarna deel B: de nieuwe hoofdpagina
gebruikt de letters, kleuren en foto's uit de nieuwe map `Arena`.

### Deel A: de Arena-site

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

### Deel B: de hoofdpagina asiankitchen.nl

1. Doe eerst deel A.
2. **Back-up:** download het bestand `index.php` uit de hoofdmap (waar `Arena` en `Munt` staan).
3. Upload in de hoofdmap `pakket/upload-naar-hosting-hoofdpagina.zip` en pak het daar uit. Er
   komen vier nieuwe dingen bij: `index.html`, de map `en`, `robots.txt` en `sitemap.xml`.
   Er wordt niets overschreven. Daarna kan het zip-bestand op de server weg. (Staan ze in een
   extra map, verplaats ze dan een niveau omhoog.)
4. **Test** https://www.asiankitchen.nl/index.html: de knop bij Arena moet de nieuwe Arena-site
   openen en "Naar Vijzel" de Vijzel-pagina.
5. **Wissel:** hernoem `index.php` naar `index-oud.php`. Nu toont https://www.asiankitchen.nl/
   de nieuwe hoofdpagina. (Zag je hem al na stap 3? Hernoem toch, dan is het zeker.)
6. Controleer https://www.asiankitchen.nl/ en https://www.asiankitchen.nl/en/, en klik door
   naar Arena en Vijzel. Ververs met Ctrl+F5 of open een nieuw tabblad.
7. Iets mis? Hernoem `index-oud.php` terug naar `index.php` en verwijder `index.html`. Dan staat
   de oude hoofdpagina er weer.
8. De mappen `css`, `js` en `images` in de hoofdmap laat je staan.

Geen Bestandsbeheer of lukt uitpakken niet? Pak het zip-bestand dan op je computer uit en zet
de bestanden met FileZilla (SFTP, inloggegevens staan in het one.com-beheer) op de juiste plek.
Of vraag de webbouwer/one.com om deze stappen te doen met de twee zip-bestanden.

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
