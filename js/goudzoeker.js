/* Eigen JavaScript voor goudzoeker.be. Master staat naast goudzoeker.css in de Drive-map 5.Code van Website v3.
   Bedoeld voor publicatie via GitHub (logantacode/goudzoeker, js/goudzoeker.js) en jsDelivr, geladen met defer in Aangepaste kopmarkeringen van Simvoly.

   BEWEGING
   Eén bewegingstaal voor de hele site: elementen verschijnen één keer, als ze in beeld komen, met een korte fade en een kleine verschuiving.
   Duur, versnelling en afstand staan als variabelen in goudzoeker.css (--mv-...). Het script zet alleen klassen en volgorde; de CSS bepaalt hoe het eruitziet.
   Veiligheid: zonder dit script, zonder IntersectionObserver of met "minder beweging" in het systeem staat alles er gewoon. Het script verbergt niets zelf:
   pas als het de klasse gz-beweging op <html> zet, zet de CSS de elementen klaar om te verschijnen. Gemaakt 8 december 2026, Claude, project Goudzoeker. */

(function () {
  'use strict';

  // Niet in de builder van Simvoly
  if (/^\/me(\/|$)/.test(location.pathname)) return;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function start() {
    var blokken = [];

    // Tegenstelling (.gz-tegenstelling): rij per rij, eerst de vraag, dan het antwoord.
    // Simvoly zet de tekst rechtstreeks in de alinea's, en de lijnen zijn randen van die alinea's.
    // Daarom komt de tekst in een eigen span: zo beweegt de tekst en blijven de lijnen staan.
    document.querySelectorAll('.gz-tegenstelling').forEach(function (blok) {
      var alineas = Array.prototype.filter.call(
        blok.querySelectorAll('.text-widget-content p'),
        function (p) { return p.textContent.trim() !== ''; }
      );
      alineas.forEach(function (p, k) {
        if (p.querySelector(':scope > .gz-verschijn')) return;
        var span = document.createElement('span');
        span.className = 'gz-verschijn';
        while (p.firstChild) span.appendChild(p.firstChild);
        p.appendChild(span);
        span.style.setProperty('--rij', Math.floor(k / 2));
        span.style.setProperty('--clou', k % 2);
      });
      if (alineas.length) blokken.push(blok);
    });

    if (!blokken.length) return;
    document.documentElement.classList.add('gz-beweging');

    var kijker = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (!item.isIntersecting) return;
        item.target.classList.add('is-zichtbaar');
        kijker.unobserve(item.target);
      });
    }, { rootMargin: '0px 0px -15% 0px' });

    blokken.forEach(function (blok) { kijker.observe(blok); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
