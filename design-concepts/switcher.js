// Floating comparison bar — not part of the design.
// Toggles the dot grid (?dots=still|drift) and the card hover style (?hover=…) on the same page.
(function () {
  const params = new URLSearchParams(location.search);
  const hovers = [['ring', 'Ring'], ['focus', 'Focus'], ['object', 'Object'], ['arrow', 'Arrow'], ['lift', 'Lift']];
  const hover = params.get('hover') || 'ring';
  const dots = params.get('dots') === 'drift' ? 'drift' : 'still';
  document.body.dataset.hover = hover;

  const bar = document.createElement('nav');
  bar.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:999;display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(20,20,20,.92);font:500 12px/1 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);max-width:calc(100vw - 32px);overflow-x:auto';
  const url = (k, v) => { const q = new URLSearchParams(params); q.set(k, v); return '?' + q; };
  const label = t => { const s = document.createElement('span'); s.textContent = t; s.style.cssText = 'color:#777;padding:0 6px 0 10px;white-space:nowrap'; bar.appendChild(s); };
  const link = (href, text, on) => {
    const a = document.createElement('a');
    a.href = href; a.textContent = text;
    a.style.cssText = `padding:8px 12px;border-radius:999px;text-decoration:none;white-space:nowrap;color:${on ? '#111' : '#ccc'};background:${on ? '#fff' : 'transparent'}`;
    bar.appendChild(a);
  };
  label('Hover');
  for (const [k, t] of hovers) link(url('hover', k), t, k === hover);
  label('Dots');
  link(url('dots', 'still'), 'Still', dots === 'still');
  link(url('dots', 'drift'), 'Drift', dots === 'drift');
  document.body.appendChild(bar);
})();
