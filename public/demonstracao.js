(() => {
  'use strict';
  const dialog = document.getElementById('guide-tour');
  if (!dialog) return;

  const trigger = document.getElementById('open-tour');
  const panel = document.getElementById('tour-stage');
  const scenes = [...panel.querySelectorAll('.tour-scene')];
  const previous = document.getElementById('tour-previous');
  const next = document.getElementById('tour-next');
  const toggle = document.getElementById('tour-play');
  const progress = document.getElementById('tour-progress');
  const position = document.getElementById('tour-position');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sceneDuration = 8000;
  const duration = scenes.length * sceneDuration;

  let scene = -1;
  let elapsed = 0;
  let startedAt = 0;
  let frame = 0;
  let playing = false;

  function render() {
    const index = Math.min(Math.floor(elapsed / sceneDuration), scenes.length - 1);
    if (index !== scene) {
      scene = index;
      scenes.forEach((element, i) => { element.hidden = i !== scene; });
      position.textContent = 'Cena ' + (scene + 1) + ' de ' + scenes.length;
      previous.disabled = scene === 0;
      next.disabled = scene === scenes.length - 1;
    }
    progress.value = elapsed;
    toggle.textContent = playing ? 'Pausar' : elapsed >= duration ? 'Repetir' : 'Reproduzir';
    panel.dataset.playing = String(playing);
  }

  function tick(now) {
    elapsed = Math.min(duration, now - startedAt);
    playing = elapsed < duration;
    render();
    if (playing) frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    playing = false;
    render();
  }

  function play() {
    if (elapsed >= duration) elapsed = 0;
    cancelAnimationFrame(frame);
    playing = true;
    startedAt = performance.now() - elapsed;
    render();
    frame = requestAnimationFrame(tick);
  }

  function seek(index) {
    elapsed = index * sceneDuration;
    if (playing) startedAt = performance.now() - elapsed;
    render();
  }

  trigger.addEventListener('click', () => {
    elapsed = 0;
    scene = -1;
    dialog.showModal();
    if (reduced.matches) pause();
    else play();
  });
  previous.addEventListener('click', () => seek(scene - 1));
  next.addEventListener('click', () => seek(scene + 1));
  toggle.addEventListener('click', () => { if (playing) pause(); else play(); });
  dialog.addEventListener('close', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  reduced.addEventListener('change', event => { if (event.matches && playing) pause(); });
})();
