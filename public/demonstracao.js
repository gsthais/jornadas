(() => {
  const dialog = document.getElementById('guide-tour');
  const trigger = document.getElementById('open-tour');
  const video = document.getElementById('tour-video');

  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('close', () => video.pause());
})();
