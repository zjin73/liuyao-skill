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

  function cycleStageState() {
    const state = document.getElementById('stageState');
    if (!state || reduceMotion) return;
    const labels = ['STRUCTURING', 'ALIGNING RULES', 'TRACING LOGIC', 'EXPLAINING'];
    let index = 0;
    window.setInterval(() => { index = (index + 1) % labels.length; state.textContent = labels[index]; }, 2200);
  }

  document.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
    createNetwork(document.getElementById('heroFieldCanvas'), {
      minNodes: 18, density: 54, speed: .12, linkDistance: 130,
      nodeColor: 'rgba(26,115,232,.20)', lineColor: (alpha) => `rgba(26,115,232,${alpha * .075})`
    });
    createNetwork(document.getElementById('stageCanvas'), {
      minNodes: 30, density: 18, speed: .22, linkDistance: 115,
      nodeColor: 'rgba(91,165,255,.82)', lineColor: (alpha) => `rgba(91,165,255,${alpha * .25})`
    });
    cycleStageState();
  });
})();
