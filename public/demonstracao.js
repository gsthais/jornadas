(() => {
  const video = document.getElementById('hero-film');
  const toggle = document.getElementById('hero-film-toggle');
  const [icon, label] = toggle.children;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateButton() {
    icon.textContent = video.paused ? '▶' : 'Ⅱ';
    label.textContent = video.paused ? 'Reproduzir' : 'Pausar';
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
