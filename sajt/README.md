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
2. **Dokument för medlemmar** (Att vara medlem, Övriga dokument, Nyhetsbrev): lägg filen i mappen `medlem/`, som måste lösenordsskyddas på servern innan något läggs dit. Lägg dem aldrig i ett öppet repo.
3. Öppna `data/dokument.js` och lägg till en rad:
   `{ titel: "Årsredovisning 2025", grupp: "Årsredovisningar", ar: 2025, fil: "dokument/arsredovisning-2025.pdf" }`
4. `grupp` ska vara exakt en av: `Årsredovisningar`, `Stadgar` (visas på `dokument.html`) eller `Att vara medlem`, `Övriga dokument`, `Nyhetsbrev` (visas på `medlem.html`). `ar` är ett årtal (eller `0`).
Vilka grupper en sida visar styrs av `data-grupper` på `#dok-lista`. Sök och filter byggs automatiskt på `dokument.html`.

## Inställningar (`data/config.js`)
- `aptus`: länken till Aptus. Så länge den är `APTUS_LANK` visas knapparna som "saknas".
- `felanmalan`: tider, telefon, e-post och jour. `visa: false` döljer alla telefonuppgifter.

## Sidor som tillkommit
- `maklare.html` (information för mäklare, nästan helt `[SAKNAS]`), `boende.html` (Att bo här: förråd, grovsoprum, P-plats, trädgårdsgruppen). De ligger i sidfoten och i `om.html`, inte i huvudmenyn.
- `om.html` har orienteringsplanen som originalbild (`img/orienteringsplan.jpg`), med Hemköp-loggan kvar. Det är beställarens beslut, eftersom bilden ser ut så på deras nuvarande sida. Vem som ritat planen är okänt.
- Dokumentgrupper: `Att vara medlem`, `Årsredovisningar`, `Stadgar`, `Övriga dokument`, `Nyhetsbrev`.
- Foton ligger i `img/`. Rätten att publicera dem är inte bekräftad.

## Märkningar i sidorna
- `[SAKNAS: ...]` (gul): text eller fil som inte finns än. Skriv aldrig in en gissning.
- `FRÅGA CARL: ...` (röd): uppgift som måste bekräftas.
- `INTE KOPPLAD ÄN` (blå): funktion som inte finns (utskick, lösenordsskydd).
Alla finns samlade på `saknas.html`. Ta bort den sidan och länken i sidfoten före publicering.

## Före publicering
- **Medlemsdelen är inte låst.** Lösenordsrutan på `medlem.html` kontrollerar ingenting. Låsning måste göras på servern (lösenordsskydd för mappen eller sidan hos webbhotellet) innan riktiga medlemsdokument läggs ut. Lägg dem inte i ett öppet GitHub-repo.
- Ta bort raden `<meta name="robots" content="noindex">` i varje sida när sajten ska synas i sökmotorer.
- `sitemap.xml`: byt `DOMAN.SE` mot föreningens adress.
- Foton: `img/` innehåller tre foton från skissen (hus-gard, balkonger, fasad). Rätten att publicera dem är inte bekräftad, och fasadfotot har ett vattenmärke. Byt ut dem om Carl inte godkänner.
- Sidorna fungerar utan inloggning mot tredje part. Anmälan till utskick (`utskick.html`) har inget system bakom sig.
