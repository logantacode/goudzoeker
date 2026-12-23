# goudzoeker

Gepubliceerde eigen CSS en JavaScript van goudzoeker.be.

- Stylesheet: `css/goudzoeker.css`
- Script: `js/goudzoeker.js` (beweging: elementen verschijnen één keer als ze in beeld komen)
- **Een push naar `main` zet niets live.** Simvoly laadt een vaste versie: beide links onder Aangepaste kopmarkeringen bevatten de code van dezelfde commit.
  `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/logantacode/goudzoeker@<code>/css/goudzoeker.css">`
  `<script defer src="https://cdn.jsdelivr.net/gh/logantacode/goudzoeker@<code>/js/goudzoeker.js"></script>`
- Live zetten of terugdraaien: vervang in beide links de code, na akkoord van Stefaan. Welke code nu live staat en hoe je wisselt, staat in Goudzoeker-website.md, onder Code en controle.
- "Push maar" betekent alleen bewaren op GitHub. "Zet 1.0.59 live" betekent pushen én de links aanpassen. Noem in elke commit het nummer uit `goudzoeker.user.css` (`@version`).
- Bewerk deze bestanden niet rechtstreeks hier. De werkmasters staan in Website v3 › 2.Ontwikkeling › 4.Code en worden eerst in Stylus getest (het script in de ingebouwde browser van Claude, want Stylus laadt geen JavaScript).
- De workflow *jsDelivr-cache legen* leegt na elke push de cache voor links op `@main`. Voor de vaste versie op de site maakt dat niets uit.
