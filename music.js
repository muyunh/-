(() => {
  const audio = document.getElementById('soundtrack');
  if (!audio) return;
  const shared = document.documentElement.dataset.previewAudio === 'true' && window.frameElement ? window.parent.noelPreviewAudio : null;
  const player = shared || audio;
  const button=document.getElementById('sound-toggle');
  if(button){
    const update=()=>{button.textContent=player.paused||player.muted?'Play music':'Mute';};
    button.addEventListener('click',()=>{if(!player.paused&&!player.muted)player.muted=true;else{player.muted=false;player.play().catch(()=>{});}update();});
    for(const event of ['play','pause','volumechange'])player.addEventListener(event,update);
    update();
  }
  if(shared)return;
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
