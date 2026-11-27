/**
 * The emblem draws itself stroke by stroke when it enters the viewport.
 * Every layer is paired with an explanatory step in the list beside it.
 */
export function initEmblem() {
  const root = document.querySelector('[data-emblem]');
  if (!root) return;

  const layers = [...root.querySelectorAll('[data-emblem-layer]')];
  const steps = [...root.querySelectorAll('[data-emblem-step]')];
  const replay = root.querySelector('[data-emblem-replay]');
  if (layers.length === 0) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  let started = false;

  root.classList.add('is-enhanced');

  const clearTimers = () => {
    for (const timer of timers) window.clearTimeout(timer);
    timers = [];
  };

  const showAll = () => {
    for (const layer of layers) layer.classList.add('is-on');
    for (const step of steps) {
      step.classList.add('is-done');
      step.classList.remove('is-active');
    }
  };

  const reset = () => {
    clearTimers();
    for (const layer of layers) layer.classList.remove('is-on');
    for (const step of steps) {
      step.classList.remove('is-active', 'is-done');
    }
  };

  const draw = () => {
    reset();

    if (reduced) {
      showAll();
      return;
    }

    const interval = 800;
    layers.forEach((layer, index) => {
      timers.push(
        window.setTimeout(() => {
          layer.classList.add('is-on');
          steps.forEach((step, stepIndex) => {
            step.classList.toggle('is-active', stepIndex === index);
            step.classList.toggle('is-done', stepIndex < index);
          });
        }, index * interval)
      );
    });

    timers.push(
      window.setTimeout(() => {
        steps.forEach((step) => {
          step.classList.remove('is-active');
          step.classList.add('is-done');
        });
      }, layers.length * interval)
    );
  };

  if (replay instanceof HTMLButtonElement) {
    replay.addEventListener('click', draw);
  }

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || started) continue;
        started = true;
        draw();
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(root);
}
