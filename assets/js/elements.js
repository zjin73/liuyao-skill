/* Visual-First Dynamic Hexagram Transformation & Elemental Physics Canvas */
(() => {
  const canvas = document.getElementById('stageCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const titleEl = document.getElementById('hexagramName');
  const subEl = document.getElementById('stageState');
  const dotsWrap = document.getElementById('stageDots');
  const legendItems = Array.from(document.querySelectorAll('#elementLegend span'));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isEn = document.documentElement.lang.startsWith('en');

  // 5 Canonical Hexagram Transformations (bits stored top-to-bottom 6->1, or helper from bottom-to-top)
  // Using bottom-to-top array [L1..L6] where 1=Yang, 0=Yin
  const SCENES = [
    {
      id: 'thunder-wind',
      effect: 'wind-lightning',
      activeLegends: [0, 2, 3], // 风, 雷, 电
      zhFrom: '雷风恒', zhTo: '风雷益',
      enFrom: 'Heng · Duration', enTo: 'Yi · Increase',
      zhRel: '全卦互易之变 · 雷电交作，巽风相煽',
      enRel: 'Hexagram Inversion · Thunder & Wind',
      fromBits: [0, 1, 1, 1, 0, 0], // 下巽 011, 上震 100 (bottom->top: 0,1,1, 1,0,0 -> wait: 巽=下缺 011, 震=初阳 100)
      toBits:   [1, 0, 0, 0, 1, 1], // 下震 100, 上巽 011 -> 风雷益
      primaryColor: '#1a73e8',
      secondaryColor: '#06aed4',
      accentHex: 'rgba(26, 115, 232, 0.22)'
    },
    {
      id: 'water-fire',
      effect: 'fire-rain',
      activeLegends: [1, 4, 6], // 雨, 火, 水
      zhFrom: '火水未济', zhTo: '水火既济',
      enFrom: 'Weiji · Before Completion', enTo: 'Jiji · After Completion',
      zhRel: '水火易位之变 · 坎雨降润，离火上炎',
      enRel: 'Polarity Inversion · Fire & Rain',
      fromBits: [0, 1, 0, 1, 0, 1], // 下坎 010, 上离 101
      toBits:   [1, 0, 1, 0, 1, 0], // 下离 101, 上坎 010
      primaryColor: '#d94f30',
      secondaryColor: '#0b84d8',
      accentHex: 'rgba(217, 79, 48, 0.20)'
    },
    {
      id: 'heaven-earth',
      effect: 'earth-qi',
      activeLegends: [0, 5], // 风, 土
      zhFrom: '天地否', zhTo: '地天泰',
      enFrom: 'Pi · Obstruction', enTo: 'Tai · Harmony',
      zhRel: '上下交泰之变 · 阳气升腾，厚土载物',
      enRel: 'Heaven-Earth Exchange · Grounding Qi',
      fromBits: [0, 0, 0, 1, 1, 1], // 下坤 000, 上乾 111
      toBits:   [1, 1, 1, 0, 0, 0], // 下乾 111, 上坤 000
      primaryColor: '#a66a2c',
      secondaryColor: '#1a73e8',
      accentHex: 'rgba(166, 106, 44, 0.20)'
    },
    {
      id: 'mountain-lake',
      effect: 'water-earth',
      activeLegends: [5, 6], // 土, 水
      zhFrom: '山泽损', zhTo: '泽山咸',
      enFrom: 'Sun · Decrease', enTo: 'Xian · Influence',
      zhRel: '山泽通气 · 艮土凝山，兑泽生波',
      enRel: 'Mountain & Lake · Resonant Exchange',
      fromBits: [1, 1, 0, 0, 0, 1], // 下兑 110, 上艮 001
      toBits:   [0, 0, 1, 1, 1, 0], // 下艮 001, 上兑 110
      primaryColor: '#8f3f2f',
      secondaryColor: '#0c8b99',
      accentHex: 'rgba(12, 139, 153, 0.20)'
    },
    {
      id: 'houtian-fanyin',
      effect: 'wind-lightning',
      activeLegends: [0, 2, 3, 4], // 风, 雷, 电, 火
      zhFrom: '乾为天', zhTo: '风天小畜',
      enFrom: 'Qian · Heaven', enTo: 'Xiaoxu · Restraint',
      zhRel: '动变之始 · 阳生阴退，风云聚散',
      enRel: 'Single-Line Mutation · Wind over Heaven',
      fromBits: [1, 1, 1, 1, 1, 1], // 乾
      toBits:   [1, 1, 1, 0, 1, 1], // 下乾 111, 上巽 011 (四爻动变)
      primaryColor: '#2563eb',
      secondaryColor: '#7c3aed',
      accentHex: 'rgba(124, 58, 237, 0.20)'
    }
  ];

  let w = 0, h = 0, dpr = 1;
  let activeScene = 0;
  let sceneTime = 0;
  let lastNow = performance.now();
  const SCENE_DURATION = 5.6;

  // Ambient particles for rain, embers, wind dust, water ripples
  const particles = Array.from({ length: 78 }, (_, i) => ({
    rx: ((i * 73) % 100) / 100,
    ry: ((i * 41) % 100) / 100,
    speed: 0.45 + (i % 9) * 0.14,
    phase: i * 1.618,
    size: 1.3 + (i % 4) * 0.55
  }));

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    SCENES.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-dot' + (idx === activeScene ? ' active' : '');
      btn.setAttribute('aria-label', `${sc.zhFrom} → ${sc.zhTo}`);
      btn.title = `${sc.zhFrom} → ${sc.zhTo}`;
      btn.addEventListener('click', () => {
        activeScene = idx;
        sceneTime = 0.2;
        syncCaption();
        if (still) drawFrame(0.55);
      });
      dotsWrap.appendChild(btn);
    });
  }

  function syncCaption() {
    const sc = SCENES[activeScene];
    if (titleEl) {
      titleEl.textContent = isEn ? `${sc.enFrom} → ${sc.enTo}` : `${sc.zhFrom} → ${sc.zhTo}`;
    }
    if (subEl) {
      subEl.textContent = isEn ? sc.enRel : sc.zhRel;
    }
    legendItems.forEach((el, idx) => {
      el.classList.toggle('is-lit', sc.activeLegends.includes(idx));
    });
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeScene);
      });
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    w = box.width;
    h = box.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (still) drawFrame(0.6);
  }

  function strokeLine(x1, y1, x2, y2, color, width) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  function drawYao(cx, y, barW, thickness, isYang, morphAmt, moving, color, moveGlowColor) {
    ctx.save();
    if (moving && morphAmt > 0 && morphAmt < 1) {
      // Smooth break/join animation during mutation
      const splitGap = isYang
        ? barW * 0.24 * (1 - Math.abs(morphAmt * 2 - 1))
        : barW * 0.24;
      const alpha = 0.85;
      ctx.globalAlpha = alpha;
      if (isYang) {
        const half = (barW - splitGap * 0.35) / 2;
        strokeLine(cx - barW / 2, y, cx - barW / 2 + half, y, color, thickness);
        strokeLine(cx + barW / 2 - half, y, cx + barW / 2, y, color, thickness);
      } else {
        strokeLine(cx - barW / 2, y, cx - splitGap * 0.5, y, color, thickness);
        strokeLine(cx + splitGap * 0.5, y, cx + barW / 2, y, color, thickness);
      }
    } else if (isYang) {
      strokeLine(cx - barW / 2, y, cx + barW / 2, y, color, thickness);
    } else {
      const gap = barW * 0.22;
      strokeLine(cx - barW / 2, y, cx - gap / 2, y, color, thickness);
      strokeLine(cx + gap / 2, y, cx + barW / 2, y, color, thickness);
    }

    if (moving && moveGlowColor) {
      // Soft halo around moving line
      ctx.strokeStyle = moveGlowColor;
      ctx.lineWidth = thickness + 5;
      ctx.globalAlpha = 0.18 + 0.14 * Math.sin(performance.now() * 0.006);
      ctx.beginPath();
      ctx.moveTo(cx - barW / 2 - 4, y);
      ctx.lineTo(cx + barW / 2 + 4, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawEffects(sc, t, progress, leftX, rightX, centerY) {
    const midX = (leftX + rightX) / 2;
    ctx.save();

    if (sc.effect === 'wind-lightning') {
      // Sweeping Wind Bezier Ribbons across the stage
      for (let r = 0; r < 5; r++) {
        const yOff = centerY - 110 + r * 54 + Math.sin(t * 1.4 + r) * 14;
        const shift = (t * 60 + r * 40) % 120;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, yOff);
        ctx.bezierCurveTo(
          w * 0.32, yOff - 32 * Math.sin(t + r),
          w * 0.68, yOff + 32 * Math.cos(t * 0.9 + r),
          w * 0.94, yOff - 10 + Math.sin(shift * 0.05) * 12
        );
        ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 + (r % 2) * 0.08})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      // Crisp Lightning Bolts pulsing from Ben-Gua to Bian-Gua
      const boltPulse = Math.max(0, Math.sin(t * 3.1));
      if (boltPulse > 0.25) {
        const segs = 6;
        ctx.beginPath();
        ctx.moveTo(leftX + 36, centerY - 24);
        for (let s = 1; s < segs; s++) {
          const frac = s / segs;
          const bx = leftX + 36 + (rightX - leftX - 72) * frac;
          const by = centerY - 24 + (s % 2 === 0 ? -1 : 1) * (12 + Math.sin(t * 12 + s * 2) * 10);
          ctx.lineTo(bx, by);
        }
        ctx.lineTo(rightX - 36, centerY - 12);
        ctx.strokeStyle = `rgba(6, 174, 212, ${0.35 + boltPulse * 0.55})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.strokeStyle = `rgba(26, 115, 232, ${boltPulse * 0.22})`;
        ctx.lineWidth = 8;
        ctx.stroke();
      }
    } else if (sc.effect === 'fire-rain') {
      // Right/Water side falling rain streaks + Left/Fire rising embers
      particles.forEach((p, idx) => {
        if (idx % 2 === 0) {
          // Falling Rain around Water trigram / right half
          const rx = midX - 20 + p.rx * (w * 0.48);
          const ry = ((p.ry * h + t * 95 * p.speed) % (h * 0.85));
          strokeLine(rx, ry, rx - 5, ry + 16, 'rgba(11, 132, 216, 0.34)', 1.25);
        } else {
          // Rising Flame Embers around Fire trigram / left half
          const fx = w * 0.08 + p.rx * (w * 0.44) + Math.sin(t * 2.4 + p.phase) * 12;
          const fy = h * 0.86 - ((p.ry * h * 0.75 + t * 48 * p.speed) % (h * 0.75));
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 1.25, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(217, 79, 48, ${0.22 + 0.32 * Math.sin(t * 3 + p.phase)})`;
          ctx.fill();
        }
      });
      // Concentric water ripples at bottom
      for (let c = 0; c < 3; c++) {
        const rad = ((t * 26 + c * 28) % 84) + 12;
        ctx.beginPath();
        ctx.ellipse(rightX, centerY + 96, rad, rad * 0.28, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(11, 132, 216, ${Math.max(0, 0.32 - rad / 280)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    } else if (sc.effect === 'earth-qi') {
      // Terraced Earth Mountain Stratum + Ascending Golden/Blue Qi Orbit
      for (let layer = 0; layer < 4; layer++) {
        const baseY = centerY + 62 + layer * 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.1, baseY);
        for (let x = w * 0.1; x <= w * 0.9; x += 18) {
          const wave = Math.sin(x * 0.02 + layer + t * 0.6) * (10 - layer * 1.8);
          ctx.lineTo(x, baseY + wave);
        }
        ctx.strokeStyle = `rgba(166, 106, 44, ${0.24 - layer * 0.04})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      // Taiji circulation arc linking left & right
      ctx.beginPath();
      ctx.ellipse(midX, centerY, (rightX - leftX) * 0.62, 112, 0, 0, Math.PI * 2);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(26, 115, 232, 0.25)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.setLineDash([]);
      const orbAngle = t * 1.4;
      const ox = midX + Math.cos(orbAngle) * (rightX - leftX) * 0.62;
      const oy = centerY + Math.sin(orbAngle) * 112;
      ctx.beginPath();
      ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#1a73e8';
      ctx.fill();
    } else {
      // Mountain & Lake Resonant Waves + Earth Ridges
      for (let k = 0; k < 4; k++) {
        const wy = centerY + 56 + k * 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, wy);
        for (let x = w * 0.12; x <= w * 0.88; x += 16) {
          ctx.lineTo(x, wy + Math.sin(x * 0.03 - t * 2 + k) * 7);
        }
        ctx.strokeStyle = `rgba(12, 139, 153, ${0.26 - k * 0.04})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      // Mountain ridge silhouette behind Left
      ctx.beginPath();
      ctx.moveTo(leftX - 95, centerY + 54);
      ctx.lineTo(leftX - 30, centerY - 22);
      ctx.lineTo(leftX + 18, centerY + 12);
      ctx.lineTo(leftX + 62, centerY - 12);
      ctx.lineTo(leftX + 105, centerY + 54);
      ctx.strokeStyle = 'rgba(143, 63, 47, 0.22)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawFrame(progressOverride) {
    if (!w || !h) return;
    const sc = SCENES[activeScene];
    const t = still ? 1.2 : sceneTime + activeScene * 10;
    const progress = progressOverride !== undefined ? progressOverride : Math.min(1, sceneTime / SCENE_DURATION);
    // Morph phase runs gently in the middle of the cycle
    const morphPhase = Math.max(0, Math.min(1, (progress - 0.18) / 0.56));

    ctx.clearRect(0, 0, w, h);

    const compact = w < 440;
    const leftX = compact ? w * 0.25 : w * 0.27;
    const rightX = compact ? w * 0.75 : w * 0.73;
    const centerY = h * 0.45;
    const barW = compact ? 74 : Math.min(112, w * 0.19);
    const stepY = compact ? 19 : 23;
    const thick = compact ? 5.5 : 6.5;

    // Soft ambient radial aura behind transformation
    const aura = ctx.createRadialGradient(w * 0.5, centerY, 20, w * 0.5, centerY, w * 0.48);
    aura.addColorStop(0, sc.accentHex);
    aura.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // Procedural Wind/Rain/Lightning/Fire/Earth/Water Physics Layer
    drawEffects(sc, t, progress, leftX, rightX, centerY);

    // Draw Left (Ben-Gua) and Right (Bian-Gua) + Moving-Yao Energy Bridges!
    for (let i = 0; i < 6; i++) {
      // row 5 at top, row 0 at bottom
      const y = centerY + (2.5 - i) * stepY;
      const fromBit = sc.fromBits[i];
      const toBit = sc.toBits[i];
      const isMoving = fromBit !== toBit;

      // Subtle card labels above
      if (i === 5) {
        ctx.font = '600 11px "PingFang SC", ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64615c';
        ctx.fillText(isEn ? 'PRIMARY' : '本卦', leftX, y - 26);
        ctx.fillText(isEn ? 'TRANSFORMED' : '变卦', rightX, y - 26);
      }

      // Draw Ben-Gua Yao
      drawYao(
        leftX, y, barW, thick, fromBit === 1, 0, isMoving,
        isMoving ? sc.primaryColor : '#1d1d1f',
        sc.primaryColor
      );

      // Moving Yao marker + animated energy pulse arc bridging Ben-Gua -> Bian-Gua!
      if (isMoving) {
        const startX = leftX + barW / 2 + 12;
        const endX = rightX - barW / 2 - 12;

        // Dashed bridge track
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = sc.secondaryColor;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
        ctx.stroke();
        ctx.restore();

        // Moving particle pulse traveling from Ben-Gua to Bian-Gua
        const pulseProg = (morphPhase * 1.4 + i * 0.12) % 1;
        const px = startX + (endX - startX) * pulseProg;
        ctx.beginPath();
        ctx.arc(px, y, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = sc.secondaryColor;
        ctx.fill();

        // Classical O / X symbol near Ben-Gua moving line
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = sc.primaryColor;
        ctx.fillText(fromBit === 1 ? '○' : '✕', leftX - barW / 2 - 8, y + 4);
      }

      // Draw Bian-Gua Yao (fades/morphs in smoothly with transformation)
      ctx.save();
      ctx.globalAlpha = isMoving ? (0.35 + 0.65 * morphPhase) : 0.92;
      drawYao(
        rightX, y, barW, thick, toBit === 1, isMoving ? morphPhase : 0, isMoving,
        isMoving ? sc.secondaryColor : '#3a3d45',
        isMoving ? sc.secondaryColor : null
      );
      ctx.restore();
    }

    // Center curved transition arrow header
    ctx.save();
    const midX = w * 0.5;
    ctx.beginPath();
    ctx.arc(midX, centerY - 82, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fill();
    ctx.strokeStyle = sc.primaryColor;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.font = '700 13px "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = sc.primaryColor;
    ctx.fillText('变', midX, centerY - 77);
    ctx.restore();
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    sceneTime += dt;
    if (sceneTime >= SCENE_DURATION) {
      sceneTime = 0;
      activeScene = (activeScene + 1) % SCENES.length;
      syncCaption();
    }
    drawFrame();
    if (!still) requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize, { passive: true });
  buildDots();
  syncCaption();
  resize();
  if (!still) requestAnimationFrame(loop);
})();
