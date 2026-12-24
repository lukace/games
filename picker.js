// Pick with a mouse, a finger, the arrow keys or a controller.
const games = [...document.querySelectorAll('main a')];
let at = -1;
const pick = (i) => { at = (i + games.length) % games.length; games.forEach((g, n) => g.classList.toggle('on', n === at)); };
const move = (by) => pick(at < 0 ? (by > 0 ? 0 : games.length - 1) : at + by);
games.forEach((g, i) => { g.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); }); g.addEventListener('focus', () => pick(i)); });
addEventListener('keydown', (e) => {
  const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (by) { e.preventDefault(); move(by); games[at].focus(); }
  else if (e.key === ' ' && at >= 0) { e.preventDefault(); games[at].click(); }
});
// Controllers: stick or d-pad to choose, any of the four main buttons to play. A button still held from the last page doesn't count.
let pushed = true, pressed = true;
(function look() {
  const pads = [...(navigator.getGamepads?.() ?? [])].filter((g) => g?.connected);
  let way = 0, go = false;
  for (const g of pads) {
    const x = g.axes[0] ?? 0, y = g.axes[1] ?? 0, d = g.mapping === 'standard' ? g.buttons.map((b) => b.pressed) : [];
    way ||= x > 0.5 || y > 0.5 || d[15] || d[13] ? 1 : x < -0.5 || y < -0.5 || d[14] || d[12] ? -1 : 0;
    go ||= g.buttons.slice(0, 4).some((b) => b.pressed);
  }
  if (way && !pushed) move(way);
  if (go && !pressed) { if (at < 0) pick(0); else games[at].click(); }
  pushed = !!way; pressed = go;
  requestAnimationFrame(look);
})();
addEventListener('pageshow', () => { pushed = pressed = true; });
