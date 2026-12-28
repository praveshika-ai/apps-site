// The loop on the home page: GIF Maker's words, trim, direction and speed, on the app's own sample clip.
(() => {
  const box = document.querySelector('[data-loop]');
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-${name}]`);
  const canvas = box.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const FRAMES = 48, COLUMNS = 8, TILE = 400, FPS = 15, SHORTEST = 6;
  const start = $('start'), end = $('end'), words = $('words');
  const sheet = new Image();
  let order = [], at = 0, last = 0, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chosen = (name) => box.querySelector(`input[name=${name}]:checked`).value;
  const seconds = (frames) => (frames / FPS).toFixed(1);

  function update() {
    const from = +start.value, to = +end.value, speed = +chosen('speed'), plays = chosen('plays');
    const forward = Array.from({ length: to - from }, (_, i) => from + i);
    const backward = [...forward].reverse();
    order = plays === 'forward' ? forward : plays === 'backward' ? backward : [...forward, ...backward.slice(1, -1)];
    if (at >= order.length) at = 0;
    $('fill').style.left = `${(from / FRAMES) * 100}%`;
    $('fill').style.right = `${100 - (to / FRAMES) * 100}%`;
    $('trim').value = `${seconds(from)} to ${seconds(to)} s`;
    start.setAttribute('aria-valuetext', `${seconds(from)} seconds`);
    end.setAttribute('aria-valuetext', `${seconds(to)} seconds`);
    const kept = seconds(to) - seconds(from);
    $('length').textContent = `${((plays === 'boomerang' ? 2 * kept : kept) / speed).toFixed(1)} s`;
    const how = { forward: 'Plays forward', backward: 'Plays backward', boomerang: 'Plays there and back' }[plays];
    $('summary').textContent = `${how}${speed === 1 ? '' : ` at ${speed}× speed`}, then starts again.`;
    draw();
  }

  function draw() {
    if (!sheet.complete || !sheet.naturalWidth) return;
    const frame = order[Math.floor(at)] ?? order[0], size = canvas.width;
    ctx.drawImage(sheet, (frame % COLUMNS) * TILE, Math.floor(frame / COLUMNS) * TILE, TILE, TILE, 0, 0, size, size);
    const text = words.value.trim();
    if (!text) return;
    const font = (px) => `700 ${px}px Inter, Arial, sans-serif`;
    ctx.font = font(100);
    const px = Math.min(92, (100 * size * 0.86) / ctx.measureText(text).width);
    ctx.font = font(px);
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = px * 0.2;
    ctx.strokeStyle = '#141414';
    ctx.fillStyle = '#fff';
    ctx.strokeText(text, size / 2, size * 0.92);
    ctx.fillText(text, size / 2, size * 0.92);
  }

  function tick(now) {
    if (!playing) return;
    at = (at + (Math.min(now - last, 200) / 1000) * FPS * +chosen('speed')) % order.length;
    last = now;
    draw();
    requestAnimationFrame(tick);
  }

  function play(on) {
    playing = on;
    $('toggle').setAttribute('aria-label', on ? 'Pause the loop' : 'Play the loop');
    box.querySelector('[data-icon]').setAttribute('d', on ? 'M8 5v14M16 5v14' : 'M8 5l11 7-11 7z');
    if (on) { last = performance.now(); requestAnimationFrame(tick); }
  }

  start.addEventListener('input', () => { start.value = Math.min(+start.value, +end.value - SHORTEST); update(); });
  end.addEventListener('input', () => { end.value = Math.max(+end.value, +start.value + SHORTEST); update(); });
  words.addEventListener('input', draw);
  box.querySelectorAll('input[type=radio]').forEach((radio) => radio.addEventListener('change', update));
  $('toggle').addEventListener('click', () => play(!playing));
  sheet.onload = () => { update(); play(playing); };
  sheet.src = '/demo/loop.webp';
  update();
  if (document.fonts) document.fonts.load('700 40px Inter').then(draw);
})();
