(function () {
  'use strict';
  const { melding, vanaf, tm, dicht } = document.currentScript.dataset;
  const datum = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' });
  const vandaag = () => datum.format(new Date()); // jjjj-mm-dd
  const dag = vandaag();
  if (dag < melding || dag > tm) return;

  const gesloten = dag >= vanaf;
  document.querySelectorAll('.sluiting').forEach(el => { el.hidden = false; });
  if (gesloten) document.querySelector('[data-rooster]').hidden = true;

  // Ververs een open tab alleen bij het begin of einde van de sluiting.
  function controleerDatum() {
    if (document.hidden) return;
    const nu = vandaag();
    if (nu > tm || (!gesloten && nu >= vanaf)) location.reload();
  }
  document.addEventListener('visibilitychange', controleerDatum);
  window.addEventListener('pageshow', controleerDatum);
  window.setInterval(controleerDatum, 60000);

  const dialoog = document.getElementById('arena-sluiting');
  if (!dialoog) return; // vestigingskeuze
  const kop = document.querySelector('[data-regulier]');
  kop.textContent = kop.dataset.regulier;

  // Pas de gewone dagweergave pas aan nadat app.js het weekrooster heeft ingevuld.
  if (gesloten) document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('[data-vandaag]').textContent = dicht;
    document.querySelectorAll('.hero__keuken, .hero__breuk, [data-uitzondering]').forEach(el => { el.hidden = true; });
    document.querySelector('.tijden__tabel .is-vandaag')?.classList.remove('is-vandaag');
  });

  if (!dialoog.showModal) return;
  const sleutel = 'arena-sluiting-' + vanaf;
  try {
    if (sessionStorage.getItem(sleutel)) return;
  } catch { /* Opslag kan geblokkeerd zijn. */ }
  dialoog.querySelectorAll('button').forEach(knop => knop.addEventListener('click', () => dialoog.close()));
  dialoog.showModal();
  try {
    sessionStorage.setItem(sleutel, '1');
  } catch { /* De melding werkt ook zonder opslag. */ }
})();
