(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const pending = new Set(document.querySelectorAll('.quarter-chart, .ring'));
  let frame = 0;

  function revealCharts() {
    frame = 0;
    const readingLine = window.innerHeight * 0.62;
    for (const chart of pending) {
      const box = chart.getBoundingClientRect();
      if (box.top + box.height / 2 <= readingLine) {
        chart.classList.add('chart-visible');
        pending.delete(chart);
      }
    }
    if (!pending.size) {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    }
  }

  function scheduleCheck() {
    if (!frame) frame = requestAnimationFrame(revealCharts);
  }

  for (const chart of pending) chart.classList.add('chart-ready');
  window.addEventListener('scroll', scheduleCheck, { passive: true });
  window.addEventListener('resize', scheduleCheck);
  scheduleCheck();

  const cards = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-enter');
        cards.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('#blog .grid article, .steps li, .invest article, .voices figure').forEach(card => cards.observe(card));
})();
