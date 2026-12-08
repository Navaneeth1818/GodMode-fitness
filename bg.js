(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });

  let w = 192;
  let h = 340;
  const resize = () => {
    w = canvas.width = Math.max(120, Math.round(Math.min(window.innerWidth, 480) * 0.4));
    h = canvas.height = Math.max(200, Math.round(window.innerHeight * 0.4));
  };
  window.addEventListener("resize", resize, { passive: true });
  resize();

  const THEME_PALETTES = {
    amoled: {
      base: "#000000",
      wash: ["rgba(255, 255, 255, 0.03)", "rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0)"],
      shapes: [
        "rgba(255, 255, 255, 0.07)",
        "rgba(255, 255, 255, 0.05)",
        "rgba(255, 255, 255, 0.06)",
        "rgba(255, 255, 255, 0.04)",
        "rgba(255, 255, 255, 0.05)"
      ],
      speed: 0.65
    },
    forest: {
      base: "#07100c",
      wash: ["rgba(134, 239, 172, 0.12)", "rgba(52, 211, 153, 0.06)", "rgba(7, 16, 12, 0)"],
      shapes: [
        "rgba(134, 239, 172, 0.22)",
        "rgba(110, 231, 183, 0.19)",
        "rgba(167, 243, 208, 0.17)",
        "rgba(74, 222, 128, 0.16)",
        "rgba(153, 246, 228, 0.16)"
      ],
      speed: 0.75
    },
    beast: {
      base: "#090102",
      wash: ["rgba(239, 68, 68, 0.18)", "rgba(249, 115, 22, 0.08)", "rgba(9, 1, 2, 0)"],
      shapes: [
        "rgba(239, 68, 68, 0.24)",
        "rgba(220, 38, 38, 0.21)",
        "rgba(249, 115, 22, 0.18)",
        "rgba(185, 28, 28, 0.20)",
        "rgba(251, 146, 60, 0.16)"
      ],
      speed: 1.0
    }
  };

  const MATERIAL_PALETTES = {
    crimson: {
      base: "#12090c",
      wash: ["rgba(251, 113, 133, 0.16)", "rgba(244, 63, 94, 0.08)", "rgba(18, 9, 12, 0)"],
      shapes: [
        "rgba(251, 113, 133, 0.22)",
        "rgba(253, 164, 175, 0.19)",
        "rgba(244, 63, 94, 0.18)",
        "rgba(254, 205, 211, 0.16)",
        "rgba(225, 29, 72, 0.18)"
      ],
      speed: 0.9
    },
    cobalt: {
      base: "#08101c",
      wash: ["rgba(56, 189, 248, 0.16)", "rgba(2, 132, 199, 0.08)", "rgba(8, 16, 28, 0)"],
      shapes: [
        "rgba(56, 189, 248, 0.22)",
        "rgba(125, 211, 252, 0.19)",
        "rgba(14, 165, 233, 0.18)",
        "rgba(186, 230, 253, 0.16)",
        "rgba(3, 105, 161, 0.18)"
      ],
      speed: 0.9
    },
    emerald: {
      base: "#071310",
      wash: ["rgba(52, 211, 153, 0.16)", "rgba(5, 150, 105, 0.08)", "rgba(7, 19, 16, 0)"],
      shapes: [
        "rgba(52, 211, 153, 0.22)",
        "rgba(110, 231, 183, 0.19)",
        "rgba(16, 185, 129, 0.18)",
        "rgba(167, 243, 208, 0.16)",
        "rgba(4, 120, 87, 0.18)"
      ],
      speed: 0.9
    },
    amber: {
      base: "#130e07",
      wash: ["rgba(251, 191, 36, 0.16)", "rgba(217, 119, 6, 0.08)", "rgba(19, 14, 7, 0)"],
      shapes: [
        "rgba(251, 191, 36, 0.22)",
        "rgba(252, 211, 77, 0.19)",
        "rgba(245, 158, 11, 0.18)",
        "rgba(253, 230, 138, 0.16)",
        "rgba(180, 83, 9, 0.18)"
      ],
      speed: 0.9
    },
    violet: {
      base: "#0f0919",
      wash: ["rgba(192, 132, 252, 0.16)", "rgba(126, 34, 206, 0.08)", "rgba(15, 9, 25, 0)"],
      shapes: [
        "rgba(192, 132, 252, 0.22)",
        "rgba(216, 180, 254, 0.19)",
        "rgba(168, 85, 247, 0.18)",
        "rgba(233, 213, 255, 0.16)",
        "rgba(107, 33, 168, 0.18)"
      ],
      speed: 0.9
    }
  };

  function getActivePalette() {
    const theme = document.body.dataset.theme || "beast";
    if (theme === "material") {
      const matKey = document.body.dataset.matPalette || "crimson";
      return MATERIAL_PALETTES[matKey] || MATERIAL_PALETTES.crimson;
    }
    return THEME_PALETTES[theme] || THEME_PALETTES.beast;
  }

  let rafId = null;
  let isPaused = false;

  function syncPauseState() {
    const shouldPause = document.hidden;
    if (shouldPause && !isPaused) {
      isPaused = true;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!shouldPause && isPaused) {
      isPaused = false;
      lastFrame = 0;
      rafId = requestAnimationFrame(animate);
    }
  }

  document.addEventListener("visibilitychange", syncPauseState);

  window.GODMODE_BG = {
    setTheme() {
      syncPauseState();
    },
    rerollRandom() {
      syncPauseState();
    },
    syncModalState: syncPauseState
  };

  const shapes = [
    { type: "dumbbell", x: 45,  y: 75,  size: 36, angle: -0.45, va: 0.0035, vx: 0.20,  vy: 0.15 },
    { type: "plate",    x: 145, y: 130, size: 38, angle: 0.2,   va: -0.004, vx: -0.18, vy: 0.17 },
    { type: "dumbbell", x: 135, y: 250, size: 38, angle: 0.6,   va: -0.0035,vx: -0.20, vy: -0.16 },
    { type: "plate",    x: 42,  y: 230, size: 32, angle: 0.9,   va: 0.004,  vx: 0.17,  vy: -0.18 },
    { type: "barbell",  x: 96,  y: 175, size: 52, angle: -0.25, va: 0.0025, vx: 0.14,  vy: 0.11 }
  ];

  function drawDumbbell(s) {
    const barW = s * 1.15, barH = s * 0.14;
    const plateW = s * 0.24, plateH = s * 0.76;
    const outerW = s * 0.18, outerH = s * 0.54;
    ctx.fillRect(-barW / 2, -barH / 2, barW, barH);
    ctx.fillRect(-barW / 2 - plateW * 0.3, -plateH / 2, plateW, plateH);
    ctx.fillRect(barW / 2 - plateW * 0.7, -plateH / 2, plateW, plateH);
    ctx.fillRect(-barW / 2 - plateW * 0.3 - outerW - 2, -outerH / 2, outerW, outerH);
    ctx.fillRect(barW / 2 + plateW * 0.3 + 2, -outerH / 2, outerW, outerH);
  }

  function drawPlate(s) {
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.68, 0, Math.PI * 2);
    ctx.lineWidth = s * 0.24;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, s * 0.26, 0, Math.PI * 2);
    ctx.lineWidth = s * 0.08;
    ctx.stroke();
  }

  function drawBarbell(s) {
    const shaftW = s * 1.8, shaftH = s * 0.09;
    ctx.fillRect(-shaftW / 2, -shaftH / 2, shaftW, shaftH);
    const pW = s * 0.14, pH = s * 0.72;
    [-1, 1].forEach((dir) => {
      const base = dir * (shaftW * 0.36);
      ctx.fillRect(base - pW / 2, -pH / 2, pW, pH);
      ctx.fillRect(base + dir * (pW + 3) - pW / 2, -(pH * 0.8) / 2, pW, pH * 0.8);
    });
  }

  let t = 0;
  let lastFrame = 0;

  function animate(now) {
    if (isPaused) return;
    rafId = requestAnimationFrame(animate);

    if (now - lastFrame < 42) return;
    lastFrame = now;

    const pal = getActivePalette();
    const spd = pal.speed || 1;
    t += 0.022 * spd;

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, w, h);

    const washGrad = ctx.createRadialGradient(
      w * 0.5 + Math.sin(t * 0.8) * 26,
      h * 0.45 + Math.cos(t * 0.6) * 32,
      6,
      w * 0.5,
      h * 0.5,
      w * 0.98
    );
    washGrad.addColorStop(0, pal.wash[0]);
    washGrad.addColorStop(0.55, pal.wash[1]);
    washGrad.addColorStop(1, pal.wash[2]);
    ctx.fillStyle = washGrad;
    ctx.fillRect(0, 0, w, h);

    shapes.forEach((item, idx) => {
      const col = pal.shapes[idx % pal.shapes.length];
      item.vx += (Math.random() - 0.5) * 0.018 * spd;
      item.vy += (Math.random() - 0.5) * 0.018 * spd;
      item.vx = Math.max(-0.38 * spd, Math.min(0.38 * spd, item.vx));
      item.vy = Math.max(-0.38 * spd, Math.min(0.38 * spd, item.vy));

      item.x += item.vx;
      item.y += item.vy;
      item.angle += item.va * spd;

      if (item.x < -16) item.vx += 0.025;
      if (item.x > w + 16) item.vx -= 0.025;
      if (item.y < -16) item.vy += 0.025;
      if (item.y > h + 16) item.vy -= 0.025;

      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      ctx.fillStyle = col;
      ctx.strokeStyle = col;

      if (item.type === "dumbbell") drawDumbbell(item.size);
      else if (item.type === "plate") drawPlate(item.size);
      else drawBarbell(item.size);

      ctx.restore();
    });
  }

  rafId = requestAnimationFrame(animate);
})();
