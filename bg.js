(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });

  // 0.4x resolution + soft gradients eliminates expensive CSS blur() GPU passes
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
      wash: ["rgba(226, 232, 240, 0.12)", "rgba(125, 211, 252, 0.06)", "rgba(0, 0, 0, 0)"],
      shapes: [
        "rgba(248, 250, 252, 0.24)",
        "rgba(186, 230, 253, 0.22)",
        "rgba(226, 232, 240, 0.20)",
        "rgba(125, 211, 252, 0.18)",
        "rgba(241, 245, 249, 0.20)"
      ],
      speed: 0.9,
      beastLightning: false
    },
    forest: {
      base: "#07100c",
      wash: ["rgba(134, 239, 172, 0.13)", "rgba(52, 211, 153, 0.07)", "rgba(7, 16, 12, 0)"],
      shapes: [
        "rgba(134, 239, 172, 0.24)",
        "rgba(110, 231, 183, 0.22)",
        "rgba(167, 243, 208, 0.20)",
        "rgba(74, 222, 128, 0.18)",
        "rgba(153, 246, 228, 0.18)"
      ],
      speed: 0.8,
      beastLightning: false
    },
    beast: {
      base: "#090102",
      wash: ["rgba(239, 68, 68, 0.20)", "rgba(249, 115, 22, 0.10)", "rgba(9, 1, 2, 0)"],
      shapes: [
        "rgba(239, 68, 68, 0.28)",
        "rgba(220, 38, 38, 0.25)",
        "rgba(249, 115, 22, 0.22)",
        "rgba(185, 28, 28, 0.24)",
        "rgba(251, 146, 60, 0.20)"
      ],
      speed: 1.2,
      beastLightning: true
    }
  };

  let randomPalette = null;
  function generateRandomPalette() {
    const hueA = Math.floor(Math.random() * 360);
    const hueB = (hueA + 65 + Math.floor(Math.random() * 140)) % 360;
    const hueC = (hueB + 85) % 360;
    randomPalette = {
      base: "#07080e",
      wash: [
        `hsla(${hueA}, 85%, 60%, 0.15)`,
        `hsla(${hueB}, 85%, 58%, 0.09)`,
        "rgba(7, 8, 14, 0)"
      ],
      shapes: [
        `hsla(${hueA}, 90%, 64%, 0.24)`,
        `hsla(${hueB}, 88%, 62%, 0.22)`,
        `hsla(${hueC}, 85%, 60%, 0.20)`,
        `hsla(${(hueA + 30) % 360}, 92%, 66%, 0.19)`,
        `hsla(${(hueB + 40) % 360}, 86%, 58%, 0.18)`
      ],
      speed: 1.1,
      beastLightning: false
    };
  }
  generateRandomPalette();

  let rafId = null;
  let isPaused = false;

  function isModalOpen() {
    return Boolean(document.querySelector(".overlay.open"));
  }

  function updateRunState() {
    const shouldPause = document.hidden || isModalOpen();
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

  document.addEventListener("visibilitychange", updateRunState);

  window.GODMODE_BG = {
    setTheme(mode) {
      if (mode === "random" && !randomPalette) generateRandomPalette();
    },
    rerollRandom() {
      generateRandomPalette();
    },
    syncModalState: updateRunState
  };

  function getActivePalette() {
    const mode = document.body.dataset.theme || "beast";
    if (mode === "random") return randomPalette;
    return THEME_PALETTES[mode] || THEME_PALETTES.beast;
  }

  const shapes = [
    { type: "dumbbell", x: 45,  y: 75,  size: 38, angle: -0.45, va: 0.004,  vx: 0.22,  vy: 0.16 },
    { type: "plate",    x: 145, y: 130, size: 40, angle: 0.2,   va: -0.005, vx: -0.20, vy: 0.18 },
    { type: "dumbbell", x: 135, y: 250, size: 40, angle: 0.6,   va: -0.004, vx: -0.22, vy: -0.17 },
    { type: "plate",    x: 42,  y: 230, size: 34, angle: 0.9,   va: 0.005,  vx: 0.19,  vy: -0.19 },
    { type: "barbell",  x: 96,  y: 175, size: 56, angle: -0.25, va: 0.003,  vx: 0.15,  vy: 0.12 }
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

  let lightningAlpha = 0;
  let t = 0;
  let lastFrame = 0;

  function animate(now) {
    if (isPaused) return;
    rafId = requestAnimationFrame(animate);

    // 24fps cap (~42ms) — smooth ambient motion with minimal phone battery/GPU draw
    if (now - lastFrame < 42) return;
    lastFrame = now;

    const pal = getActivePalette();
    const spd = pal.speed || 1;
    t += 0.024 * spd;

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

    if (pal.beastLightning) {
      if (Math.random() < 0.014) lightningAlpha = 0.42;
      if (lightningAlpha > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(254, 202, 202, ${lightningAlpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        let lx = w * (0.2 + Math.random() * 0.6);
        let ly = 0;
        ctx.moveTo(lx, ly);
        while (ly < h * 0.75) {
          lx += (Math.random() - 0.5) * 18;
          ly += 16 + Math.random() * 14;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
        ctx.restore();
        lightningAlpha *= 0.80;
      }
    }

    shapes.forEach((item, idx) => {
      const col = pal.shapes[idx % pal.shapes.length];
      item.vx += (Math.random() - 0.5) * 0.02 * spd;
      item.vy += (Math.random() - 0.5) * 0.02 * spd;
      item.vx = Math.max(-0.4 * spd, Math.min(0.4 * spd, item.vx));
      item.vy = Math.max(-0.4 * spd, Math.min(0.4 * spd, item.vy));

      item.x += item.vx;
      item.y += item.vy;
      item.angle += item.va * spd;

      if (item.x < -16) item.vx += 0.03;
      if (item.x > w + 16) item.vx -= 0.03;
      if (item.y < -16) item.vy += 0.03;
      if (item.y > h + 16) item.vy -= 0.03;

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
