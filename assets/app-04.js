
  const galleryData = [
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '',cap: 'Supervising undergraduate students in the chemistry lab' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: '' },
    { src: '', cap: 'Conference talk: thermal stability of precatalysts' },
    { src: '', cap: 'ESOR 2013, Prague — presentation on ruthenium complexes' },
    { src: '', cap: 'Laboratory setup for organic synthesis and distillation' },
    { src: '', cap: 'Chemistry laboratory workshop with high school students' },
    { src: '', cap: 'Problem-solving session during lab practicals' },
    { src: '', cap: 'With Professor, Chemistry Nobel Laureate<a href="https://en.wikipedia.org/wiki/George_Chaldakov" target="_blank" rel="noopener" onclick="event.stopPropagation()">George N. Chaldakov</a>, Medical University of Varna, Bulgaria' },
    { src: '', cap: 'Working in the laboratory at the Faculty of Chemistry, University of Warsaw' },
    { src: '', cap: 'With Chemistry Nobel Laureate on chemistry, Professor <a href="https://web.mit.edu/rrs/oldwww/home.html" target="_blank" rel="noopener" onclick="event.stopPropagation()">Richard R. Schrock</a>, MIT, USA' },
    { src: '', cap: 'With Professor, Chemistry Nobel Laureate<a href="https://www.bc.edu/bc-web/schools/morrissey/departments/chemistry/research-labs/Hoveyda-research-group.html" target="_blank" rel="noopener" onclick="event.stopPropagation()">Amir H. Hoveyda</a>, Boston College, USA' },
    { src: '', cap: 'Solubility Chart and Metal Reactivity Series' },
    { src: '', cap: 'Periodic Table of Chemical Elements' },
    { src: '', cap: 'Color indicators in various media' },
    { src: '', cap: 'XXIX Mendeleev School-Conference of Young Scientists, Ivanovo, 2019' },
    { src: '', cap: 'Poster session presentation, XXIX Mendeleev School-Conference of Young Scientists, Ivanovo, 2019' },
    { src: '', cap: 'Winter School SCAMT Workshop Week, laboratory SCAMT, ITMO University, Saint Petersburg, 2019' },
    { src: '', cap: 'Project ’Energy of Life — Biofuel Cell», SCAMT Workshop Week, ITMO University' },
    { src: '', cap: 'Analytical Chemistry Lab chemistry, V.I. Vernadsky CFU, 2019' },
    { src: '', cap: 'Plotting a calibration curve, Analytical Chemistry Lab chemistry, V.I. Vernadsky CFU, 2019' },
    { src: '', cap: 'Lesson chemistry in school' },
    { src: '', cap: 'Winter School Participant Diploma SCAMT Workshop Week, ITMO University, 2019' },
    { src: '', cap: 'V.I. Vernadsky Scholarship Certificate, 2019' },
  ];
  document.querySelectorAll('.gallery-item').forEach(function (el) {
    var i = parseInt(el.dataset.idx), im = el.querySelector('img');
    if (galleryData[i] && !galleryData[i].src && im) galleryData[i].src = im.src;
  });

  let currentIdx = 0;
  let visibleIdxs = Array.from(document.querySelectorAll('.gallery-item')).map(el => parseInt(el.dataset.idx));

  function filterGallery(cat, btn) {
    document.querySelectorAll('.gtab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const items = document.querySelectorAll('.gallery-item');
    visibleIdxs = [];
    items.forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.classList.toggle('visible', show);
      if (show) visibleIdxs.push(parseInt(item.dataset.idx));
    });
  }

  function openLightbox(idx) {
    currentIdx = idx;
    document.getElementById('lbImg').src = galleryData[idx].src;
    document.getElementById('lbCaption').innerHTML = galleryData[idx].cap;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function closeLightboxOnBg(e) {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
  }

  function lbNav(dir) {
    const pos = visibleIdxs.indexOf(currentIdx);
    const next = (pos + dir + visibleIdxs.length) % visibleIdxs.length;
    openLightbox(visibleIdxs[next]);
  }

  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lbNav(1);
    if (e.key === 'ArrowLeft') lbNav(-1);
  });