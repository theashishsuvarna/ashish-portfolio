(() => {
  const paperObjects = document.querySelectorAll('.album, .desk-window, .envelope');
  const camera = document.querySelector('.camera');
  let frame = 0;
  function updatePaper() {
    frame = 0;
    for (const object of paperObjects) {
      const bounds = object.parentElement.getBoundingClientRect();
      const entry = Math.min(1, Math.max(0, (bounds.top / innerHeight - .12) / .85));
      object.style.setProperty('--entry', reduced.matches ? 0 : entry.toFixed(4));
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(updatePaper);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  updatePaper();
  camera.addEventListener('click', () => {
    if (reduced.matches) return;
    camera.querySelector('.instant-print')?.remove();
    const print = document.createElement('span');
    print.className = 'instant-print';
    print.setAttribute('aria-hidden','true');
    const photo = document.createElement('span');
    photo.style.backgroundImage = 'url("' + document.getElementById('heroArt').src + '")';
    print.append(photo);
    camera.append(print);
    const ejection = print.animate([
      { transform:'translateY(22%)', opacity:0 },
      { offset:.09, transform:'translateY(0)', opacity:1 },
      { offset:.46, transform:'translateY(-73%) rotate(2deg)', opacity:1 },
      { offset:.84, transform:'translateY(-78%) rotate(4deg)', opacity:1 },
      { transform:'translate(-8%,-83%) rotate(7deg)', opacity:0 }
    ], {duration:2500, easing:'ease-out',fill:'both'});
    photo.animate([{filter:'brightness(2.5) saturate(0)'},{filter:'brightness(1) saturate(1)'}],{duration:1600});
    ejection.onfinish = () => print.remove();
  });
})();

document.querySelector('.earphones').addEventListener('click', () => {
  openDetail('<h2>Apple EarPods (USB-C)</h2><img class="earpods-photo" src="props/earpods-usbc-detail.webp" alt="Apple’s white wired EarPods and their metal USB-C connector">');
});
