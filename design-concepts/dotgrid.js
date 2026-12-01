// Port of src/components/BackgroundCanvas.astro (same spacing, noise and blue-violet hue range),
// drawn at devicePixelRatio so dots are crisp on retina.
// Default is STILL: one frame, colors frozen. Add ?dots=drift to the URL for the slow hue drift
// the live site has. Reduced-motion users always get still.
(function () {
  const SPACING = 40, RADIUS = 1.2, ALPHA = 0.28;
  const BASE_HUE = 225, HUE_RANGE = 100, SAT = 58, LIGHT = 72;
  const NOISE_SCALE = 0.0035, TIME_SCALE = 0.00012;
  const drift = new URLSearchParams(location.search).get('dots') === 'drift'
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  function noise(x, y, t) {
    return (
      Math.sin(x + t) * Math.cos(y * 0.8 + t * 0.7) +
      Math.sin(x * 1.7 + t * 1.4) * Math.cos(y * 1.5 + t * 0.9) * 0.5 +
      Math.sin(x * 2.8 + t * 0.7) * Math.cos(y * 2.3 + t * 1.2) * 0.25
    ) / 1.75;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, w, h);
    const t = time * TIME_SCALE;
    const cols = Math.ceil(w / SPACING) + 1, rows = Math.ceil(h / SPACING) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * SPACING, y = r * SPACING;
        const hue = BASE_HUE + noise(x * NOISE_SCALE, y * NOISE_SCALE, t) * HUE_RANGE;
        ctx.fillStyle = `hsla(${hue.toFixed(1)},${SAT}%,${LIGHT}%,${ALPHA})`;
        ctx.beginPath(); ctx.arc(x, y, RADIUS, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (drift) requestAnimationFrame(draw);
  }

  addEventListener('resize', () => { resize(); if (!drift) draw(0); });
  resize();
  draw(0);
})();
