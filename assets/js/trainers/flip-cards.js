
export function init(root) {
  const grid = root.querySelector('#grid');
  if (!grid) return;
  const cards = () => [...grid.querySelectorAll('.card')];
  const counter = root.querySelector('#count, #counter');

 
  const flip = (card, force) => {
    card.classList.toggle('flipped', force);
    card.setAttribute('aria-pressed', card.classList.contains('flipped'));
   
    const next = card.nextElementSibling && card.nextElementSibling.querySelector('img[data-hi]');
    if (next && window.Trainer) window.Trainer.preload(next.currentSrc || next.src);
  };
  root.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card && grid.contains(card)) flip(card);
  });
  root.addEventListener('keydown', (e) => {
    const card = e.target.closest('.card');
    if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(card); }
  });

 
  const actions = {
    'flip-all':   () => cards().forEach(c => flip(c, true)),
    'unflip-all': () => cards().forEach(c => flip(c, false)),
    'shuffle': () => {
      const list = cards();
      for (let i = list.length - 1; i > 0; i--) {         
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      list.forEach(c => { c.classList.remove('flipped'); grid.appendChild(c); });
    },
  };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (b && actions[b.dataset.action]) actions[b.dataset.action]();
  });

 
  const chips = [...root.querySelectorAll('[data-filter]')];
  if (chips.length) {
    root.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      const f = chip.dataset.filter;
      chips.forEach(c => c.classList.toggle('active', c === chip));
      let shown = 0;
      cards().forEach(c => {
       
        const ok = f === 'all' || c.dataset.group === f;
        c.hidden = !ok; shown += ok;
      });
      if (counter) counter.textContent = 'Cards shown: ' + shown + ' of ' + cards().length;
    });
  }
  window.__trainerReady = true;
}