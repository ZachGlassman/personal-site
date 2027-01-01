const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const canvas = document.getElementById('pattern');
const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;

if (canvas && ctx) {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const randomInRange = (min, max) => min + Math.random() * (max - min);

  const gcd = (a, b) => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  const makeFamily = () => {
    let a = Math.floor(randomInRange(2, 10));
    let b = Math.floor(randomInRange(3, 11));

    while (gcd(a, b) !== 1) {
      a = Math.floor(randomInRange(2, 10));
      b = Math.floor(randomInRange(3, 11));
    }

    const hue = Math.floor(randomInRange(195, 240));
    const light = Math.floor(randomInRange(62, 78));
    const alpha = randomInRange(0.12, 0.22);

    return {
      a,
      b,
      c: Math.floor(randomInRange(2, 7)),
      d: Math.floor(randomInRange(2, 7)),
      basePhase: randomInRange(0, Math.PI * 2),
      phaseVelocity: randomInRange(-0.34, 0.34),
      centerXRatio: randomInRange(0.18, 0.82),
      centerYRatio: randomInRange(0.18, 0.82),
      radiusXRatio: randomInRange(0.12, 0.34),
      radiusYRatio: randomInRange(0.12, 0.3),
      stroke: `hsla(${hue}, 90%, ${light}%, ${alpha.toFixed(3)})`,
      glowStroke: `hsla(${hue}, 90%, ${light}%, ${(alpha * 0.28).toFixed(3)})`,
      lineWidth: randomInRange(0.9, 1.5),
      tilt: randomInRange(-0.42, 0.42),
    };
  };

  let width = window.innerWidth;
  let height = window.innerHeight;
  let families = [];
  const familyCount = 4;
  const steps = 720;
  let animationFrameId = null;
  let resizeTimerId = null;
  let lastFrameTime = 0;
  const startTime = performance.now();

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const regenerateFamilies = () => {
    families = Array.from({ length: familyCount }, makeFamily);
  };

  const drawPattern = (elapsedMs = 0) => {
    const seconds = elapsedMs / 1000;
    ctx.clearRect(0, 0, width, height);

    for (const family of families) {
      const phase = family.basePhase + family.phaseVelocity * seconds;
      const driftX = Math.sin(seconds * 0.31 + family.basePhase) * width * 0.018;
      const driftY = Math.cos(seconds * 0.27 + family.basePhase) * height * 0.016;
      const centerX = family.centerXRatio * width + driftX;
      const centerY = family.centerYRatio * height + driftY;
      const radiusX = family.radiusXRatio * width;
      const radiusY = family.radiusYRatio * height;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(family.tilt + Math.sin(seconds * 0.12 + family.basePhase) * 0.08);
      ctx.translate(-centerX, -centerY);
      ctx.globalCompositeOperation = 'screen';

      for (let layer = 0; layer < 3; layer += 1) {
        ctx.beginPath();
        const layerScale = 1 - layer * 0.12;
        const layerPhase = phase + layer * 0.38;

        for (let step = 0; step <= steps; step += 1) {
          const t = (step / steps) * Math.PI * 2;
          const harmonicX = Math.sin(family.a * t + layerPhase);
          const harmonicY = Math.sin(family.b * t - layerPhase * 0.55);
          const innerX = Math.sin(family.c * t - phase * 0.7) * radiusX * 0.09;
          const innerY = Math.cos(family.d * t + phase * 0.6) * radiusY * 0.09;
          const x = centerX + (radiusX * harmonicX + innerX) * layerScale;
          const y = centerY + (radiusY * harmonicY + innerY) * layerScale;

          if (step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const baseWidth = family.lineWidth * (1 - layer * 0.16);
        // Low-alpha wider pass approximates glow without expensive shadowBlur Gaussian passes.
        ctx.strokeStyle = family.glowStroke;
        ctx.lineWidth = baseWidth * 3.4;
        ctx.stroke();

        ctx.strokeStyle = family.stroke;
        ctx.lineWidth = baseWidth;
        ctx.stroke();
      }

      for (let node = 0; node < 4; node += 1) {
        const t = node * Math.PI * 0.5 + phase * 0.18;
        const x = centerX + radiusX * Math.sin(family.a * t + phase);
        const y = centerY + radiusY * Math.cos(family.b * t - phase * 0.55);
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + node * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(180, 210, 255, 0.42)';
        ctx.fill();
      }

      ctx.restore();
    }
  };

  const stopAnimation = () => {
    if (animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  };

  const animate = (now) => {
    if (reducedMotionQuery.matches || document.hidden) {
      stopAnimation();
      return;
    }
    if (now - lastFrameTime >= 50) {
      lastFrameTime = now;
      drawPattern(now - startTime);
    }
    animationFrameId = window.requestAnimationFrame(animate);
  };

  const startAnimation = () => {
    if (reducedMotionQuery.matches || document.hidden || animationFrameId !== null) {
      return;
    }
    lastFrameTime = 0;
    animationFrameId = window.requestAnimationFrame(animate);
  };

  const initIfAllowed = () => {
    if (reducedMotionQuery.matches) {
      stopAnimation();
      ctx.clearRect(0, 0, width, height);
      return;
    }
    resizeCanvas();
    if (families.length === 0) {
      regenerateFamilies();
    }
    drawPattern(performance.now() - startTime);
    startAnimation();
  };

  initIfAllowed();

  window.addEventListener('resize', () => {
    if (reducedMotionQuery.matches) {
      return;
    }
    window.clearTimeout(resizeTimerId);
    resizeTimerId = window.setTimeout(() => {
      resizeCanvas();
      drawPattern(performance.now() - startTime);
    }, 120);
  });

  window.addEventListener('click', (event) => {
    if (reducedMotionQuery.matches) {
      return;
    }
    if (event.target instanceof Element && event.target.closest('.card, a, button')) {
      return;
    }
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      return;
    }
    regenerateFamilies();
    drawPattern(performance.now() - startTime);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else if (!reducedMotionQuery.matches) {
      drawPattern(performance.now() - startTime);
      startAnimation();
    }
  });

  reducedMotionQuery.addEventListener('change', initIfAllowed);
}
