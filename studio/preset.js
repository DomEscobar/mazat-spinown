// Von Spinown ergänzt: setzt beim Öffnen einen Startzustand, den Mazat selbst anbietet.
// Es wird nichts am Editor verändert – nur ein Knopf gedrückt, den auch ein Mensch drückt.
(() => {
  const preset = new URLSearchParams(location.search).get('preset');
  if (!preset) return;
  const ZIEL = { chibi: 'Chibi', ps2: 'PS2', motion: 'Motion' };
  const wort = ZIEL[preset];
  if (!wort) return;
  const warten = (fn, ms) => new Promise((fertig) => {
    const ende = Date.now() + ms;
    const tick = () => (fn() ? fertig(true) : Date.now() > ende ? fertig(false) : setTimeout(tick, 250));
    tick();
  });
  const knopf = () => [...document.querySelectorAll('button, [role="tab"], .tab, li')]
    .find((e) => e.textContent.trim() === wort && e.offsetParent !== null);
  warten(() => knopf() && document.body.innerText.includes('Export VRM'), 90000).then((da) => {
    const e = da && knopf();
    if (!e) return;
    e.click();
    document.documentElement.dataset.preset = preset;
    window.__mazatPreset = preset;
  });
})();
