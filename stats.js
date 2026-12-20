// Besucherstatistik mit GoatCounter (ohne Cookies, ohne Speicherung auf dem Gerät).
// Zählt nur auf lauramatthes.de, nicht auf Vorschauseiten oder lokal, und nicht bei „Do Not Track“.
// Eigene Besuche ausschließen: einmal lauramatthes.de/#toggle-goatcounter aufrufen.
(() => {
  const CODE = 'lauramatthes';
  if (!/(^|\.)lauramatthes\.de$/.test(location.hostname)) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
})();
