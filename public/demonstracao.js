(() => {
  const video = document.getElementById('hero-film');
  const toggle = document.getElementById('hero-film-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateButton() {
    toggle.dataset.state = video.paused ? 'paused' : 'playing';
    toggle.setAttribute('aria-label', video.paused ? 'Reproduzir' : 'Pausar');
  }

  function play() {
    video.play().catch(updateButton);
  }

  toggle.hidden = false;
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  toggle.addEventListener('click', () => {
    if (video.paused) play();
    else video.pause();
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) video.pause();
  });
  if (!reducedMotion.matches) play();
})();
