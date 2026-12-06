"use strict";

// Room 04 after hours. Reading draws the boundary: on boundary.html one red
// line closes around the text as it is read; on conditions.html many small
// interiors close one after another. Scrolling back opens them again.
(() => {
  const svg = document.querySelector(".membrane");
  const text = document.querySelector(".boundary-text");
  if (!svg || !text) return;

  const readouts = {};
  document.querySelectorAll("[data-readout]").forEach((node) => {
    readouts[node.dataset.readout] = node;
  });

  // Share of the essay that has passed 80% of the viewport height.
  function readingProgress() {
    const rect = text.getBoundingClientRect();
    const viewport = window.innerHeight;
    const atBottom =
      window.scrollY + viewport >= document.documentElement.scrollHeight - 2;
    if (atBottom) return 1;
    const value = (viewport * 0.8 - rect.top) / rect.height;
    return Math.min(1, Math.max(0, value));
  }

  function setDash(path, length, amount) {
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = String(length * (1 - amount));
  }

  let update;

  if (document.body.classList.contains("conditions-page")) {
    // A seeded layout keeps the field identical on every visit.
    let seed = 404;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const ns = "http://www.w3.org/2000/svg";
    // Positions are shares of the viewport, kept mostly to the margins
    // beside the text column; radii shrink on narrow screens.
    const spots = [
      [0.24, 0.18], [0.9, 0.12], [0.86, 0.46], [0.24, 0.52], [0.95, 0.78], [0.6, 0.06],
      [0.22, 0.86], [0.84, 0.92], [0.93, 0.3], [0.5, 0.96], [0.27, 0.34], [0.88, 0.64],
    ];
    const shapes = spots.map(() => {
      const radius = 14 + random() * 28;
      return Array.from({ length: 7 }, (_, i) => ({
        angle: (i / 7) * Math.PI * 2 + random() * 0.4,
        scale: radius * (0.72 + random() * 0.46),
      }));
    });

    const loops = spots.map(() => {
      const path = document.createElementNS(ns, "path");
      svg.append(path);
      return { path, length: 0 };
    });

    function layout() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const size = Math.min(1, Math.max(0.55, width / 1200));
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      loops.forEach((loop, index) => {
        const [fx, fy] = spots[index];
        const cx = fx * width;
        const cy = fy * height;
        const points = shapes[index].map(({ angle, scale }) => [
          cx + Math.cos(angle) * scale * size,
          cy + Math.sin(angle) * scale * size,
        ]);
        const count = points.length;
        // Closed Catmull-Rom curve converted to cubic Béziers.
        const f = (n) => n.toFixed(1);
        let d = `M${f(points[0][0])} ${f(points[0][1])}`;
        for (let i = 0; i < count; i += 1) {
          const p0 = points[(i - 1 + count) % count];
          const p1 = points[i];
          const p2 = points[(i + 1) % count];
          const p3 = points[(i + 2) % count];
          d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
            p2[0] - (p3[0] - p1[0]) / 6
          )} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
        }
        loop.path.setAttribute("d", `${d}Z`);
        loop.length = loop.path.getTotalLength();
      });
    }

    layout();
    window.addEventListener("resize", layout);

    if (readouts.matter) readouts.matter.textContent = `${loops.length} 系`;

    update = () => {
      const progress = readingProgress();
      let closed = 0;
      loops.forEach((loop, index) => {
        const start = (index / loops.length) * 0.86;
        const amount = Math.min(1, Math.max(0, (progress - start) / 0.14));
        setDash(loop.path, loop.length, amount);
        const isClosed = amount >= 1;
        loop.path.classList.toggle("is-closed", isClosed);
        if (isClosed) closed += 1;
      });
      if (readouts.condition) {
        readouts.condition.textContent = `${closed} / ${loops.length}`;
        readouts.condition.classList.toggle("is-met", closed === loops.length);
      }
      // The subject stays uncounted: that is the essay's point.
    };
  } else {
    const path = svg.querySelector("path");
    const head = svg.querySelector(".membrane-head");
    const length = path.getTotalLength();
    const started = performance.now();

    update = () => {
      const progress = readingProgress();
      setDash(path, length, progress);
      const point = path.getPointAtLength(length * progress);
      head.setAttribute("cx", point.x.toFixed(1));
      head.setAttribute("cy", point.y.toFixed(1));
      const closed = progress >= 1;
      svg.classList.toggle("is-closed", closed);
      if (readouts.case) {
        readouts.case.textContent = closed ? "closed" : "open";
        readouts.case.classList.toggle("is-met", closed);
      }
      if (readouts.trace) readouts.trace.textContent = `${Math.round(progress * 100)}%`;
    };

    if (readouts.duration) {
      const tick = () => {
        const seconds = Math.floor((performance.now() - started) / 1000);
        const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
        const ss = String(seconds % 60).padStart(2, "0");
        readouts.duration.textContent = `${mm}:${ss}`;
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };

  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
})();
