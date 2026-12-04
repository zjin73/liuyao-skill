(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealOnScroll() {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14, rootMargin: '0px 0px -45px' });
    nodes.forEach((node) => observer.observe(node));
  }

  function fitCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, width: rect.width, height: rect.height };
  }

  function createNetwork(canvas, options) {
    if (!canvas) return;
    let scene;
    let nodes = [];
    let frame = 0;

    function reset() {
      scene = fitCanvas(canvas);
      const count = Math.max(options.minNodes, Math.round(scene.width / options.density));
      nodes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * scene.width,
        y: Math.random() * scene.height,
        vx: (Math.random() - .5) * options.speed,
        vy: (Math.random() - .5) * options.speed,
        r: index % 7 === 0 ? 2.3 : 1.35,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function draw(time) {
      const { ctx, width, height } = scene;
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((node, i) => {
        if (!reduceMotion) {
          node.x += node.vx; node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x, dy = node.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < options.linkDistance) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y); ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = options.lineColor(1 - distance / options.linkDistance);
            ctx.lineWidth = .7; ctx.stroke();
          }
        }
        const pulse = reduceMotion ? 1 : .75 + Math.sin(time * .0015 + node.phase) * .25;
        ctx.beginPath(); ctx.arc(node.x, node.y, node.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = options.nodeColor; ctx.fill();
      });
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    }

    reset(); draw(0);
    const onResize = () => { cancelAnimationFrame(frame); reset(); draw(0); };
    window.addEventListener('resize', onResize, { passive: true });
  }

  function createHexagramField(canvas) {
    if (!canvas) return;
    let scene;
    let frame = 0;
    const rings = [16, 20, 28];
    const blue = [91, 165, 255];
    const violet = [170, 124, 255];

    function reset() {
      scene = fitCanvas(canvas);
    }

    function drawLine(ctx, x, y, width, isYang, alpha, color) {
      ctx.strokeStyle = 'rgba(' + color.join(',') + ',' + alpha + ')';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isYang) {
        ctx.moveTo(x - width / 2, y);
        ctx.lineTo(x + width / 2, y);
      } else {
        const gap = width * .23;
        ctx.moveTo(x - width / 2, y);
        ctx.lineTo(x - gap / 2, y);
        ctx.moveTo(x + gap / 2, y);
        ctx.lineTo(x + width / 2, y);
      }
      ctx.stroke();
    }

    function drawHexagram(ctx, x, y, size, value, alpha, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      const spacing = size * .19;
      for (let line = 0; line < 6; line++) {
        const isYang = Boolean(value & (1 << line));
        drawLine(ctx, 0, (2.5 - line) * spacing, size, isYang, alpha, isYang ? blue : violet);
      }
      ctx.restore();
    }

    function draw(time) {
      const ctx = scene.ctx;
      const width = scene.width;
      const height = scene.height;
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const minSide = Math.min(width, height);
      const baseRadius = minSide * .285;
      const ringGap = minSide * .105;
      const duration = 3200;
      const step = Math.floor(time / duration);
      const phase = (time % duration) / duration;
      const ease = phase * phase * (3 - 2 * phase);
      let itemIndex = 0;

      rings.forEach((count, ringIndex) => {
        const radius = baseRadius + ringIndex * ringGap;
        const direction = ringIndex % 2 ? -1 : 1;
        const rotation = reduceMotion ? 0 : time * .000035 * direction * (1 + ringIndex * .18);
        const size = Math.max(10, Math.min(17, radius * .075));

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(91,165,255,' + (.06 + ringIndex * .018) + ')';
        ctx.lineWidth = .7;
        ctx.stroke();

        for (let i = 0; i < count; i++, itemIndex++) {
          const angle = (i / count) * Math.PI * 2 + rotation - Math.PI / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const currentValue = (itemIndex + step) % 64;
          const nextValue = (itemIndex + step + 1) % 64;
          const focusDistance = (itemIndex - step * 3 + 6400) % 64;
          const glow = focusDistance < 5 ? .2 : 0;
          drawHexagram(ctx, x, y, size, currentValue, (1 - ease) * (.34 + glow), angle + Math.PI / 2);
          drawHexagram(ctx, x, y, size, nextValue, ease * (.34 + glow), angle + Math.PI / 2);
        }
      });

      const pulse = reduceMotion ? 1 : .5 + .5 * Math.sin(time * .0017);
      const gradient = ctx.createRadialGradient(cx, cy, minSide * .17, cx, cy, minSide * .36);
      gradient.addColorStop(0, 'rgba(91,165,255,' + (.035 + pulse * .025) + ')');
      gradient.addColorStop(1, 'rgba(91,165,255,0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, minSide * .36, 0, Math.PI * 2);
      ctx.fill();

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    }

    reset();
    draw(0);
    window.addEventListener('resize', () => {
      cancelAnimationFrame(frame);
      reset();
      draw(0);
    }, { passive: true });
  }

  function cycleStageState() {
    const state = document.getElementById('stageState');
    if (!state || reduceMotion) return;
    const labels = ['阴阳流转', '八卦相荡', '六爻成象', '六十四卦'];
    let index = 0;
    window.setInterval(() => { index = (index + 1) % labels.length; state.textContent = labels[index]; }, 2200);
  }

  function bindScrollEffects() {
    const progress = document.getElementById('siteScrollProgress');
    if (!progress) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
    createNetwork(document.getElementById('heroFieldCanvas'), {
      minNodes: 18, density: 54, speed: .12, linkDistance: 130,
      nodeColor: 'rgba(26,115,232,.20)', lineColor: (alpha) => `rgba(26,115,232,${alpha * .075})`
    });
    document.querySelectorAll('.guide-copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wrap = btn.closest('.guide-code-wrap');
        const code = wrap ? wrap.querySelector('code') : null;
        if (!code) return;
        const text = code.textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        const prev = btn.textContent;
        btn.textContent = document.documentElement.lang.startsWith('en') ? 'Copied' : '已复制';
        setTimeout(() => { btn.textContent = prev; }, 1600);
      });
    });
    bindScrollEffects();
  });
})();
