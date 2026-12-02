/* winter.js — delikatny śnieg w tle (canvas) z przełącznikiem. Wybór zapisuje się w przeglądarce. */
(function () {
  var KEY = 'ar-snow';
  var canvas = document.getElementById('snowCanvas');
  var toggle = document.getElementById('snowToggle');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0, h = 0, flakes = [], raf = 0, last = 0, enabled = true;

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  enabled = saved ? saved === 'on' : !reduced;

  function count() { return Math.round(Math.min(90, Math.max(28, window.innerWidth / 18))); }
  function make(initial) {
    var r = Math.random() * 2.2 + 0.7;
    return {
      x: Math.random() * w, y: initial ? Math.random() * h : -10,
      r: r, vy: 14 + r * 11, drift: Math.random() * 6.28, sway: 8 + Math.random() * 14,
      a: 0.25 + Math.random() * 0.5
    };
  }
  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = count();
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function frame(t) {
    var dt = Math.min((t - last) / 1000 || 0.016, 0.05); last = t;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt; f.drift += dt * 0.9;
      var x = f.x + Math.sin(f.drift) * f.sway;
      if (f.y > h + 10) { flakes[i] = make(false); continue; }
      ctx.beginPath();
      ctx.fillStyle = 'rgba(232,245,255,' + f.a + ')';
      ctx.arc(x, f.y, f.r, 0, 6.2832);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (enabled && !raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function apply() {
    canvas.style.display = enabled ? '' : 'none';
    if (toggle) toggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    if (enabled) start(); else { stop(); ctx.clearRect(0, 0, w, h); }
  }

  if (toggle) toggle.addEventListener('click', function () {
    enabled = !enabled;
    try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) {}
    apply();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  resize(); apply();
})();
