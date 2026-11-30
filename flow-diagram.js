(() => {
  "use strict";

  const diagrams = new WeakMap();
  const width = 640;
  const height = 310;
  const inlet = [32, 155];
  const outlet = [608, 155];
  const mix = (a, b, t) => a + (b - a) * t;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  function channel(points, radius = 8) {
    const samples = [points[0]];
    for (let i = 1; i < points.length - 1; i++) {
      const a = points[i - 1], b = points[i], c = points[i + 1];
      const ab = dist(a, b), bc = dist(b, c);
      if (!ab || !bc) continue;
      const r = Math.min(radius, ab / 2, bc / 2);
      const start = [mix(b[0], a[0], r / ab), mix(b[1], a[1], r / ab)];
      const end = [mix(b[0], c[0], r / bc), mix(b[1], c[1], r / bc)];
      samples.push(start);
      for (let step = 1; step <= 6; step++) {
        const t = step / 6, u = 1 - t;
        samples.push([
          u * u * start[0] + 2 * u * t * b[0] + t * t * end[0],
          u * u * start[1] + 2 * u * t * b[1] + t * t * end[1]
        ]);
      }
    }
    samples.push(points[points.length - 1]);
    const ends = [0];
    const trace = new Path2D();
    trace.moveTo(...samples[0]);
    for (let i = 1; i < samples.length; i++) {
      trace.lineTo(...samples[i]);
      ends.push(ends[i - 1] + dist(samples[i], samples[i - 1]));
    }
    return { samples, ends, trace, length: ends.at(-1) };
  }

  function buildChannels(mode) {
    if (mode === "serpentine") {
      const path = [inlet, [100, 155], [100, 72]];
      const rows = [72, 100, 128, 156, 184, 212, 240];
      rows.forEach((y, i) => {
        const x = i % 2 ? 151 : 489;
        path.push([x, y]);
        if (i < rows.length - 1) path.push([x, rows[i + 1]]);
      });
      path.push([540, 240], [540, 155], outlet);
      const routes = [channel(path, 14)];
      return { strokes: routes, routes, markers: 8 };
    }
    if (mode === "branching") {
      const routes = Array.from({ length: 8 }, (_, i) => {
        const fork = i < 4 ? -1 : 1;
        const middle = (Math.floor(i / 2) - 1.5) * 43;
        const leaf = (i - 3.5) * 22;
        const left = [[112, 155], [143, 155], [198, 155 + fork * 45],
          [219, 155 + fork * 45], [253, 155 + middle],
          [267, 155 + middle], [288, 155 + leaf]];
        const right = left.map(([x, y]) => [width - x, y]).reverse();
        return channel([inlet, ...left, ...right, outlet], 6);
      });
      return { strokes: routes, routes, markers: 1 };
    }

    const rows = [77, 103, 129, 155, 181, 207, 233];
    const routes = rows.map(y => {
      if (y === 155) return channel([inlet, outlet]);
      return channel([inlet, [117, 155], [117, y],
        [523, y], [523, 155], outlet], 5);
    });
    const strokes = [
      channel([inlet, [117, 155]]), channel([[523, 155], outlet]),
      channel([[117, rows[0]], [117, rows.at(-1)]]),
      channel([[523, rows[0]], [523, rows.at(-1)]]),
      ...rows.map(y => channel([[117, y], [523, y]]))
    ];
    return { strokes, routes, markers: 1 };
  }

  function pointAt(route, offset) {
    const d = (offset % route.length + route.length) % route.length;
    let lo = 0, hi = route.ends.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (route.ends[mid] > d) hi = mid;
      else lo = mid;
    }
    const t = (d - route.ends[lo]) / (route.ends[hi] - route.ends[lo] || 1);
    const a = route.samples[lo], b = route.samples[hi];
    return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
  }

  function strokePath(ctx, path, color, lineWidth) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke(path);
  }

  function drawWorkpiece(ctx, channels) {
    const plate = new Path2D();
    plate.roundRect(57, 32, 526, 246, 19);
    const finish = ctx.createLinearGradient(55, 32, 583, 278);
    finish.addColorStop(0, "#343e40");
    finish.addColorStop(0.48, "#252e30");
    finish.addColorStop(1, "#20282b");
    ctx.fillStyle = finish;
    ctx.fill(plate);
    strokePath(ctx, plate, "#798584", 1.4);
    const inset = new Path2D();
    inset.roundRect(64, 39, 512, 232, 14);
    strokePath(ctx, inset, "#414d4e", .9);

    for (const x of [82, 558]) {
      for (const y of [56, 254]) {
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#172023";
        ctx.fill();
        ctx.strokeStyle = "#87918d";
        ctx.lineWidth = .9;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 2.5, y + 2.5);
        ctx.lineTo(x + 2.5, y - 2.5);
        ctx.stroke();
      }
    }

    const network = new Path2D();
    channels.strokes.forEach(route => network.addPath(route.trace));
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    strokePath(ctx, network, "#11191b", 13);
    strokePath(ctx, network, "#d18b59", 9);
    strokePath(ctx, network, "#824d36", 6);
    strokePath(ctx, network, "#ab6c4b", 2);
    for (const x of [inlet[0], outlet[0]]) {
      ctx.beginPath();
      ctx.arc(x, 155, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = "#182123";
      ctx.fill();
      ctx.strokeStyle = "#e59c69";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, 155, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#94e6db";
      ctx.fill();
    }
  }

  function createDiagram(canvas) {
    const ctx = canvas.getContext("2d");
    const buffer = document.createElement("canvas");
    const bg = buffer.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false, frameId = 0, lastTime = 0, travel = 0;
    let channels, scale, left, top;
    const visible = () => onScreen && !document.hidden && canvas.isConnected;

    function paint() {
      if (!channels || !scale) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(buffer, 0, 0);
      ctx.setTransform(scale, 0, 0, scale, left, top);
      ctx.lineCap = "round";
      channels.routes.forEach((route, row) => {
        for (let i = 0; i < channels.markers; i++) {
          const phase = ((row * .381966 + .20 + i / channels.markers) % 1) * route.length;
          const d = ((travel + phase) % route.length);
          const head = pointAt(route, d);
          const tail = pointAt(route, Math.max(0, d - 6));
          ctx.beginPath();
          ctx.moveTo(...tail);
          ctx.lineTo(...head);
          ctx.strokeStyle = "#6db8b1";
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(head[0], head[1], 2.4, 0, Math.PI * 2);
          ctx.fillStyle = "#befff4";
          ctx.fill();
        }
      });
    }

    function rebuild() {
      if (!channels) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (canvas.width !== pw) canvas.width = pw;
      if (canvas.height !== ph) canvas.height = ph;
      buffer.width = pw;
      buffer.height = ph;
      scale = Math.min(pw / width, ph / height);
      left = (pw - width * scale) / 2;
      top = (ph - height * scale) / 2;
      bg.fillStyle = "#14191b";
      bg.fillRect(0, 0, pw, ph);
      bg.setTransform(scale, 0, 0, scale, left, top);
      const grid = new Path2D();
      for (let x = 320 - Math.ceil(pw / scale / 48) * 24; x <= (pw - left) / scale; x += 24) {
        grid.moveTo(x, -top / scale);
        grid.lineTo(x, (ph - top) / scale);
      }
      for (let y = 155 - Math.ceil(ph / scale / 48) * 24; y <= (ph - top) / scale; y += 24) {
        grid.moveTo(-left / scale, y);
        grid.lineTo((pw - left) / scale, y);
      }
      strokePath(bg, grid, "#293336", .65);
      drawWorkpiece(bg, channels);
      paint();
    }

    function tick(time) {
      frameId = 0;
      if (!visible() || motion.matches) return;
      if (lastTime) travel += Math.min(75, time - lastTime) * .040;
      lastTime = time;
      paint();
      frameId = requestAnimationFrame(tick);
    }

    function syncMotion() {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      lastTime = 0;
      if (visible() && !motion.matches) frameId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      syncMotion();
    });
    observer.observe(canvas);
    const sizeObserver = new ResizeObserver(rebuild);
    sizeObserver.observe(canvas);
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    window.addEventListener("resize", rebuild);

    return mode => {
      channels = buildChannels(mode);
      travel = 0;
      rebuild();
      syncMotion();
    };
  }

  window.renderFlowDiagram = (canvas, mode = "parallel") => {
    if (!diagrams.has(canvas)) diagrams.set(canvas, createDiagram(canvas));
    diagrams.get(canvas)(mode);
  };
})();
