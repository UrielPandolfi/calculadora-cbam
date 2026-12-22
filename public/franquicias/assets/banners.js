(() => {
  const banner = document.querySelector('.market-banner');
  if (!banner) return;
  const track = banner.querySelector('.mb-slides');
  const slides = Array.from(track.children);
  const controls = banner.querySelector('.mb-controls');
  const toggle = controls.querySelector('[data-rotate]');
  const count = controls.querySelector('.mb-count');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  let index = 0;
  let timer;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.toggleAttribute('inert', position !== index);
      slide.setAttribute('aria-label', 'Dato ' + (position + 1) + ' de ' + slides.length);
    });
    count.textContent = (index + 1) + ' / ' + slides.length;
  }

  function refresh() {
    clearInterval(timer);
    toggle.textContent = playing ? 'Pausar' : 'Reanudar';
    toggle.setAttribute('aria-label', playing ? 'Pausar la rotación de los datos' : 'Reanudar la rotación de los datos');
    track.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && !document.hidden && !banner.matches(':hover')) {
      timer = setInterval(() => show(index + 1), 9000);
    }
  }

  toggle.addEventListener('click', () => {
    playing = !playing;
    refresh();
  });
  controls.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      playing = false;
      refresh();
      show(index + Number(button.dataset.step));
    });
  });
  banner.addEventListener('focusin', event => {
    if (!banner.contains(event.relatedTarget) && event.target.matches(':focus-visible')) {
      playing = false;
      refresh();
    }
  });
  banner.addEventListener('pointerenter', () => clearInterval(timer));
  banner.addEventListener('pointerleave', refresh);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', () => {
    if (motion.matches) {
      playing = false;
      refresh();
    }
  });
  show(0);
  controls.hidden = false;
  banner.dataset.ready = '';
  refresh();
})();
