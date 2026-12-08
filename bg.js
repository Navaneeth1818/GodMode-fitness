(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });

  // Render at 0.5x scale — looks identical when blurred and uses 75% less GPU RAM
  let w = 240;
  let h = 420;
  const resize = () => {
    w = canvas.width = Math.round(Math.min(window.innerWidth, 480) * 0.5);
    h = canvas.height = Math.round(window.innerHeight * 0.5);
  };
  window.addEventListener("resize", resize);
  resize();

  const THEME_PALETTES = {
    amoled: {
      base: "#000000",
      wash: ["rgba(226, 232, 240, 0.14)", "rgba(125, 211, 252, 0.08)", "rgba(0, 0, 0, 0)"],
      shapes: [
        "rgba(248, 250, 252, 0.52)",
        "rgba(186, 230, 253, 0.46)",
        "rgba(226, 232, 240, 0.42)",
        "rgba(125, 211, 252, 0.38)",
        "rgba(241, 245, 249, 0.40)"
      ],
      speed: 1.0,
      beastLightning: false
    },
    forest: {
      base: "#07100c",
      wash: ["rgba(134, 239, 172, 0.14)", "rgba(52, 211, 153, 0.09)", "rgba(7, 16, 12, 0)"],
      shapes: [
        "rgba(134, 239, 172, 0.45)",
        "rgba(110, 231, 183, 0.42)",
        "rgba(167, 243, 208, 0.38)",
        "rgba(74, 222, 128, 0.35)",
        "rgba(153, 246, 228, 0.35)"
      ],
      speed: 0.85,
      beastLightning: false
    },
    beast: {
      base: "#090102",
      wash: ["rgba(239, 68, 68, 0.22)", "rgba(249, 115, 22, 0.12)", "rgba(9, 1, 2, 0)"],
      shapes: [
        "rgba(239, 68, 68, 0.56)",
        "rgba(220, 38, 38, 0.50)",
        "rgba(249, 115, 22, 0.46)",
        "rgba(185, 28, 28, 0.48)",
        "rgba(251, 146, 60, 0.38)"
      ],
      speed: 1.35,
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
        `hsla(${hueA}, 85%, 60%, 0.16)`,
        `hsla(${hueB}, 85%, 58%, 0.10)`,
        "rgba(7, 8, 14, 0)"
      ],
      shapes: [
        `hsla(${hueA}, 90%, 64%, 0.50)`,
        `hsla(${hueB}, 88%, 62%, 0.46)`,
        `hsla(${hueC}, 85%, 60%, 0.42)`,
        `hsla(${(hueA + 30) % 360}, 92%, 66%, 0.40)`,
        `hsla(${(hueB + 40) % 360}, 86%, 58%, 0.38)`
      ],
      speed: 1.2,
      beastLightning: false
    };
  }
  generateRandomPalette();

  window.GODMODE_BG = {
    setTheme(mode) {
      if (mode === "random" && !randomPalette) generateRandomPalette();
    },
    rerollRandom() {
      generateRandomPalette();
    }
  };

  function getActivePalette() {
    const mode = document.body.dataset.theme || "beast";
    if (mode === "random") return randomPalette;
    return THEME_PALETTES[mode] || THEME_PALETTES.beast;
  }

  const shapes = [
    { type: "dumbbell", x: 55,  y: 90,  size: 46, angle: -0.45, va: 0.004,  vx: 0.25,  vy: 0.18 },
    { type: "plate",    x: 175, y: 155, size: 48, angle: 0.2,   va: -0.005, vx: -0.22, vy: 0.21 },
    { type: "dumbbell", x: 165, y: 305, size: 48, angle: 0.6,   va: -0.004, vx: -0.25, vy: -0.19 },
    { type: "plate",    x: 52,  y: 280, size: 40, angle: 0.9,   va: 0.005,  vx: 0.21,  vy: -0.22 },
    { type: "barbell",  x: 120, y: 210, size: 68, angle: -0.25, va: 0.003,  vx: 0.17,  vy: 0.14 }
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
    requestAnimationFrame(animate);
    if (document.hidden) return;
    // Cap at ~30fps so mobile GPU stays cool and responsive
    if (now - lastFrame < 32) return;
    lastFrame = now;

    const pal = getActivePalette();
    const spd = pal.speed || 1;
    t += 0.02 * spd;

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, w, h);

    const washGrad = ctx.createRadialGradient(
      w * 0.5 + Math.sin(t * 0.8) * 32,
      h * 0.45 + Math.cos(t * 0.6) * 40,
      8,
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
      if (Math.random() < 0.015) lightningAlpha = 0.5;
      if (lightningAlpha > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(254, 202, 202, ${lightningAlpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        let lx = w * (0.2 + Math.random() * 0.6);
        let ly = 0;
        ctx.moveTo(lx, ly);
        while (ly < h * 0.75) {
          lx += (Math.random() - 0.5) * 22;
          ly += 20 + Math.random() * 18;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
        ctx.restore();
        lightningAlpha *= 0.82;
      }
    }

    shapes.forEach((item, idx) => {
      const col = pal.shapes[idx % pal.shapes.length];
      item.vx += (Math.random() - 0.5) * 0.02 * spd;
      item.vy += (Math.random() - 0.5) * 0.02 * spd;
      item.vx = Math.max(-0.45 * spd, Math.min(0.45 * spd, item.vx));
      item.vy = Math.max(-0.45 * spd, Math.min(0.45 * spd, item.vy));

      item.x += item.vx;
      item.y += item.vy;
      item.angle += item.va * spd;

      if (item.x < -20) item.vx += 0.03;
      if (item.x > w + 20) item.vx -= 0.03;
      if (item.y < -20) item.vy += 0.03;
      if (item.y > h + 20) item.vy -= 0.03;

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

  requestAnimationFrame(animate);
})();
