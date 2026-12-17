/* Inställningar som kan behöva ändras. Byt ut värdena när uppgifterna är bekräftade. */
window.SITE = {
  // Länk till Aptus (tvättstuga & bastu). Så länge värdet är APTUS_LANK visas knapparna som "saknas".
  aptus: "APTUS_LANK",
  // Felanmälan. Sätt visa:false för att dölja ALLA telefonuppgifter och e-post tills Carl har sagt ja.
  // Uppgifterna är hämtade från dagens sida (Egrannar). Allen har beslutat att de publiceras. Carls skriftliga bekräftelse återstår (FRÅGA CARL i saknas.html) och måste finnas före lansering.
  felanmalan: {
    visa: true,
    tider: "vardagar kl. 08:00–16:00",
    telefon: "076-94 18 727",
    epost: "kontakt@sagenvagen.se",
    jour: "076-94 18 727"
  }
};
