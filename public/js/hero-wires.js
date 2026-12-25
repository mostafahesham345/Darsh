/* Homepage hero background: loose wires plugged into the big D, over a field of dots.
   A signal runs in along a left wire, sends a ripple through the dots, and leaves on the right.
   Still picture with reduced motion; stops while it is off screen. */
(() => {
  const canvas = document.getElementById('heroWires');
  const logo = document.getElementById('heroLogo');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx || !logo) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Where each wire plugs in, on the logo's own grid (viewBox 50 80 392 336), and the way it leaves.
     from: the height on the screen edge where it starts, 0 = top of the D, 1 = bottom. */
  const curve = (deg, from) => {
    const a = deg * Math.PI / 180;
    return { x: 293 + Math.cos(a) * 112, y: 264 + Math.sin(a) * 112, nx: Math.cos(a), ny: Math.sin(a), side: 1, from };
  };
  const stem = (y, from) => ({ x: 150, y, nx: -1, ny: 0, side: -1, from });
  const PLUGS = [
    { x: 85, y: 150, nx: -1, ny: 0, side: -1, from: -0.02 },
    stem(236, 0.62), stem(272, 0.26), stem(308, 0.8), stem(344, 1.12), stem(378, 0.96),
    curve(-58, 0.3), curve(-34, -0.06), curve(-10, 0.56), curve(12, 0.14), curve(36, 1.1), curve(60, 0.82),
  ];
  const LEFT = PLUGS.map((p, i) => i).filter((i) => PLUGS[i].side < 0);
  const RIGHT = PLUGS.map((p, i) => i).filter((i) => PLUGS[i].side > 0);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  let W = 0, H = 0, box = null, dots = [], signals = [], ripples = [];
  let clock = 0, last = 0, next = 1.6, frame = 0, visible = true;

  function measure() {
    const r = canvas.getBoundingClientRect(), l = logo.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    box = { x: l.left - r.left, y: l.top - r.top, h: l.height, s: l.width / 392 };
    box.cx = box.x + l.width / 2; box.cy = box.y + l.height / 2;
    const gap = W < 700 ? 26 : 34;
    dots = [];
    for (let y = gap / 2; y < H; y += gap) {
      for (let x = (W % gap) / 2; x < W; x += gap) dots.push([x, y, Math.hypot(x - box.cx, y - box.cy)]);
    }
  }

  /* The four points of a wire's curve, from the screen edge to the D. The middle two sway. */
  function wire(i) {
    const p = PLUGS[i];
    const ax = box.x + (p.x - 50) * box.s, ay = box.y + (p.y - 80) * box.s;
    const ex = p.side < 0 ? -12 : W + 12, ey = box.y + p.from * box.h;
    const room = Math.abs(ax - ex), sway = still ? 0 : Math.min(30, 12 + room * 0.05);
    const reach = Math.max(room * 0.5, 34);
    return [
      ex, ey,
      ex - p.side * room * 0.45, ey + Math.sin(clock * 0.55 + i * 1.7) * sway,
      ax + p.nx * reach + Math.sin(clock * 0.4 + i) * sway * 0.4, ay + p.ny * reach + Math.cos(clock * 0.7 + i * 2.3) * sway,
      ax, ay,
    ];
  }
  function at(w, t) {
    const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * w[0] + b * w[2] + c * w[4] + d * w[6], a * w[1] + b * w[3] + c * w[5] + d * w[7]];
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = '#b9cdf5';
    for (const [x, y, d] of dots) {
      let a = 0.24 + (still ? 0 : 0.12 * Math.sin(d * 0.018 - clock * 0.9));
      for (const r of ripples) {
        const off = Math.abs(d - r.age * 330);
        if (off < 70) a += (1 - off / 70) * 0.5 * Math.max(0, 1 - r.age / 2.4);
      }
      ctx.globalAlpha = a;
      const size = 1.6 + a * 1.6;
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }

    ctx.lineCap = 'round';
    const wires = PLUGS.map((p, i) => wire(i));
    const grown = still ? 1 : Math.min(1, clock / 1.3);
    wires.forEach((w, i) => {
      const gold = i % 3 === 0;
      ctx.globalAlpha = gold ? 0.5 : 0.42;
      ctx.strokeStyle = gold ? '#f7e27e' : '#7f9fe0';
      ctx.lineWidth = gold ? 1.6 : 2.2;
      ctx.beginPath(); ctx.moveTo(w[0], w[1]);
      if (grown === 1) ctx.bezierCurveTo(w[2], w[3], w[4], w[5], w[6], w[7]);
      else for (let k = 1; k <= 24; k++) ctx.lineTo(...at(w, (k / 24) * (1 - (1 - grown) ** 3)));
      ctx.stroke();
    });

    for (const s of signals) {
      const w = wires[s.wire];
      const pos = (t) => at(w, Math.max(0, Math.min(1, s.out ? 1 - t : t)));
      ctx.strokeStyle = '#fdf3bb'; ctx.lineWidth = 3;
      for (let k = 0; k < 12; k++) {
        ctx.globalAlpha = (1 - k / 12) ** 1.6;
        ctx.beginPath(); ctx.moveTo(...pos(s.t - k * 0.022)); ctx.lineTo(...pos(s.t - (k + 1) * 0.022)); ctx.stroke();
      }
      const [x, y] = pos(s.t);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 18);
      glow.addColorStop(0, 'rgba(247, 226, 126, .55)'); glow.addColorStop(1, 'rgba(247, 226, 126, 0)');
      ctx.fillStyle = glow; ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now; clock += dt; next -= dt;
    if (next <= 0) { signals.push({ wire: pick(LEFT), t: 0 }); next = 1.1 + Math.random() * 0.9; }
    for (const s of [...signals]) {
      s.t += dt * 0.62;
      if (s.t >= 1 && !s.out && !s.landed) {
        s.landed = true;
        ripples.push({ age: 0 });
        signals.push({ wire: pick(RIGHT), t: 0, out: true });
      }
    }
    signals = signals.filter((s) => s.t < 1.27); // long enough for the tail to go in
    for (const r of ripples) r.age += dt;
    ripples = ripples.filter((r) => r.age < 2.4);
    draw();
    frame = requestAnimationFrame(tick);
  }
  function run() {
    cancelAnimationFrame(frame);
    if (still) draw();
    else if (visible) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }

  const resize = () => { measure(); draw(); };
  measure(); run();
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(resize); ro.observe(canvas); ro.observe(logo); }
  else addEventListener('resize', resize);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
})();
