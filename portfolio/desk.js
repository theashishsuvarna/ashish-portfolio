(() => {
  const toggle = $('fx');
  let enabled = true;
  try { enabled = localStorage.getItem('atlas-audio') !== 'off'; } catch {}
  let audio;
  function updateToggle() {
    toggle.textContent = enabled ? 'Sound on' : 'Sound off';
    toggle.setAttribute('aria-pressed', String(enabled));
  }
  toggle.onclick = () => {
    enabled = !enabled;
    try { localStorage.setItem('atlas-audio', enabled ? 'on' : 'off'); } catch {}
    updateToggle();
  };
  updateToggle();
  $('playDesk').onclick = () => {
    const frame = document.createElement('iframe');
    frame.title = 'Ashish’s interactive designer desk';
    frame.src = 'https://ashish.devs.surf/';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    document.querySelector('.desk-display').replaceChildren(frame);
  };
  function tone(freq, finish, duration, delay, gain, shape) {
    const start = audio.currentTime + delay, end = start + duration;
    const oscillator = audio.createOscillator(), envelope = audio.createGain();
    oscillator.type = shape;
    oscillator.frequency.setValueAtTime(freq,start);
    oscillator.frequency.exponentialRampToValueAtTime(finish,end);
    envelope.gain.setValueAtTime(.0001,start);
    envelope.gain.exponentialRampToValueAtTime(gain,start+.004);
    envelope.gain.exponentialRampToValueAtTime(.0001,end);
    oscillator.connect(envelope).connect(audio.destination);
    oscillator.start(start);oscillator.stop(end);
  }
  function rustle(duration, cutoff, gain, delay=0) {
    const buffer = audio.createBuffer(1,Math.ceil(duration*audio.sampleRate),audio.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/samples.length)**2;
    const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),volume=audio.createGain();
    source.buffer=buffer;filter.type='bandpass';filter.frequency.value=cutoff;volume.gain.value=gain;
    source.connect(filter).connect(volume).connect(audio.destination);source.start(audio.currentTime+delay);
  }
  document.addEventListener('click',async event=>{
    const control=event.target.closest('button');
    if(!control||!enabled||control.closest('#station')||control.matches('.radio'))return;
    try{
      audio ||= new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state!=='running')await audio.resume();
      if(control.matches('.camera')){rustle(.046,2700,.29);rustle(.073,1250,.24,.067);tone(120,65,.05,0,.09,'triangle');}
      else if(control.matches('.matcha')){tone(1730,1490,.17,0,.065,'sine');tone(2580,2150,.13,.045,.027,'sine');rustle(.32,830,.085,.02);}
      else if(control.closest('.deck,.controls,.album,.stamp-controls')||control.matches('.work-stamp'))rustle(.17,1880,.16);
      else tone(530,310,.045,0,.036,'sine');
    }catch{}
  });
})();
