(() => {
  const audio = document.getElementById('soundtrack');
  if (!audio) return;
  if (document.documentElement.dataset.previewAudio === 'true' && window.frameElement) return;
  audio.volume = 0.5;
  audio.loop = true;
  audio.autoplay = true;
  const stopRetry = new AbortController();
  const start = () => audio.play().then(() => stopRetry.abort()).catch(() => {});
  for (const type of ['pointerdown', 'touchend', 'keydown']) {
    document.addEventListener(type, start, {passive:true,signal:stopRetry.signal});
  }
  window.addEventListener('pagehide', () => stopRetry.abort(), {once:true});
  start();
})();
