// The Green Petals: concept website built by SYNCODE.
// Plain JavaScript, no build step. The enquiry never sends anything itself: it prepares a message and opens WhatsApp for the visitor to send.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = n => `assets/img/${n}.jpg`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- loader: a sprig grows and blooms ---------- */
  const loader = $('#loader');
  const t0 = performance.now(), dur = calm ? 120 : 2400;
  let loaded = false;
  addEventListener('load', () => { loaded = true; });
  setTimeout(() => { loaded = true; }, 5000);
  const words = ['Gathering the flowers', 'Trimming the stems', 'Draping the tables', 'Lighting the candles'];
  (function tick(now = performance.now()) {
    const t = clamp((now - t0) / dur, 0, 1);
    const pct = Math.round(t * (loaded ? 100 : 92));
    loader.style.setProperty('--s', clamp(t * 2.2, 0, 1));
    loader.style.setProperty('--l', clamp(t * 2.2 - .7, 0, 1));
    loader.style.setProperty('--b', clamp(t * 2.4 - 1.2, 0, 1));
    $('#loadPct').textContent = pct;
    $('#loadWord').textContent = words[Math.min(3, Math.floor(t * 4))];
    if (t < 1 || !loaded) return requestAnimationFrame(tick);
    setTimeout(() => { loader.classList.add('done'); document.body.classList.remove('loading'); }, calm ? 0 : 250);
    setTimeout(() => { loader.hidden = true; }, calm ? 50 : 1200);
  })();

  /* ---------- menu ---------- */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = o => { nav.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- hero: draw the curtains (a real range input, so keyboards work too) ---------- */
  const hero = $('#home'), range = $('#curtainRange');
  function setOpen(v) {
    hero.style.setProperty('--open', v);
    hero.classList.toggle('opened', v > .55);
    $('#curtainLabel').textContent = v > .97 ? 'Close the curtains' : 'Draw the curtains';
  }
  range.addEventListener('input', () => setOpen(range.value / 100));
  setOpen(calm ? 1 : 0); if (calm) range.value = 100;
  // a tiny hint after the loader: the curtains breathe open a little, then close again
  if (!calm) setTimeout(() => {
    if (+range.value !== 0) return;
    let s = performance.now();
    (function hint(now = s) {
      const t = (now - s) / 1400;
      if (+range.value !== 0 || t > 1) { if (+range.value === 0) setOpen(0); return; }
      setOpen(Math.sin(t * Math.PI) * .07);
      requestAnimationFrame(hint);
    })();
  }, 3200);
  $('#curtainLabel').addEventListener('click', () => {
    const to = +range.value > 50 ? 0 : 100, from = +range.value, s = performance.now();
    (function glide(now = s) {
      const t = clamp((now - s) / (calm ? 1 : 1400), 0, 1), e = 1 - Math.pow(1 - t, 3);
      range.value = from + (to - from) * e; setOpen(range.value / 100);
      if (t < 1) requestAnimationFrame(glide);
    })();
  });
  $('#curtainLabel').style.cursor = 'pointer';

  // drifting petals over the hero
  const cv = $('#petalCv'), cx = cv.getContext('2d');
  let W = 0, H = 0, petals = [];
  function sizeCv() { const r = cv.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  sizeCv(); addEventListener('resize', sizeCv);
  const newPetal = (top) => ({ x: Math.random() * W, y: top ? -20 : Math.random() * H, r: 5 + Math.random() * 7, vy: .4 + Math.random() * .7, vx: (Math.random() - .5) * .5, ph: Math.random() * 6, rot: Math.random() * 6, hue: Math.random() < .6 ? '#f6f1e7' : '#ecc9c4' });
  if (!calm) {
    for (let i = 0; i < 26; i++) petals.push(newPetal(false));
    (function loop() {
      cx.clearRect(0, 0, W, H);
      petals.forEach(p => {
        p.ph += .02; p.y += p.vy; p.x += p.vx + Math.sin(p.ph) * .5; p.rot += .015;
        if (p.y > H + 20) Object.assign(p, newPetal(true));
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.scale(1, .55 + Math.abs(Math.sin(p.ph)) * .45);
        cx.fillStyle = p.hue; cx.globalAlpha = .85;
        cx.beginPath(); cx.ellipse(0, 0, p.r * .6, p.r, 0, 0, 7); cx.fill(); cx.restore();
      });
      requestAnimationFrame(loop);
    })();
  }

  const mq = $('#marquee'); mq.innerHTML += mq.innerHTML;

  /* ---------- chapters ---------- */
  // Each chapter has a short text and a few photos (file name in assets/img, alt text). Add or reorder here.
  const chapters = [
    { t: 'The backdrop', p: 'Soft drapes, tall florals and warm lamps: the first thing guests see and the last thing they photograph.', pics: [['drape-lamps', 'Cream drapes with table lamps and white florals'], ['drape-chandelier', 'Draped backdrop with a chandelier and floral arrangements'], ['floral-sofa', 'A floral stage with a hanging crystal chandelier']] },
    { t: 'The long table', p: 'Neutral linen, golden chairs and florals that tumble down the side. Simple, and still a little bit grand.', pics: [['long-table', 'A long dining table with white napkins and greenery'], ['long-table-roses', 'A table runner of roses along the head table'], ['head-table', 'A head table draped in blush with rows of candles']] },
    { t: 'Candle light', p: 'Glass, flame and a few quiet stems. The details are what people lean in to look at.', pics: [['candles-stems', 'Tall stems and candles in glass on a blush cloth'], ['candle-rose', 'A white rose beside candles in glass'], ['table-number', 'A table number card with a ribbon bow'], ['tall-candelabra', 'A tall candelabra above a low floral arrangement']] },
    { t: 'The big hall', p: 'When the room is large, the florals go overhead too: hanging gardens, fairy lights and long tables full of blooms.', pics: [['hall-doors', 'Long wooden tables heaped with pink and white blooms'], ['hall-chandelier', 'A hanging floral chandelier above long tables'], ['hall-lights', 'Flowers, greenery and stage lights in a large hall'], ['hall-tables', 'Wooden tables and round-back chairs under a floral installation'], ['hall-vines', 'Vines and fairy lights above a flower-covered table']] },
    { t: 'The place setting', p: 'Gold glass, woven chargers and a little favour at every seat.', pics: [['setting-wide', 'A place setting with golden glassware and florals'], ['setting-close', 'A close view of a place setting with a favour box'], ['favour-box', 'A favour box tied with a copper ribbon']] }
  ];
  const chWrap = $('#chapters');
  chWrap.innerHTML = chapters.map((c, i) => `
    <article class="chap reveal" data-ch="${i}">
      <div class="chap-copy"><span class="chap-no">0${i + 1}</span><h3>${c.t}</h3><p>${c.p}</p></div>
      <div class="chap-pics">
        <button class="chap-main" aria-label="Open photo larger: ${c.t}"><img src="${img(c.pics[0][0])}" alt="${c.pics[0][1]}" loading="lazy"></button>
        <div class="thumbs">${c.pics.map((p, j) => `<button aria-pressed="${j === 0}" data-j="${j}" aria-label="Show photo ${j + 1}: ${p[1]}"><img src="${img(p[0])}" alt="" loading="lazy"></button>`).join('')}</div>
      </div>
    </article>`).join('');
  const cur = chapters.map(() => 0);
  chWrap.addEventListener('click', e => {
    const art = e.target.closest('.chap'); if (!art) return;
    const i = +art.dataset.ch, c = chapters[i];
    const th = e.target.closest('.thumbs button');
    if (th) {
      cur[i] = +th.dataset.j;
      $$('.thumbs button', art).forEach(b => b.setAttribute('aria-pressed', b === th));
      const m = $('.chap-main img', art); m.src = img(c.pics[cur[i]][0]); m.alt = c.pics[cur[i]][1];
      m.classList.remove('swap'); void m.offsetWidth; m.classList.add('swap');
      return;
    }
    if (e.target.closest('.chap-main')) openViewer(c.pics.map(p => ({ type: 'img', src: p[0], cap: p[1] })), cur[i], e.target.closest('.chap-main'));
  });

  /* ---------- table lab ---------- */
  const sv = (body) => `<svg viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
  const kinds = {
    candle: ['Candle', sv('<ellipse cx="20" cy="33" rx="9" ry="3" fill="#e9dcc0"/><rect x="14" y="16" width="12" height="17" rx="2" fill="#fbf6ea"/><path d="M20 5c4 4 4 8 0 10-4-2-4-6 0-10z" fill="#ffb94a"/><path d="M20 9c2 2 2 4 0 5-2-1-2-3 0-5z" fill="#fff2b0"/>')],
    rose: ['Rose', sv('<circle cx="20" cy="18" r="12" fill="#f4d3cf"/><path d="M20 8c5 0 9 4 8 9-1 5-6 7-9 5-4-2-3-8 1-8 3 0 4 3 2 4" fill="none" stroke="#c8837f" stroke-width="2"/><path d="M20 30c-1 4-1 6 0 8" stroke="#5f7a4c" stroke-width="2" fill="none"/>')],
    sprig: ['Greenery', sv('<path d="M8 34C16 26 24 16 32 6" stroke="#5f7a4c" stroke-width="2.200" fill="none"/><g fill="#8fa77a"><ellipse cx="13" cy="26" rx="6" ry="3" transform="rotate(-50 13 26)"/><ellipse cx="22" cy="21" rx="6" ry="3" transform="rotate(40 22 21)"/><ellipse cx="22" cy="12" rx="6" ry="3" transform="rotate(-50 22 12)"/><ellipse cx="30" cy="12" rx="5" ry="2.600" transform="rotate(30 30 12)"/></g>')],
    plate: ['Place setting', sv('<circle cx="20" cy="20" r="15" fill="#e3c88a"/><circle cx="20" cy="20" r="11" fill="#fffdf6"/><circle cx="20" cy="20" r="6" fill="none" stroke="#e3c88a" stroke-width="1.500"/>')],
    number: ['Table number', sv('<path d="M8 32V10h24v22z" fill="#fffdf6" stroke="#b8934a" stroke-width="1.500"/><text x="20" y="26" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#3d5238" font-style="italic">03</text><path d="M6 33h28" stroke="#b8934a" stroke-width="2"/>')],
    glass: ['Glass', sv('<path d="M12 8h16l-1 10c-.5 4-3 6-7 6s-6.500-2-7-6z" fill="#e8f1f0" fill-opacity=".85" stroke="#b6c8c6" stroke-width="1.500"/><path d="M20 24v10M14 34h12" stroke="#b6c8c6" stroke-width="2"/>')]
  };
  const table = $('#table'), itemsBox = $('#items');
  // chairs around the table
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; table.insertAdjacentHTML('beforeend', `<span class="chair-dot" style="--x:${(Math.cos(a) * 58).toFixed(1)};--y:${(Math.sin(a) * 58).toFixed(1)}"></span>`); }
  itemsBox.innerHTML = Object.entries(kinds).map(([k, [name, svg]]) => `<button type="button" class="item" data-k="${k}">${svg}<span>${name}</span></button>`).join('');
  const placed = [];
  const clampXY = (x, y) => { const dx = x - 50, dy = y - 50, d = Math.hypot(dx, dy), max = 40; return d > max ? [50 + dx / d * max, 50 + dy / d * max] : [x, y]; };
  function place(kind, x, y) {
    const [cx2, cy2] = clampXY(x, y);
    const el = document.createElement('div');
    el.className = 'piece'; el.dataset.k = kind; el.innerHTML = kinds[kind][1];
    el.style.left = cx2 + '%'; el.style.top = cy2 + '%'; el.tabIndex = 0;
    el.setAttribute('aria-label', kinds[kind][0] + '. Arrow keys move it, Delete removes it.');
    table.appendChild(el); placed.push(el); updateCount();
  }
  function updateCount() {
    const c = {}; placed.forEach(p => { c[p.dataset.k] = (c[p.dataset.k] || 0) + 1; });
    const many = { glass: 'glasses', plate: 'place settings', sprig: 'greenery', number: 'table numbers' };
    const parts = Object.entries(c).map(([k, n]) => `${n} ${n > 1 ? (many[k] || kinds[k][0].toLowerCase() + 's') : kinds[k][0].toLowerCase()}`);
    $('#tableCount').textContent = parts.length ? `On your table: ${parts.join(', ')}.` : 'An empty table. Add something lovely.';
    const cloth = $('#cloths [aria-checked="true"]').textContent.toLowerCase();
    $('#tableNote').textContent = parts.length ? ` Your table idea (${cloth} cloth, ${parts.join(', ')}) will be added to the message.` : '';
  }
  itemsBox.addEventListener('click', e => {
    const b = e.target.closest('.item'); if (!b) return;
    if (placed.length >= 40) return;
    const a = Math.random() * 6.28, r = Math.random() * 22;
    place(b.dataset.k, 50 + Math.cos(a) * r, 50 + Math.sin(a) * r);
  });
  // dragging
  let drag = null;
  table.addEventListener('pointerdown', e => {
    const p = e.target.closest('.piece'); if (!p) return;
    const r = table.getBoundingClientRect();
    drag = { p, r }; p.setPointerCapture(e.pointerId); p.style.zIndex = 5; e.preventDefault();
  });
  table.addEventListener('pointermove', e => {
    if (!drag) return;
    const x = (e.clientX - drag.r.left) / drag.r.width * 100, y = (e.clientY - drag.r.top) / drag.r.height * 100;
    const [px, py] = clampXY(x, y); drag.p.style.left = px + '%'; drag.p.style.top = py + '%';
  });
  const endDrag = () => { if (drag) { drag.p.style.zIndex = ''; drag = null; } };
  table.addEventListener('pointerup', endDrag); table.addEventListener('pointercancel', endDrag);
  table.addEventListener('dblclick', e => { const p = e.target.closest('.piece'); if (p) removePiece(p); });
  function removePiece(p) { placed.splice(placed.indexOf(p), 1); p.remove(); updateCount(); }
  table.addEventListener('keydown', e => {
    const p = e.target.closest('.piece'); if (!p) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removePiece(p); $('#items .item').focus(); return; }
    const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]; if (!d) return;
    e.preventDefault();
    const [x, y] = clampXY(parseFloat(p.style.left) + d[0], parseFloat(p.style.top) + d[1]); p.style.left = x + '%'; p.style.top = y + '%';
  });
  $('#clear').addEventListener('click', () => { placed.splice(0).forEach(p => p.remove()); updateCount(); });
  $('#shuffle').addEventListener('click', () => {
    placed.splice(0).forEach(p => p.remove());
    // a tidy arrangement: florals and candles down the middle, a setting and a glass at every other seat
    [['candle', 36, 50], ['candle', 64, 50], ['rose', 50, 40], ['rose', 50, 60], ['sprig', 43, 50], ['sprig', 57, 50], ['number', 50, 50]].forEach(a => place(...a));
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; place('plate', 50 + Math.cos(a) * 33, 50 + Math.sin(a) * 33); if (i % 2 === 0) place('glass', 50 + Math.cos(a + .25) * 27, 50 + Math.sin(a + .25) * 27); }
  });
  $('#cloths').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#cloths button').forEach(x => x.setAttribute('aria-checked', x === b));
    table.dataset.c = b.dataset.c; updateCount();
  });
  updateCount();

  /* ---------- reels + viewer ---------- */
  const reels = [
    { code: 'DbP18b_Mt_V', cover: 'reel-glasshouse', title: 'Glasshouse welcome', sub: 'Florals at the entrance' },
    { code: 'Dd4VrU4z_bo', cover: 'reel-marquee', title: 'A marquee under the lights', sub: 'Drapes, chandeliers, florals' },
    { code: 'DcLgyVazhxS', cover: 'reel-garden', title: 'The garden ceremony', sub: 'Chairs on the lawn' },
    { code: 'Df_pm1jRa3J', cover: 'reel-aisle', title: 'Florals along the aisle', sub: 'White blooms and drapes' },
    { code: 'Dgo8FPnOHTi', cover: 'reel-velvet', title: 'Velvet and red roses', sub: 'A bolder palette' },
    { code: 'DgzWVaFRUXt', cover: 'reel-candle', title: 'A candle-lit reception', sub: 'Warm and glowing' }
  ];
  const row = $('#reelRow');
  row.innerHTML = reels.map((r, i) => `<button class="reel reveal" data-reel="${i}" aria-label="Play reel: ${r.title}"><img src="${img(r.cover)}" alt="" loading="lazy"><span class="meta"><b>${r.title}</b><span>${r.sub}</span></span></button>`).join('');

  const modal = $('#modal'), box = $('#modalBox');
  let items = [], idx = 0, opener = null;
  function render() {
    const it = items[idx];
    box.innerHTML = it.type === 'img' ? `<img src="${img(it.src)}" alt="${it.cap}"><p>${it.cap}</p>` : `<iframe src="https://www.instagram.com/reel/${it.code}/embed/" title="${it.cap}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  }
  function openViewer(list, i, from) {
    items = list; idx = i; opener = from; render();
    modal.classList.toggle('single', list.length < 2);
    modal.hidden = false; document.body.classList.add('locked'); $('.close', modal).focus();
  }
  function closeViewer() {
    if (modal.hidden) return;
    modal.hidden = true; box.innerHTML = ''; document.body.classList.remove('locked');
    if (opener) opener.focus({ preventScroll: true });
  }
  const step = d => { idx = (idx + d + items.length) % items.length; render(); };
  row.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (b) openViewer(reels.map(r => ({ type: 'reel', code: r.code, cap: r.title })), +b.dataset.reel, b); });
  $('#mPrev').addEventListener('click', () => step(-1)); $('#mNext').addEventListener('click', () => step(1));
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeViewer(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeViewer(); setMenu(false); }
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowLeft') step(-1);
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowRight') step(1);
  });

  /* ---------- enquiry (opens WhatsApp with a ready message) ---------- */
  const pick = (box, attr) => { const b = $('[aria-checked="true"]', box); return b ? b.dataset[attr] : null; };
  ['#eWhere', '#eStyle', '#eNum'].forEach(sel => $(sel).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', $(sel)).forEach(x => x.setAttribute('aria-checked', x === b));
    if (sel === '#eNum') $('#eCall').href = `tel:+${b.dataset.n}`;
  }));
  const eDate = $('#eDate');
  const d0 = new Date(); eDate.min = `${d0.getFullYear()}-${String(d0.getMonth() + 1).padStart(2, '0')}-${String(d0.getDate()).padStart(2, '0')}`;
  const niceDate = v => new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  function buildMessage() {
    const lines = ['Hello The Green Petals!', "I'd like to talk about wedding decorations.", '', `Name: ${$('#eName').value.trim()}`, `Wedding date: ${niceDate(eDate.value)}`, `Location: ${pick($('#eWhere'), 'v')}`];
    const st = pick($('#eStyle'), 'v'); if (st) lines.push(`Style I love: ${st}`);
    const g = $('#eGuests').value; if (g) lines.push(`Guests: about ${g}`);
    if (placed.length) lines.push(`My table idea: ${$('#tableCount').textContent.replace('On your table: ', '').replace(/\.$/, '')} on a ${$('#cloths [aria-checked="true"]').textContent.toLowerCase()} cloth`);
    const n = $('#eNote').value.trim(); if (n) lines.push(`Note: ${n}`);
    lines.push('', 'Could you please let me know the next steps? Thank you!');
    return lines.join('\n');
  }
  $('#enqForm').addEventListener('submit', e => {
    e.preventDefault();
    const miss = [];
    if (!$('#eName').value.trim()) miss.push('your name');
    if (!eDate.value) miss.push('the wedding date'); else if (eDate.value < eDate.min) miss.push('a date from today onwards');
    if (!pick($('#eWhere'), 'v')) miss.push('the location');
    const err = $('#eErr');
    if (miss.length) { err.hidden = false; err.textContent = `Please add ${miss.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`; return; }
    err.hidden = true;
    window.open(`https://wa.me/${pick($('#eNum'), 'n')}?text=${encodeURIComponent(buildMessage())}`, '_blank', 'noopener');
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
})();
