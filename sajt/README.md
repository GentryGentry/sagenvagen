# Brf Sågenvägen – hemsida

Statisk webbplats: ren HTML, CSS och JavaScript. Inga ramverk, inga externa anrop, inga spårare. Typsnitten ligger i mappen `fonts` (SIL Open Font License).
Öppna `index.html` i en webbläsare för att se sidan, eller lägg hela mappen på en webbserver. E-post och DNS påverkas inte.

## Lägga till en nyhet
1. Öppna `data/nyheter.js`.
2. Kopiera en rad i listan och lägg den **överst**. Fyll i:
   - `id`: kort namn utan mellanslag eller å/ä/ö, t.ex. `stamspolning-2026-11`
   - `datum`: `ÅÅÅÅ-MM-DD`
   - `rubrik` och `ingress`: korta texter
   - `text`: lista med stycken, t.ex. `["Första stycket.", "Andra stycket."]`
   - `bilaga` (valfri): `{ namn: "Läs mer (PDF)", fil: "dokument/filnamn.pdf" }`, annars `null`
3. Ta bort raderna som börjar med `[SAKNAS ...]` när riktiga nyheter finns.
Startsidan visar de tre översta. Sidan Aktuellt visar alla.

## Lägga till ett dokument
1. **Öppna dokument** (stadgar, årsredovisningar): lägg filen i mappen `dokument/` med ett enkelt filnamn utan mellanslag, t.ex. `arsredovisning-2025.pdf`.
2. **Dokument för medlemmar** (Övriga dokument): lägg filen i `medlem/filer/` direkt på servern (hPanel eller SFTP), aldrig via git. Lista den i `medlem/dokument.js` (kopiera `medlem/dokument.example.js` första gången). Båda är ignorerade av git. Mappen `medlem/` måste vara lösenordsskyddad innan något läggs dit, se "Lösenordsskydd".
3. Öppna `data/dokument.js` (öppna dokument) eller `medlem/dokument.js` (medlemsdokument, filsökväg relativt `medlem/`) och lägg till en rad:
   `{ titel: "Årsredovisning 2025", grupp: "Årsredovisningar", ar: 2025, fil: "dokument/arsredovisning-2025.pdf" }`
4. `grupp` ska vara exakt en av: `Att vara medlem`, `Årsredovisningar`, `Stadgar` (öppna, visas på `dokument.html`) eller `Nyhetsbrev` och `Övriga dokument` (låsta, visas på `medlem.html`). `ar` är ett årtal (eller `0`).
Vilka grupper en sida visar styrs av `data-grupper` på `#dok-lista`. Sök och filter byggs automatiskt på `dokument.html`.

## Inställningar (`data/config.js`)
- `aptus`: länken till Aptus. Så länge den är `APTUS_LANK` visas knapparna som "saknas".
- `felanmalan`: tider, telefon, e-post och jour. `visa: false` döljer alla telefonuppgifter.

## Sidor som tillkommit
- `maklare.html` (information för mäklare, nästan helt `[SAKNAS]`) . De ligger i sidfoten och i `om.html`, inte i huvudmenyn.
- `om.html` visar orienteringsplanen: originalbilden `img/orienteringsplan.jpg` med SVG-markeringar ovanpå (se "Ändra kartan").
- Dokumentgrupper: öppna `Att vara medlem`, `Årsredovisningar`, `Stadgar`; låsta `Nyhetsbrev`, `Övriga dokument`.
- Foton ligger i `img/`. Rätten att publicera dem är inte bekräftad.

## Märkningar i sidorna
- `[SAKNAS: ...]` (gul): text eller fil som inte finns än. Skriv aldrig in en gissning.
- `FRÅGA CARL: ...` (röd): uppgift som måste bekräftas.
- `INTE KOPPLAD ÄN` (blå): funktion som inte finns (utskick, lösenordsskydd).
Alla finns samlade på `saknas.html`. Ta bort den sidan och länken i sidfoten före publicering.

## Före publicering
- **Medlemsdelen är låst först när mappen `medlem/` är skyddad på servern.** Se "Lösenordsskydd" nedan. Utan det är sidan och alla filer öppna för alla med länken.
- Ta bort raden `<meta name="robots" content="noindex">` i varje sida när sajten ska synas i sökmotorer.
- `sitemap.xml`: byt `DOMAN.SE` mot föreningens adress.
- Foton: `img/` innehåller tre foton från skissen (hus-gard, balkonger, fasad). Rätten att publicera dem är inte bekräftad, och fasadfotot har ett vattenmärke. Byt ut dem om Carl inte godkänner.
- Sidorna fungerar utan inloggning mot tredje part. Anmälan till utskick (`utskick.html`) har inget system bakom sig.

## Lösenordsskydd (beslutat 14 dec: gemensamt lösenord, skydd på servern)
Allt som är låst ligger i `medlem/`. `medlem.html` är en öppen sida med en knapp dit. Webbläsaren frågar efter användarnamn (`medlem`) och lösenord.
1. hPanel > Filer > Lösenordsskyddade kataloger > välj `medlem/` > användare `medlem` + lösenord. Alternativt kopiera `medlem/htaccess.example` till `medlem/.htaccess` och skapa `.htpasswd` utanför `public_html`.
2. Kontrollera i ett privat fönster att `medlem/`, `medlem/index.html` och `medlem/filer/test.pdf` ger lösenordsfråga. Kontrollera att HTTPS är på.
3. Lägg inga riktiga filer förrän steg 2 är godkänt. Spara original utanför repot (backup hos D&G), eftersom filerna annars bara finns på servern.
4. Byt lösenord vid årsstämman och när styrelsen byts. Gör det i hPanel. Skicka det nya lösenordet till medlemmarna (t.ex. via Utskick).
5. Gör inga deployer som skriver över `medlem/` eller `.htaccess`.
Gränser: ett delat lösenord stoppar utomstående och hyresgäster, inte en medlem som delar vidare. Ingen utloggning. Behövs det, byt till inloggningssida (PHP) senare. Allt ligger redan i `medlem/`, så bytet rör inga andra sidor.

## Ändra kartan
Kartan är originalbilden `img/orienteringsplan.jpg` (bearbetad: utan teckenförklaring, utan lekplatsen ovanför hus 32, KG i stället för FL) med SVG ovanpå i `om.html`, mellan `<svg id="plan"` och `</svg>`. Koordinater: 0,0 uppe till vänster, bredd 616, höjd 810.
- Ändra själva kartan (hus, vägar, symboler): redigera bilden i ett ritprogram och byt filen. Behåll måtten 616 x 810, annars hamnar markeringarna fel.
- `KG`-texten (`#kg-text`) och markeringsringarna (`.mk`, i `#markeringar`) är SVG. Ringarna visas när man trycker på en rad i teckenförklaringen. `data-k` kopplar ringen till raden (G, P, K, TS, KG, GS, LEK). Flytta en ring genom att ändra `cx`/`cy` eller `x`/`y`.
- Ny teckenförklaringsrad: lägg till en `<li data-k="NY">` i `#planlegend` och en ring med `data-k="NY"`.
- Teckenförklaringen finns bara som lista bredvid kartan, inte i bilden.
