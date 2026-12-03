const root = document.documentElement;
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => {
  root.dataset.lang = root.lang = b.dataset.l;
  localStorage.setItem('lang', b.dataset.l);
});

// Projects: filter tabs, and "show all" on the "All" tab, which opens on the first 6 cards
const cards = [...document.querySelectorAll('#cards .card')];
const tabs = document.querySelectorAll('.filters button');
const more = document.getElementById('more');
if (cards.length) {
  const LIMIT = 6;
  let filter = 'all', expanded = false;
  const matches = (c, f) => f === 'all' || c.dataset.c.split(' ').includes(f);
  const apply = () => {
    let n = 0;
    cards.forEach(c => {
      const m = matches(c, filter);
      if (m) n++;
      c.classList.toggle('hide', !m || (filter === 'all' && !expanded && n > LIMIT));
    });
    more.classList.toggle('hide', filter !== 'all' || expanded || cards.length <= LIMIT);
  };
  tabs.forEach(b => {
    b.querySelector('small').textContent = cards.filter(c => matches(c, b.dataset.f)).length;
    b.onclick = () => { filter = b.dataset.f; tabs.forEach(x => x.classList.toggle('on', x === b)); apply(); };
  });
  document.querySelectorAll('.count-all').forEach(s => s.textContent = cards.length);
  more.querySelector('button').onclick = () => { expanded = true; apply(); };
  apply();
}

// Images whose file fails to load drop their frame instead of leaving an empty box
// [src] skips the lightbox <img>, which is empty until clicked
document.querySelectorAll('img[src]').forEach(i => {
  const drop = () => (i.closest('.gallery figure') || i).remove();
  if (i.complete && !i.naturalWidth) drop(); else i.addEventListener('error', drop);
});

const lb = document.getElementById('lb');
if (lb) {
  const lbImg = lb.querySelector('img'), lbVid = lb.querySelector('video');
  document.querySelectorAll('.feat .media img, .card .shot, .gallery img').forEach(i => {
    i.classList.add('zoom');
    i.onclick = () => { lbVid.hidden = true; lbImg.hidden = false; lbImg.src = i.currentSrc || i.src; lbImg.alt = i.alt; lb.showModal(); };
  });
  document.querySelectorAll('.gallery video').forEach(v => v.onclick = () => {
    lbImg.hidden = true; lbVid.hidden = false; lbVid.src = v.currentSrc || v.src; lbVid.currentTime = v.currentTime; lbVid.muted = true; lb.showModal(); lbVid.play();
  });
  lb.onclick = e => { if (e.target !== lbVid) lb.close(); };
  lb.onclose = () => { lbVid.pause(); lbVid.removeAttribute('src'); lbVid.load(); };
}
