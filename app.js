// Waves behind the page and in the cover; tabs; Discord name copy.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const colors = [css('--accent'), css('--accent2')];
const layers = ['fx', 'art'].map(id => ({ c: document.getElementById(id) }));
let pointer = { x: -999, y: -999 };
function size(l) {
  const r = l.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  l.w = r.width; l.h = r.height; l.c.width = r.width * d; l.c.height = r.height * d;
  l.g = l.c.getContext('2d'); l.g.setTransform(d, 0, 0, d, 0, 0);
}
function draw(l, t) {
  const g = l.g, box = l.c.getBoundingClientRect();
  g.clearRect(0, 0, l.w, l.h);
  for (let i = 0; i < 14; i++) {
    const base = l.h * (i + .5) / 14;
    g.beginPath(); g.strokeStyle = colors[i % 2]; g.globalAlpha = .12 + (i % 4) * .08; g.lineWidth = 1.2;
    for (let x = 0; x <= l.w + 12; x += 12) {
      const near = Math.max(0, 1 - Math.hypot(x + box.left - pointer.x, base + box.top - pointer.y) / 180);
      const y = base + Math.sin(x / 90 + t * .9 + i * .55) * 16 + Math.sin(x / 37 - t * .6 + i) * 5 - near * 34;
      x ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  }
  g.globalAlpha = 1;
}
const resize = () => layers.forEach(l => { size(l); draw(l, 1); });
resize();
addEventListener('resize', resize);
addEventListener('pointermove', e => pointer = { x: e.clientX, y: e.clientY });
if (!still) requestAnimationFrame(function tick(now) {
  layers.forEach(l => draw(l, now / 1000));
  requestAnimationFrame(tick);
});
const tabs = [...document.querySelectorAll('[role=tab]')];
tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(b => {
  b.setAttribute('aria-selected', b === tab);
  document.getElementById(b.getAttribute('aria-controls')).hidden = b !== tab;
})));
const discord = document.getElementById('discord'), toast = document.getElementById('toast');
let hide;
discord.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(discord.dataset.name); toast.textContent = 'Discord name copied: ' + discord.dataset.name; }
  catch { toast.textContent = 'Discord: ' + discord.dataset.name; }
  clearTimeout(hide); hide = setTimeout(() => toast.textContent = '', 4000);
});
