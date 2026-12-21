let resetPhoto = () => {};
let index = -1, selected = 0, filter = 0, likes = [], start = null;
let tier = 1, plantTier = 0, returnScroll = 0, enteredFromCollection = false;
let photoZoom = false, toastTimer = 0;

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const types = [
  'Tümü', 'Romantik', 'Doğum günü', 'Kutlama', 'Teşekkür', 'Favoriler',
  'Saksı Çiçekleri', 'Mini Kaktüsler', 'Sukulentler', 'Buketler'
];
types.a = 'Salon Bitkileri';
types.b = 'Vazolu Çiçekler';

try { likes = JSON.parse(localStorage.mesFlowers || '[]'); } catch {}

const levels = ['Düşük', 'Orta', 'Yüksek'];
const stems = [3, 7, 15];

const careByCat = {
  '9': [
    ['Tazelik ömrü', '5 – 7 gün'],
    ['Su bakımı', '2 günde tazele'],
    ['Teslimat', 'Aynı gün seçki']
  ],
  '6': [
    ['Işık ihtiyacı', 'Aydınlık, dolaylı'],
    ['Sulama', 'Haftada 1 – 2 kez'],
    ['Ortam', 'İç mekân']
  ],
  '7': [
    ['Işık ihtiyacı', 'Bol gün ışığı'],
    ['Sulama', '2 – 3 haftada bir'],
    ['Bakım düzeyi', 'Çok kolay']
  ],
  '8': [
    ['Işık ihtiyacı', 'Parlak gün ışığı'],
    ['Sulama', '10 – 14 günde bir'],
    ['Bakım düzeyi', 'Çok kolay']
  ],
  'a': [
    ['Işık ihtiyacı', 'Aydınlık / yarı gölge'],
    ['Sulama', 'Toprak kurudukça'],
    ['Ortam', 'Salon & ofis']
  ],
  'b': [
    ['Tazelik ömrü', '5 – 7 gün'],
    ['Su bakımı', '2 günde tazele'],
    ['Sunum', 'Vazosuyla hazır']
  ]
};

const iconPot = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1.6 9.2A2 2 0 0 1 15.4 21H8.6a2 2 0 0 1-2-1.8L5 10Z"/><path d="M4 7h16v3H4z"/></svg>';
const iconRibbon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11c-2.5-4-7-4.5-7-1.5S9 12 12 11Zm0 0c2.5-4 7-4.5 7-1.5S15 12 12 11Z"/><path d="M12 11v9M12 11l-4 8M12 11l4 8"/></svg>';
const iconGift = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13"/><path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8Zm0 0h3.5a2.5 2.5 0 1 0 0-5C13 3 12 8 12 8Z"/></svg>';

function slugify(text) {
  const tr = { ç:'c', Ç:'c', ğ:'g', Ğ:'g', ı:'i', İ:'i', ö:'o', Ö:'o', ş:'s', Ş:'s', ü:'u', Ü:'u' };
  return text
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, ch => tr[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const ids = products.map((p, k) => {
  if (k < 20) return 'buket/' + sourcesNames[k].split('/').pop().split('.')[0];
  return 'urun/' + String(k + 1).padStart(2, '0') + '-' + slugify(p[0]);
});

function primaryCat(k) {
  return k < 20 ? '9' : products[k][3][0];
}

function primaryCatName(k) {
  return types[primaryCat(k)];
}

function pic(k, lazy = false) {
  const attrs = lazy ? ' loading="lazy" decoding="async"' : ' decoding="async"';
  return '<div class="photo"><img draggable="false"' + attrs + ' alt="' + products[k][0] + '" src="' + sources[k] + '"></div>';
}

/* Smart Luminance-Safe Botanical Ink (Fixes pale grey text on white flowers!) */
function hexToRgb(h) {
  const clean = h.replace('#', '');
  return [parseInt(clean.slice(0, 2), 16) / 255, parseInt(clean.slice(2, 4), 16) / 255, parseInt(clean.slice(4, 6), 16) / 255];
}
function rgbToHsl(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h * 360, s, l];
}
function hslCss(h, s, l) {
  return 'hsl(' + Math.round(h) + ' ' + Math.round(s * 100) + '% ' + Math.round(l * 100) + '%)';
}
function computeDetailPalette(bgHex, flowerHex) {
  const [fh, fs, fl] = rgbToHsl(...hexToRgb(flowerHex));
  const [bh, bs] = rgbToHsl(...hexToRgb(bgHex));
  const isPaleFlower = fl > 0.72 || fs < 0.14;
  const hue = isPaleFlower ? (bs > 0.08 ? bh : 145) : fh;
  const sat = isPaleFlower ? Math.max(0.24, Math.min(0.42, bs * 1.45)) : Math.max(0.34, Math.min(0.56, fs * 0.72));
  const inkL = (hue >= 38 && hue <= 72) ? 0.18 : 0.19;
  const mutedL = (hue >= 38 && hue <= 72) ? 0.34 : 0.37;
  return {
    ink: hslCss(hue, sat, inkL),
    muted: hslCss(hue, Math.max(0.16, sat * 0.72), mutedL)
  };
}

function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

function reveal() { intro.classList.add('done'); }
intro.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } };
setTimeout(reveal, 1650);

if (typeof STORE !== 'undefined' && STORE.deliveryNote) {
  storeMeta.textContent = STORE.deliveryNote + (STORE.hours ? ' · ' + STORE.hours : '');
}

const buttons = products.map((p, k) => {
  const el = document.createElement('button');
  el.title = p[0];
  el.setAttribute('aria-label', p[0]);
  el.innerHTML = pic(k, k > 12);
  el.onclick = () => go(k);
  rail.append(el);
  return el;
});

const petals = Array.from({ length: 26 }, (_, k) => {
  const el = document.createElement('div');
  const depthClass = k < 9 ? 'depth-back' : k < 19 ? 'depth-mid' : 'depth-front';
  el.className = 'leafFlight ' + depthClass;
  el.setAttribute('aria-hidden', 'true');
  hero.append(el);
  return el;
});

const heroBokehSpecs = [
  { back: true,  x: 41, y: 17, sz: 46, blur: 5.2, op: 0.36, leaf: true,  dur: 12, del: -2, dx: 14, dy: -18, r0: -26, r1: 6,   r2: 22 },
  { back: true,  x: 84, y: 24, sz: 58, blur: 6.8, op: 0.40, leaf: false, dur: 14, del: -6, dx: -16, dy: 20, r0: 18,  r1: -10, r2: 30 },
  { back: true,  x: 47, y: 66, sz: 42, blur: 4.8, op: 0.34, leaf: true,  dur: 11, del: -4, dx: 12, dy: 16,  r0: 32,  r1: 8,   r2: -14 },
  { back: true,  x: 79, y: 65, sz: 52, blur: 5.8, op: 0.36, leaf: false, dur: 13, del: -8, dx: -14, dy: -16, r0: -18, r1: 14, r2: -6 },
  { back: true,  x: 29, y: 15, sz: 36, blur: 6.2, op: 0.26, leaf: false, dur: 15, del: -5, dx: 10, dy: 14,  r0: 12,  r1: -16, r2: 20 },
  { back: false, x: 43, y: 44, sz: 64, blur: 7.8, op: 0.44, leaf: false, dur: 13, del: -3, dx: 18, dy: -22, r0: -22, r1: 10,  r2: 28 },
  { back: false, x: 88, y: 47, sz: 74, blur: 8.8, op: 0.42, leaf: true,  dur: 16, del: -9, dx: -18, dy: 18, r0: 24,  r1: -8,  r2: -24 },
  { back: false, x: 54, y: 19, sz: 42, blur: 5.4, op: 0.38, leaf: false, dur: 10, del: -1, dx: 14, dy: 15,  r0: -12, r1: 18,  r2: 4 },
  { back: false, x: 72, y: 73, sz: 60, blur: 7.2, op: 0.40, leaf: false, dur: 14, del: -7, dx: -15, dy: -18, r0: 28, r1: -6,  r2: 16 }
];

const stageBokehSpecs = [
  { back: true,  x: 11, y: 22, sz: 46, blur: 5.2, op: 0.36, leaf: true,  dur: 12, del: -3, dx: 12, dy: -16, r0: -24, r1: 8,  r2: 20 },
  { back: true,  x: 82, y: 19, sz: 52, blur: 6.0, op: 0.38, leaf: false, dur: 14, del: -7, dx: -14, dy: 18, r0: 20,  r1: -8, r2: 26 },
  { back: true,  x: 15, y: 72, sz: 44, blur: 5.6, op: 0.34, leaf: false, dur: 13, del: -5, dx: 14, dy: 14,  r0: 14,  r1: -12, r2: 18 },
  { back: false, x: 85, y: 63, sz: 66, blur: 8.2, op: 0.44, leaf: false, dur: 15, del: -2, dx: -16, dy: -18, r0: -18, r1: 12, r2: -10 },
  { back: false, x: 7,  y: 49, sz: 58, blur: 7.6, op: 0.40, leaf: true,  dur: 14, del: -8, dx: 15, dy: -14, r0: 26,  r1: -6, r2: -22 },
  { back: false, x: 73, y: 13, sz: 38, blur: 4.8, op: 0.35, leaf: false, dur: 11, del: -4, dx: -10, dy: 15, r0: -14, r1: 16, r2: 6 }
];

const bokehRegistry = new WeakMap();
function floralPaletteFor(k) {
  const mixed = { 16: ['#f4acbe', '#b59ada', '#ffcc6a'], 94: ['#e52c67', '#ff7625', '#ffc928'] };
  const raw = products[k][4];
  const [h, s, l] = rgbToHsl(...hexToRgb(raw));
  const isFoliageOnly = (h >= 62 && h <= 165 && l < 0.72) || [24, 25, 26, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 54, 55, 68, 69, 70, 71, 72, 74, 76, 78, 79, 81, 82, 83, 85, 86, 87, 88, 89, 90].includes(k);
  const isWhiteFlower = l > 0.85 || (s < 0.14 && l > 0.74);
  const bloomCols = mixed[k] || (isWhiteFlower ? ['#f6f2e4', '#e8eadc', '#efe9d8'] : [raw]);
  const leafCol = isFoliageOnly ? (l > 0.72 ? '#7d9870' : raw) : (isWhiteFlower ? '#738f68' : '#4f7344');
  return { bloomCols, leafCol, isFoliageOnly };
}

function updateBokeh(host, k, specs) {
  if (!host) return;
  let nodes = bokehRegistry.get(host);
  if (!nodes) {
    const backLayer = document.createElement('div');
    backLayer.className = 'bokehLayer back';
    backLayer.setAttribute('aria-hidden', 'true');
    const frontLayer = document.createElement('div');
    frontLayer.className = 'bokehLayer';
    frontLayer.setAttribute('aria-hidden', 'true');
    nodes = specs.map((sp, i) => {
      const el = document.createElement('div');
      el.className = 'bokehLeaf' + (i % 3 === 1 ? ' is-wide' : '');
      el.style.setProperty('--x', sp.x + '%');
      el.style.setProperty('--y', sp.y + '%');
      el.style.setProperty('--sz', sp.sz + 'px');
      el.style.setProperty('--blur', sp.blur + 'px');
      el.style.setProperty('--op', String(sp.op));
      el.style.setProperty('--dur', sp.dur + 's');
      el.style.setProperty('--del', sp.del + 's');
      el.style.setProperty('--dx', sp.dx + 'px');
      el.style.setProperty('--dy', sp.dy + 'px');
      el.style.setProperty('--r0', sp.r0 + 'deg');
      el.style.setProperty('--r1', sp.r1 + 'deg');
      el.style.setProperty('--r2', sp.r2 + 'deg');
      (sp.back ? backLayer : frontLayer).append(el);
      return { el, sp };
    });
    host.append(backLayer, frontLayer);
    bokehRegistry.set(host, nodes);
  }
  const { bloomCols, leafCol, isFoliageOnly } = floralPaletteFor(k);
  nodes.forEach(({ el, sp }, i) => {
    const asLeaf = isFoliageOnly ? (i % 4 !== 0) : sp.leaf;
    el.classList.toggle('is-leaf', asLeaf);
    el.style.setProperty('--bloom', bloomCols[i % bloomCols.length]);
    el.style.setProperty('--leaf-col', leafCol);
  });
}

function go(n) {
  const next = (n + products.length) % products.length;
  const dir = n > index ? 1 : -1;
  const old = stage.lastElementChild;
  if (index === next) return;
  index = next;

  hero.classList.toggle('potted', index >= 20);
  hero.classList.toggle('sq-asset', index >= 56);

  const catIdx = ['9', '6', '7', '8', 'a', 'b'].indexOf(primaryCat(index));
  document.querySelectorAll('nav button, #mobileTypes button').forEach((b, k) => {
    b.classList.toggle('current', k % 6 === catIdx);
  });
  const tab = document.querySelector('#mobileTypes .current');
  if (tab) {
    mobileTypes.scrollTo({
      left: tab.offsetLeft - mobileTypes.clientWidth / 2 + tab.offsetWidth / 2,
      behavior: reduced ? 'instant' : 'smooth'
    });
  }

  const [name, desc, bg, cat] = products[index];
  const words = name.split(' ');
  nameEl.innerHTML = words.shift() + (words.length ? ' <i>' + words.join(' ') + '</i>' : '');
  label.textContent = index < 20 ? (types[cat[0]] || 'Buketler') : primaryCatName(index);
  if (index === 2) {
    heroBadge.textContent = '360° Stüdyo';
    heroBadge.hidden = false;
  } else if (index < 20) {
    heroBadge.textContent = '3 dolgunluk';
    heroBadge.hidden = false;
  } else {
    heroBadge.hidden = true;
  }
  description.textContent = desc;
  hero.style.setProperty('--paper', '#' + bg);
  updateBokeh(hero, index, heroBokehSpecs);
  document.querySelectorAll('.haze').forEach(el => { el.innerHTML = pic(index); });
  buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === index)));

  const active = buttons[index];
  rail.scrollTo({
    left: active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2,
    behavior: old && !reduced ? 'smooth' : 'instant'
  });

  counter.textContent = String(index + 1).padStart(2, '0');
  progress.style.width = ((index + 1) * 100 / products.length) + '%';
  refreshHeart();

  const fresh = document.createElement('div');
  fresh.className = 'product';
  fresh.setAttribute('role', 'button');
  fresh.setAttribute('aria-label', name + ' detayını aç');
  fresh.onclick = () => visit(index);
  fresh.innerHTML = pic(index);
  stage.replaceChildren(...(old ? [old, fresh] : [fresh]));

  if (!old || reduced) { old?.remove(); return; }
  old.getAnimations().forEach(a => a.cancel());
  const pose = (x, angle, blur, opacity) => ({
    transform: 'translate3d(' + dir * x + '%,0,0) rotate(' + dir * angle + 'deg)',
    filter: 'blur(' + blur + 'px)',
    opacity
  });
  const exit = old.animate([pose(0, 0, 0, 1), pose(-78, -9, 4, 0)], {
    duration: 240, easing: 'cubic-bezier(.55,0,.9,.42)', fill: 'forwards'
  });
  exit.onfinish = () => old.remove();
  fresh.animate([
    { ...pose(88, 8, 5, 0), offset: 0, easing: 'cubic-bezier(.23,.58,.33,1)' },
    { ...pose(-1.2, -0.8, 0, 1), offset: 0.82 },
    pose(0, 0, 0, 1)
  ], { delay: 68, duration: 390, fill: 'backwards' });
  copy.animate([{ translate: 22 * dir + 'px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], {
    duration: 320, easing: 'ease-out'
  });
  gust(next, dir);
}

function gust(next, dir, target = hero) {
  const { bloomCols, leafCol, isFoliageOnly } = floralPaletteFor(next);
  petals.forEach((el, k) => {
    if (el.parentElement !== target) target.append(el);
    el.getAnimations().forEach(a => a.cancel());

    const isBack = k < 9, isFront = k >= 19;
    const asLeaf = isFoliageOnly ? (k % 5 !== 0) : (k % 3 === 0);
    el.classList.toggle('is-leaf', asLeaf);
    el.classList.toggle('is-wide', !asLeaf && k % 2 === 1);
    el.style.setProperty('--bloom', bloomCols[k % bloomCols.length]);
    el.style.setProperty('--leaf-col', leafCol);

    const blurPx = isFront
      ? (5.5 + ((k * 13) % 40) / 10)
      : isBack
        ? (3.8 + ((k * 11) % 26) / 10)
        : (1.5 + ((k * 7) % 18) / 10);
    el.style.setProperty('--blur', blurPx.toFixed(1) + 'px');

    const wave = k >= 14 ? 1 : 0;
    const phase = k * 2.35;
    const scale = isFront
      ? 0.92 + 0.52 * ((k * 17) % 23) / 23
      : isBack
        ? 0.36 + 0.28 * ((k * 19) % 29) / 29
        : 0.56 + 0.42 * ((k * 13) % 27) / 27;
    const peakOp = isFront ? 0.72 : isBack ? 0.58 : 0.80;

    el.style.top = (28 + wave * 14 + 19 * Math.sin(phase)) + '%';
    const frames = Array.from({ length: 17 }, (_, j) => {
      const t = j / 16;
      const angle = phase * 57 + dir * t * (215 + 88 * Math.cos(phase));
      const flutter = Math.sin(t * 8.5 + phase);
      const speed = isFront ? 156 : isBack ? 122 : 138;
      const x = (0.5 - t) * dir * speed;
      const y = (wave ? -1 : 1) * 12 * Math.sin(5.0 * t + 0.65) + flutter * (3 + scale * 7.5) + (t - 0.5) * 8;
      return {
        offset: t,
        opacity: Math.min(peakOp, t * 5.2, (1 - t) * 5.2),
        transform: 'translate3d(' + x + 'vw,' + y + 'vh,0) rotate(' + angle + 'deg) rotateY(' + (flutter * 68) + 'deg) scale(' + scale + ')'
      };
    });
    el.animate(frames, {
      duration: (isFront ? 560 : 660) + (k * 53) % 290,
      delay: wave * 130 + (k * 29) % 125,
      easing: 'cubic-bezier(.24,.32,.64,.95)'
    });
  });
}

function refreshHeart() {
  const yes = likes.includes(index);
  heart.textContent = yes ? '♥' : '♡';
  heart.classList.toggle('loved', yes);
  heart.setAttribute('aria-label', yes ? 'Favoriden çıkar' : 'Favoriye ekle');
  favs.textContent = (likes.length ? '♥ ' : '♡ ') + likes.length;
}

function toggle(k) {
  const added = !likes.includes(k);
  likes = added ? [...likes, k] : likes.filter(i => i !== k);
  try { localStorage.mesFlowers = JSON.stringify(likes); } catch {}
  refreshHeart();
  render();
  if (!detail.hidden && k === selected) detailHeart();
  showToast(added ? products[k][0] + ' favorilere eklendi' : products[k][0] + ' favorilerden çıkarıldı');
}

function setCategory(k) {
  filter = isNaN(+k) ? k : +k;
  render();
}

function render() {
  const catFilters = [0, 9, 6, 7, 8, 'a', 'b'];
  const moodFilters = [1, 2, 3, 4, 5];
  const makeBtn = k => {
    const labelText = k === 5 && likes.length ? types[k] + ' (' + likes.length + ')' : types[k];
    return '<button type="button" class="' + (filter === k ? 'active' : '') + '" onclick="setCategory(\'' + k + '\')">' + labelText + '</button>';
  };
  filters.innerHTML = catFilters.map(makeBtn).join('') + '<span class="sep" aria-hidden="true"></span>' + moodFilters.map(makeBtn).join('');

  const query = q.value.trim().toLocaleLowerCase('tr');
  clearSearch.hidden = !query;

  let shown = 0;
  const html = products.map(([n, d, b, c], k) => {
    const matchesCat = filter === 0 || (filter === 9 && k < 20) || (filter === 5 && likes.includes(k)) || c.includes(String(filter));
    const catLabel = primaryCatName(k);
    const matchesSearch = !query || (n + ' ' + d + ' ' + catLabel).toLocaleLowerCase('tr').includes(query);
    if (!matchesCat || !matchesSearch) return '';
    shown++;
    const loved = likes.includes(k);
    const badge = k === 2 ? '<span class="tileTag">360° İncele</span>' : (k < 20 ? '<span class="tileTag">3 boy</span>' : '');
    const tileClass = k >= 56 ? 'tile sq' : 'tile';
    return '<article>' +
      '<button type="button" class="' + tileClass + '" style="background:#' + b + '" onclick="visit(' + k + ')" aria-label="' + n + ' detayını aç">' +
        pic(k, true) + badge +
      '</button>' +
      '<button type="button" aria-label="' + n + (loved ? ' favoriden çıkar' : ' favoriye ekle') + '" class="like' + (loved ? ' loved' : '') + '" onclick="toggle(' + k + ')">' + (loved ? '♥' : '♡') + '</button>' +
      '<div class="cardMeta"><h3 onclick="visit(' + k + ')">' + n + '</h3></div>' +
      '<div class="cardCat">' + catLabel + '</div>' +
      '<div class="cardActions"><button type="button" class="under" onclick="visit(' + k + ')">İncele →</button></div>' +
    '</article>';
  }).join('');

  resultCount.textContent = shown === products.length ? '100 tasarım' : shown + ' sonuç';
  grid.innerHTML = html || '<div class="emptyState"><p>' + (filter === 5 ? 'Henüz favori eklemedin. Beğendiğin tasarımları kalp simgesiyle kaydedebilirsin.' : 'Aradığın kriterlere uygun bir tasarım bulunamadı.') + '</p><button type="button" class="pill" onclick="browse(0)">Tüm koleksiyonu göster</button></div>';
}

function browse(k) {
  q.value = '';
  filter = k;
  render();
  catalog.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
}

clearSearch.onclick = () => { q.value = ''; q.focus(); render(); };
q.oninput = render;

/* Unified Detail Studio & Fixed Deep-Link Routing */
function detailHeart() {
  const yes = likes.includes(selected);
  dlove.textContent = yes ? '♥' : '♡';
  dlove.classList.toggle('loved', yes);
  dlove.setAttribute('aria-label', yes ? 'Favoriden çıkar' : 'Favoriye ekle');
}

function setPhotoZoom(flag) {
  photoZoom = flag;
  showcase.classList.toggle('photo-zoomed', flag);
  closer.textContent = flag ? '−' : '+';
  closer.setAttribute('aria-label', flag ? 'Uzaklaştır' : 'Yakınlaştır');
  if (selected >= 20 || (typeof isPhotoMode === 'function' && isPhotoMode())) {
    spin.hidden = !flag;
  }
}

function visit(k, replace = false) {
  const sameView = !detail.hidden;
  if (sameView && !reduced && k !== selected) {
    gust(k, (k - selected + products.length) % products.length === 1 ? 1 : -1, showcase);
  }
  if (!sameView) {
    returnScroll = window.scrollY;
    enteredFromCollection = true;
  }
  history[replace ? 'replaceState' : 'pushState']({ fromCollection: enteredFromCollection }, '', '#' + ids[k]);
  showRoute();
}

function leaveDetail() {
  if (enteredFromCollection) {
    enteredFromCollection = false;
    history.back();
  } else {
    history.replaceState(null, '', location.href.split('#')[0]);
    showRoute();
    catalog.scrollIntoView({ behavior: 'instant' });
  }
}

function renderDetailOptions(k) {
  tiers.replaceChildren();
  const isBouquet = k < 20;
  if (isBouquet) {
    tierHeading.textContent = 'Buket dolgunluğu';
    levels.forEach((n, j) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<img alt="" src="' + variants[k][j] + '"><strong>' + n + '</strong><span>' + stems[j] + ' dal</span>';
      btn.onclick = () => choose(j);
      tiers.append(btn);
    });
    choose(1);
  } else {
    tierHeading.textContent = 'Sunum seçeneği';
    const isVase = primaryCat(k) === 'b';
    const pres = [
      [isVase ? 'Vazosuyla' : 'Saksısıyla', 'Standart sunum', iconPot],
      ['Kurdeleli', 'Saten kurdele & kart', iconRibbon],
      ['Hediye Paketi', 'Özel kâğıt & kurdele', iconGift]
    ];
    pres.forEach(([title, sub, svg], j) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<div class="tierIcon" aria-hidden="true">' + svg + '</div><strong>' + title + '</strong><span>' + sub + '</span>';
      btn.onclick = () => choosePlantTier(j);
      tiers.append(btn);
    });
    choosePlantTier(0);
  }

  const care = careByCat[primaryCat(k)] || careByCat['6'];
  careGrid.innerHTML = care.map(([lbl, val]) => '<div class="careItem"><span>' + lbl + '</span><strong>' + val + '</strong></div>').join('');
}

function choosePlantTier(j) {
  plantTier = j;
  Array.from(tiers.children).forEach((b, t) => b.setAttribute('aria-pressed', String(t === j)));
  const isVase = primaryCat(selected) === 'b';
  const labels = [
    [isVase ? 'Vazosuyla' : 'Saksısıyla', isVase ? 'Seramik vazosuyla doğrudan teslimata hazır.' : 'Dekoratif saksısıyla özenle hazırlanır.'],
    ['Kurdeleli', 'Seçili tasarıma uyumlu saten kurdele ve tebrik kartı eklenir.'],
    ['Hediye Paketi', 'Özel butik ambalaj, saten kurdele ve kişisel not kartıyla sunulur.']
  ];
  summary.textContent = labels[j][0];
  countBadge.textContent = primaryCatName(selected);
  contents.textContent = labels[j][1];
}

function showRoute() {
  const hash = location.hash.slice(1);
  const k = ids.indexOf(hash);
  if (order.open) order.close();

  detail.hidden = k < 0;
  document.body.classList.toggle('viewing', k >= 0);

  if (k < 0) {
    document.title = 'Florist Bey · Çiçek ve Bitki Koleksiyonu';
    enteredFromCollection = false;
    scrollTo(0, returnScroll);
    return;
  }

  reveal();
  enteredFromCollection = Boolean(history.state && history.state.fromCollection);
  selected = k;
  scrollTo(0, 0);
  tier = 1;
  plantTier = 0;

  const [name, desc, color, , flowerHex] = products[k];
  const pal = computeDetailPalette(color, flowerHex);
  document.title = name + ' · Florist Bey';
  detail.style.setProperty('--tint', '#' + color);
  detail.style.setProperty('--d-ink', pal.ink);
  detail.style.setProperty('--d-muted', pal.muted);
  showcase.classList.toggle('sq-asset', k >= 56);
  updateBokeh(showcase, k, stageBokehSpecs);
  if (k === 2) updateBokeh(viewer, 2, stageBokehSpecs);

  dname.textContent = name;
  dcopy.textContent = desc;
  serial.textContent = primaryCatName(k) + ' · ' + String(k + 1).padStart(2, '0');

  if (k === 2) {
    fineNote.textContent = 'Ön açı vitrin görselidir. Diğer yedi açı 360° inceleme için hazırlanmıştır. Dal sayısına yeşillikler dahil değildir.';
  } else if (k < 20) {
    fineNote.textContent = 'Fotoğraflar ve stilize 3D önizleme temsilidir. Dal sayısına yeşillikler dahil değildir.';
  } else {
    fineNote.textContent = 'Görseller temsili sunumdur. Mevsim ve stok durumuna göre saksı/vazo formunda küçük farklılıklar olabilir.';
  }

  const prevIdx = (k + products.length - 1) % products.length;
  const nextIdx = (k + 1) % products.length;
  prevRel.textContent = '← ' + products[prevIdx][0];
  nextRel.textContent = products[nextIdx][0] + ' →';

  turnIndex = 0;
  closeUp = false;
  setPhotoZoom(false);
  resetPhoto();
  detailHeart();

  if (k >= 20) {
    viewer.hidden = true;
    bloom3d.hidden = true;
    mode.hidden = true;
    bundle.hidden = false;
    closer.hidden = false;
    spin.hidden = true;
    hint3d.hidden = false;
    hint3d.textContent = 'Yakınlaştırmak için görsele tıkla';
    const img = new Image();
    img.src = sources[k];
    img.alt = name;
    bundle.replaceChildren(img);
    if (!reduced) img.animate([{ opacity: 0.25, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 240 });
  }

  renderDetailOptions(k);
}

function choose(j) {
  tier = j;
  Array.from(tiers.children).forEach((b, t) => b.setAttribute('aria-pressed', String(t === j)));
  const img = new Image();
  img.src = variants[selected][j];
  img.alt = products[selected][0] + ' · ' + stems[j] + ' dal';
  bundle.replaceChildren(img);
  if (!updateLily(selected, j)) {
    updateModel(selected, j);
    if (isPhotoMode()) {
      bundle.hidden = false;
      closer.hidden = false;
      spin.hidden = !photoZoom;
      hint3d.hidden = false;
      hint3d.textContent = 'Yakınlaştırmak için görsele tıkla';
    }
  }
  if (!reduced) img.animate([{ opacity: 0.25, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 240 });
  countBadge.textContent = summary.textContent = levels[j] + ' · ' + stems[j] + ' dal';
  contents.textContent = stems[j] + ' dal ana çiçek, buket kâğıdı ve saten kurdele.';
}

bundle.onclick = () => {
  if (selected === 2) return;
  if (selected < 20 && !isPhotoMode()) return;
  setPhotoZoom(!photoZoom);
};

async function copyCurrentLink() {
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Ürün bağlantısı kopyalandı');
  } catch {
    showToast('Bağlantıyı adres çubuğundan kopyalayabilirsin');
  }
}

/* Order Concierge & WhatsApp Integration */
function buildWhatsAppUrl(text) {
  const phone = (typeof STORE !== 'undefined' && STORE.whatsapp) ? STORE.whatsapp.replace(/\D/g, '') : '';
  const enc = encodeURIComponent(text);
  return phone ? 'https://wa.me/' + phone + '?text=' + enc : 'https://api.whatsapp.com/send?text=' + enc;
}

function currentSelectionLabel(k) {
  if (k < 20) return levels[tier] + ' · ' + stems[tier] + ' dal';
  const isVase = primaryCat(k) === 'b';
  return [isVase ? 'Vazosuyla' : 'Saksısıyla', 'Kurdeleli', 'Hediye Paketi'][plantTier];
}

function buildRequestText(k, optVal, noteVal, reqVal) {
  const name = products[k][0];
  const isBouquet = k < 20;
  return 'Merhaba, Florist Bey koleksiyonundan ' + name + (isBouquet ? ' buketi' : '') +
    ' için fiyat ve uygunluk bilgisi alabilir miyim?\n' +
    (isBouquet ? 'Dolgunluk: ' : 'Sunum: ') + optVal +
    (noteVal ? '\nKart mesajı: ' + noteVal : '') +
    (reqVal ? '\nÖzel istek: ' + reqVal : '');
}

function openWhatsAppItem() {
  const msg = buildRequestText(selected, currentSelectionLabel(selected), '', '');
  window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
}

function openWhatsAppGeneral() {
  const msg = 'Merhaba, Florist Bey çiçek ve bitki koleksiyonu hakkında bilgi alabilir miyim?';
  window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
}

function customize(k) {
  selected = k;
  const isBouquet = k < 20;
  optionLabel.textContent = isBouquet ? 'Buket dolgunluğu' : 'Hediye sunumu';
  const opts = isBouquet
    ? levels.map((n, j) => n + ' · ' + stems[j] + ' dal')
    : [primaryCat(k) === 'b' ? 'Vazosuyla' : 'Saksısıyla', 'Kurdeleli', 'Hediye Paketi'];
  size.innerHTML = opts.map(s => '<option>' + s + '</option>').join('');
  size.selectedIndex = isBouquet ? tier : plantTier;
  orderName.textContent = products[k][0];
  orderCat.textContent = primaryCatName(k);
  syncTier();
  order.showModal();
  order.scrollTop = 0;
  if (document.activeElement && order.contains(document.activeElement)) document.activeElement.blur();
}

function syncTier() {
  if (selected < 20) {
    if (!detail.hidden) choose(size.selectedIndex);
    else tier = size.selectedIndex;
    portrait.innerHTML = '<img alt="" src="' + variants[selected][tier] + '">';
  } else {
    if (!detail.hidden) choosePlantTier(size.selectedIndex);
    else plantTier = size.selectedIndex;
    portrait.innerHTML = '<img alt="" src="' + sources[selected] + '">';
  }
  noteCount.textContent = note.value.length + ' / 200';
  compose();
}

function compose() {
  message.value = buildRequestText(selected, size.value, note.value.trim(), requestEl.value.trim());
  sendBtn.textContent = 'Metni kopyala';
}

function addChip(txt) {
  const cur = requestEl.value.trim();
  if (cur.toLocaleLowerCase('tr').includes(txt.toLocaleLowerCase('tr'))) return;
  requestEl.value = cur ? cur + ', ' + txt : txt;
  compose();
}

function sendWhatsAppFromDialog() {
  window.open(buildWhatsAppUrl(message.value), '_blank', 'noopener');
}

async function copyRequest() {
  try {
    await navigator.clipboard.writeText(message.value);
    sendBtn.textContent = 'Kopyalandı ✓';
    showToast('Talep metni panoya kopyalandı');
  } catch {
    message.select();
    sendBtn.textContent = 'Metni seçtim, kopyala';
  }
}

order.oninput = syncTier;
order.onclick = e => { if (e.target === order) order.close(); };

/* Touch & Keyboard Navigation */
hero.ontouchstart = e => { start = rail.contains(e.target) ? null : e.touches[0]; };
hero.ontouchend = e => {
  if (!start) return;
  const dx = start.clientX - e.changedTouches[0].clientX;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(start.clientY - e.changedTouches[0].clientY)) {
    go(index + Math.sign(dx));
  }
};

addEventListener('keydown', e => {
  if (order.open || document.activeElement === q) return;
  if (!detail.hidden) {
    if (e.key === 'Escape') leaveDetail();
    return;
  }
  if (e.key === 'ArrowRight') go(index + 1);
  if (e.key === 'ArrowLeft') go(index - 1);
});

rail.addEventListener('wheel', e => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
    ((e.deltaY > 0 && rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 2) ||
      (e.deltaY < 0 && rail.scrollLeft > 0))) {
    e.preventDefault();
    rail.scrollLeft += e.deltaY;
  }
}, { passive: false });

addEventListener('popstate', showRoute);

/* Beyaz Lilyum 8-Angle WebGL 360° Studio */
const lilyFrames = [
  ["lily/3-45.webp", "lily/3-90.webp", "lily/3-135.webp", "lily/3-180.webp", "lily/3-225.webp", "lily/3-270.webp", "lily/3-315.webp"],
  ["lily/7-45.webp", "lily/7-90.webp", "lily/7-135.webp", "lily/7-180.webp", "lily/7-225.webp", "lily/7-270.webp", "lily/7-315.webp"],
  ["lily/15-45.webp", "lily/15-90.webp", "lily/15-135.webp", "lily/15-180.webp", "lily/15-225.webp", "lily/15-270.webp", "lily/15-315.webp"]
];
const viewer = document.createElement('div');
viewer.id = 'lilyStudio';
viewer.hidden = true;
viewer.innerHTML = '<div id="lilyDrag" tabindex="0" role="slider" aria-label="Beyaz Lilyum dönüş açısı" aria-valuemin="0" aria-valuemax="359"></div><div id="lilyControls"><button type="button" id="lilyPrev" aria-label="Sola çevir">←</button><button type="button" id="lilyReset" aria-label="Ön görünüme dön"></button><button type="button" id="lilyNext" aria-label="Sağa çevir">→</button></div><button type="button" id="lilyZoom" aria-label="Yakınlaştır">+</button><div id="lilyTag">360° · Sürükle</div>';
showcase.append(viewer);

const dragZone = viewer.querySelector('#lilyDrag');
const resetAngle = viewer.querySelector('#lilyReset');
const zoomButton = viewer.querySelector('#lilyZoom');

const lilyProfiles=[[{"aspect":1.0225988700564972,"profile":[[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[-0.1511,0.1257],[-0.1398,0.137],[-0.1314,0.1455],[-0.0184,0.2585],[-0.0184,0.2585],[-0.0184,0.2585],[-0.0184,0.2585],[-0.0184,0.2585],[-0.0184,0.2556],[-0.0198,0.2542],[-0.0198,0.2514],[-0.0212,0.25],[-0.0226,0.2486],[-0.0226,0.2458],[-0.0184,0.25],[-0.0071,0.2585],[-0.0056,0.2712],[-0.0085,0.2853],[-0.0127,0.298],[-0.0169,0.3023],[-0.0184,0.3037],[-0.0184,0.3037],[-0.0184,0.3037],[-0.0198,0.3023],[-0.0226,0.2966],[-0.0226,0.2881],[-0.0226,0.2825],[-0.0226,0.274],[-0.024,0.2669],[-0.0226,0.2599],[-0.024,0.2556],[-0.024,0.2472],[-0.0226,0.2401],[-0.0226,0.2345],[-0.0212,0.2274],[-0.0198,0.2203],[-0.0198,0.2147],[-0.0184,0.2076],[-0.0184,0.202],[-0.0169,0.1977],[-0.0169,0.1921],[-0.0169,0.1864],[-0.0169,0.1808],[-0.0155,0.1737],[-0.0169,0.1667],[-0.0184,0.1568],[-0.0184,0.1511],[-0.0184,0.1427],[-0.024,0.1398],[-0.0184,0.1455],[-0.0184,0.1455],[-0.0184,0.1455],[-0.0184,0.1455],[-0.0184,0.1455],[-0.0184,0.1427],[-0.0184,0.1398],[-0.0198,0.1356],[-0.0198,0.1299],[-0.0198,0.1271],[-0.0254,0.096],[-0.0254,0.1017],[-0.0268,0.1031],[-0.0254,0.1073],[-0.0268,0.1088],[-0.0268,0.1116],[-0.0254,0.113],[-0.0254,0.113],[-0.0254,0.113],[-0.0254,0.113],[-0.024,0.1088],[-0.0226,0.096],[-0.0226,0.0876],[-0.0226,0.0763],[-0.0212,0.0494],[-0.0212,0.0523],[-0.0212,0.0523],[-0.0212,0.0551],[-0.0212,0.0551],[-0.0212,0.0551],[-0.0212,0.0551],[-0.0198,0.048],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198],[0,0.0198]]},{"aspect":0.843956043956044,"profile":[[0.0549,0.0154],[0.0593,0.0242],[-0.0637,0.1538],[-0.0604,0.1571],[-0.0571,0.1604],[0.0516,0.2692],[0.0516,0.2692],[0.0516,0.2692],[0.0516,0.2692],[0.0516,0.2692],[0.0505,0.2681],[0.0495,0.267],[0.0495,0.267],[0.0484,0.2659],[0.0473,0.2648],[0.0462,0.2637],[0.0451,0.2626],[0.0352,0.2703],[0.0275,0.2758],[0.0209,0.2846],[0.0165,0.2934],[0.011,0.2989],[0.0066,0.3033],[0.0022,0.3077],[0,0.3099],[-0.0011,0.3088],[-0.0033,0.3066],[-0.0055,0.3044],[-0.0088,0.3011],[-0.0088,0.2967],[-0.0088,0.2923],[-0.0088,0.2857],[-0.0077,0.2802],[-0.0066,0.2747],[-0.0066,0.2681],[-0.0055,0.2604],[-0.0033,0.2538],[-0.0022,0.2484],[-0.0011,0.2407],[0,0.2352],[0.0011,0.2275],[0.0011,0.2231],[0.0033,0.2165],[0.0033,0.2099],[0.0055,0.2033],[0.0055,0.1989],[0.0066,0.1912],[0.0077,0.1857],[0.0088,0.1802],[0.0099,0.1747],[0.0099,0.1681],[0.011,0.1626],[0.0121,0.1571],[0.0121,0.1505],[-0.0011,0.1571],[-0.0099,0.1571],[-0.0154,0.1538],[-0.0231,0.1484],[-0.0308,0.1407],[-0.0341,0.1374],[-0.0341,0.1374],[-0.0341,0.1374],[-0.0341,0.1374],[-0.0341,0.1374],[-0.0363,0.1352],[-0.0374,0.1319],[-0.0352,0.1253],[-0.0319,0.1154],[-0.0385,0.1132],[-0.0418,0.1121],[-0.044,0.1143],[-0.044,0.1165],[-0.0451,0.1176],[-0.0473,0.1198],[-0.0484,0.1209],[-0.0484,0.1209],[-0.0484,0.1209],[-0.0484,0.1209],[-0.0484,0.1209],[-0.0451,0.1176],[-0.044,0.1099],[-0.0451,0.0978],[-0.0429,0.0912],[-0.0396,0.0879],[-0.0044,0.0549],[-0.0033,0.056],[-0.0022,0.0571],[-0.0022,0.0593],[-0.0022,0.0593],[-0.0022,0.0615],[-0.0011,0.0626],[-0.0011,0.0648],[-0.0011,0.0648],[-0.0011,0.0648],[-0.0011,0.0648],[-0.0011,0.0648],[0,0.0571]]},{"aspect":0.8458149779735683,"profile":[[-0.0264,0.0154],[-0.0242,0.022],[0.0727,0.1211],[0.0771,0.1278],[0.0826,0.1333],[0.087,0.1399],[0.0903,0.1432],[0.0925,0.1454],[0.0925,0.1454],[0.0562,0.1817],[0.0474,0.1905],[0.0474,0.1905],[0.043,0.1905],[0.0419,0.1894],[0.0407,0.1883],[0.0385,0.1861],[0,0.2225],[-0.0011,0.2214],[-0.0077,0.2258],[-0.011,0.2247],[-0.0121,0.2236],[-0.0132,0.2225],[-0.0154,0.2203],[-0.0165,0.2192],[-0.0275,0.2258],[-0.0374,0.2335],[-0.043,0.2368],[-0.0463,0.2357],[-0.0474,0.2346],[-0.0496,0.2324],[-0.054,0.2346],[-0.0584,0.2346],[-0.0606,0.2346],[-0.0639,0.2335],[-0.0661,0.2313],[-0.0672,0.2302],[-0.0694,0.228],[-0.0705,0.2269],[-0.0705,0.2225],[-0.0716,0.2192],[-0.0694,0.2126],[-0.0275,0.1663],[-0.0352,0.1696],[-0.0385,0.1707],[-0.0419,0.1696],[-0.0441,0.1674],[-0.0463,0.1652],[-0.0485,0.163],[-0.0507,0.1608],[-0.0496,0.1553],[-0.0363,0.1377],[-0.0374,0.1366],[-0.0396,0.1344],[-0.0385,0.1289],[-0.0385,0.1244],[-0.0441,0.1256],[-0.0496,0.1244],[-0.054,0.1244],[-0.0573,0.1233],[-0.0606,0.12],[-0.0628,0.1178],[-0.0628,0.1178],[-0.0628,0.1178],[-0.0606,0.1156],[-0.0617,0.1167],[-0.0617,0.1189],[-0.0628,0.12],[-0.0628,0.12],[-0.0628,0.1222],[-0.0628,0.1222],[-0.0628,0.1222],[-0.0628,0.1244],[-0.0628,0.1244],[-0.0628,0.1244],[-0.0628,0.1244],[-0.0628,0.1244],[-0.0628,0.1244],[-0.0771,0.1101],[-0.076,0.109],[-0.0716,0.1068],[-0.0683,0.1035],[-0.0628,0.1024],[-0.0485,0.0881],[-0.0474,0.087],[-0.0441,0.0859],[-0.0121,0.0562],[-0.0121,0.0584],[-0.0121,0.0584],[-0.0121,0.0606],[-0.011,0.0617],[-0.011,0.0639],[-0.0121,0.065],[-0.011,0.0661],[-0.011,0.0661],[-0.011,0.0661],[-0.011,0.0661],[0.0011,0.0474]]},{"aspect":0.8533333333333334,"profile":[[-0.0267,0.0156],[0.0744,0.1256],[0.0744,0.1344],[0.0733,0.14],[0.1156,0.1889],[0.1133,0.1911],[0.1111,0.1933],[0.0867,0.2178],[0.0822,0.2222],[0.0811,0.2211],[0.0789,0.2189],[0.07,0.2233],[0.0667,0.2244],[0.0644,0.2222],[0.0633,0.2211],[0.0367,0.2433],[0.0333,0.2444],[0.0311,0.2422],[0.0289,0.24],[0.02,0.2467],[0.0178,0.2444],[0.0156,0.2422],[0.0144,0.2411],[0.0056,0.2456],[-0.0056,0.2522],[-0.0156,0.2578],[-0.0211,0.2589],[-0.0311,0.2644],[-0.0378,0.2689],[-0.0411,0.2678],[-0.0444,0.2667],[-0.0467,0.2644],[-0.0489,0.2622],[-0.0511,0.26],[-0.0544,0.2567],[-0.0556,0.2533],[-0.0544,0.2478],[-0.0456,0.2344],[-0.0456,0.23],[-0.0411,0.2211],[-0.0356,0.2111],[-0.0378,0.2089],[-0.0411,0.2056],[-0.0433,0.2033],[-0.0456,0.2011],[-0.0478,0.1967],[-0.0489,0.1933],[-0.0511,0.1911],[-0.0533,0.1867],[-0.0533,0.1822],[-0.05,0.1744],[-0.0489,0.1689],[-0.0467,0.16],[-0.0433,0.1522],[-0.0411,0.1456],[-0.0433,0.1411],[-0.0478,0.1411],[-0.05,0.1389],[-0.0544,0.1344],[-0.0578,0.1311],[-0.0589,0.13],[-0.0589,0.1278],[-0.0589,0.1278],[-0.0578,0.1267],[-0.0556,0.1267],[-0.0533,0.1244],[-0.0489,0.12],[-0.0344,0.1056],[-0.0356,0.1067],[-0.0356,0.1089],[-0.0356,0.1089],[-0.0367,0.11],[-0.0378,0.1111],[-0.0378,0.1111],[-0.0389,0.1122],[-0.0433,0.11],[-0.0533,0.1],[-0.06,0.0956],[-0.06,0.0956],[-0.0589,0.0967],[-0.0589,0.0967],[-0.0522,0.0944],[-0.0444,0.0867],[-0.0111,0.0533],[-0.01,0.0544],[-0.0111,0.0556],[-0.0111,0.0578],[-0.01,0.0589],[-0.01,0.0589],[-0.01,0.0611],[-0.01,0.0633],[-0.01,0.0633],[-0.0089,0.0644],[-0.0089,0.0644],[-0.0089,0.0644],[-0.0089,0.0644],[-0.0089,0.0356]]},{"aspect":0.8384279475982532,"profile":[[0.0273,0.0164],[0.0218,0.024],[0.0175,0.0284],[0.0142,0.0317],[0.0109,0.0349],[0.0076,0.0382],[0.0917,0.2074],[0.0164,0.2828],[0.0164,0.2828],[0.0164,0.2828],[0.0153,0.2817],[0.0153,0.2795],[0.0153,0.2773],[0.0153,0.2751],[0.0153,0.2707],[0.0153,0.2686],[0.0153,0.2664],[0.0153,0.262],[0.0164,0.2587],[0.024,0.2642],[0.0262,0.2751],[0.024,0.2882],[0.0218,0.3013],[0.0186,0.3111],[0.0153,0.3188],[0.012,0.3221],[0.012,0.3221],[0.012,0.3221],[0.012,0.3221],[0.0087,0.3188],[0.0087,0.3122],[0.0098,0.3046],[0.0098,0.298],[0.0087,0.2926],[0.0087,0.286],[0.0076,0.2784],[0.0076,0.2718],[0.0076,0.2653],[0.0076,0.2587],[0.0076,0.2522],[0.0076,0.2456],[0.0076,0.2391],[0.0066,0.2336],[0.0066,0.2271],[0.0066,0.2205],[0.0066,0.214],[0.0066,0.2096],[0.0066,0.2031],[0.0066,0.1965],[0.0066,0.19],[0.0055,0.1845],[0.0066,0.179],[0.0066,0.1725],[0.0055,0.167],[0.0066,0.1594],[0.0098,0.1517],[0.012,0.1408],[0.0131,0.131],[0.0153,0.1201],[0.0164,0.1103],[0.0186,0.0993],[0.0175,0.0983],[0.0175,0.0983],[0.0175,0.0983],[0.0186,0.0993],[0.0186,0.1015],[0.0186,0.1015],[0.0186,0.1015],[0.0186,0.1037],[0.0186,0.1037],[0.0186,0.1037],[0.0197,0.1048],[0.0186,0.1059],[0.0186,0.1059],[0.0186,0.1059],[0.0186,0.1059],[0.0175,0.1026],[0.0164,0.0775],[0.024,0.048],[0.024,0.0502],[0.0229,0.0513],[0.024,0.0546],[0.024,0.0546],[0.024,0.0546],[0.024,0.0568],[0.0251,0.0579],[0.024,0.059],[0.0251,0.06],[0.0251,0.0622],[0.0251,0.0644],[0.0251,0.0644],[0.0251,0.0666],[0.0251,0.0666],[0.0251,0.0666],[0.0251,0.0666],[0.0251,0.0666],[0.0109,0.0459]]},{"aspect":0.8384279475982532,"profile":[[0,0.0175],[-0.0055,0.0251],[-0.0087,0.0306],[-0.012,0.0338],[-0.0775,0.0993],[-0.0775,0.0993],[-0.0295,0.1474],[-0.0229,0.1539],[-0.0699,0.2009],[-0.071,0.202],[-0.0677,0.2052],[-0.0677,0.2052],[-0.0666,0.2063],[-0.0633,0.2052],[-0.0284,0.238],[-0.0262,0.238],[-0.024,0.2358],[-0.0229,0.2347],[-0.0131,0.2402],[-0.0109,0.2402],[-0.0098,0.2391],[-0.0076,0.2369],[-0.0066,0.2358],[0.0044,0.2489],[0.0109,0.2555],[0.0131,0.2576],[0.0197,0.2642],[0.0295,0.2718],[0.0338,0.2718],[0.0349,0.2707],[0.0371,0.2686],[0.0393,0.2664],[0.0393,0.262],[0.0415,0.2598],[0.0426,0.2566],[0.0262,0.2358],[0.0262,0.2314],[0.024,0.2271],[0.0197,0.2183],[0.0175,0.2118],[0.0197,0.2096],[0.0218,0.2074],[0.0229,0.2041],[0.0251,0.202],[0.0251,0.1976],[0.024,0.1921],[0.0229,0.1867],[0.0218,0.1812],[0.0207,0.1736],[0.0197,0.1681],[0.0197,0.1616],[0.0186,0.1561],[0.0186,0.1496],[0.0175,0.1441],[0.0175,0.1376],[0.0186,0.1321],[0.0175,0.1245],[0.0218,0.1223],[0.0262,0.1201],[0.0284,0.1179],[0.0317,0.1146],[0.0317,0.1146],[0.0317,0.1146],[0.0317,0.1146],[0.0306,0.1135],[0.0273,0.1124],[0.012,0.0972],[0.0131,0.0983],[0.0142,0.0993],[0.0142,0.0993],[0.0153,0.1004],[0.0164,0.1015],[0.0164,0.1015],[0.0175,0.1026],[0.0175,0.1026],[0.0186,0.1037],[0.0186,0.1037],[0.0262,0.0961],[0.0382,0.0841],[0.036,0.0819],[0.0306,0.0786],[0.0251,0.0753],[0.0011,0.0535],[0.0011,0.0535],[0.0022,0.0546],[0.0011,0.0557],[0.0022,0.0568],[0.0022,0.059],[0.0022,0.059],[0.0022,0.0611],[0.0033,0.0622],[0.0022,0.0633],[0.0022,0.0633],[0.0022,0.0633],[0.0022,0.0633],[0.0022,0.0633],[0.0011,0.0338]]},{"aspect":0.8384279475982532,"profile":[[0.0033,0.0142],[0.0011,0.0207],[0.0011,0.0251],[-0.0841,0.1124],[-0.0895,0.1201],[-0.0961,0.1288],[-0.1004,0.1354],[-0.1048,0.1397],[-0.0764,0.1703],[-0.071,0.1758],[-0.0666,0.1801],[-0.0524,0.1943],[-0.0513,0.1932],[-0.0491,0.191],[-0.048,0.19],[-0.0469,0.1889],[-0.0076,0.226],[-0.0044,0.2249],[0.0022,0.2293],[0.0044,0.2293],[0.0066,0.2271],[0.0076,0.226],[0.0087,0.2249],[0.0109,0.2227],[0.0229,0.2325],[0.0273,0.2347],[0.0328,0.238],[0.0349,0.2358],[0.036,0.2347],[0.0371,0.2336],[0.0437,0.238],[0.0491,0.2391],[0.0524,0.238],[0.0535,0.2369],[0.0546,0.2358],[0.0568,0.2336],[0.059,0.2314],[0.06,0.2303],[0.06,0.2282],[0.059,0.2227],[0.0568,0.2162],[0.0218,0.1769],[0.0262,0.179],[0.0295,0.1779],[0.0317,0.1758],[0.0349,0.1725],[0.036,0.1714],[0.0382,0.1692],[0.0382,0.1648],[0.0306,0.1507],[0.0306,0.1463],[0.0306,0.1419],[0.0295,0.1365],[0.0284,0.131],[0.0284,0.1245],[0.0338,0.1255],[0.0382,0.1255],[0.0426,0.1255],[0.0469,0.1234],[0.0491,0.1212],[0.0513,0.119],[0.0513,0.119],[0.0502,0.1179],[0.0491,0.1168],[0.0502,0.1179],[0.0513,0.119],[0.0513,0.1212],[0.0513,0.1212],[0.0524,0.1223],[0.0524,0.1223],[0.0535,0.1234],[0.0524,0.1245],[0.0524,0.1245],[0.0524,0.1245],[0.0535,0.1255],[0.0535,0.1255],[0.0546,0.1245],[0.0633,0.1157],[0.0699,0.1092],[0.0677,0.1092],[0.0622,0.1037],[0.0568,0.1004],[0.048,0.0961],[0.0426,0.0906],[0.0076,0.0557],[0.0076,0.0579],[0.0076,0.0579],[0.0076,0.06],[0.0066,0.0611],[0.0066,0.0633],[0.0055,0.0644],[0.0066,0.0655],[0.0055,0.0666],[0.0055,0.0666],[0.0055,0.0666],[0.0055,0.0666],[0.0087,0.0328]]},{"aspect":0.8421052631578947,"profile":[[0.0033,0.0143],[0.0088,0.0219],[0.0121,0.0274],[0.0164,0.0318],[-0.0899,0.1447],[0.0252,0.2599],[0.0252,0.2599],[0.0252,0.2599],[0.0252,0.2599],[0.0241,0.2588],[0.023,0.2577],[0.0219,0.2566],[0.0197,0.2544],[0.0186,0.2533],[0.0164,0.2511],[0.0154,0.25],[0.0143,0.2489],[0.0175,0.2522],[0.0219,0.2566],[0.0197,0.2697],[0.0132,0.2829],[0.0077,0.295],[0.0022,0.3004],[-0.0044,0.307],[-0.0099,0.3125],[-0.0143,0.3169],[-0.0164,0.3169],[-0.0186,0.3147],[-0.0219,0.3114],[-0.0252,0.3081],[-0.0274,0.3037],[-0.0285,0.3004],[-0.0296,0.295],[-0.0307,0.2895],[-0.0307,0.2829],[-0.0307,0.2785],[-0.0307,0.2719],[-0.0296,0.2643],[-0.0285,0.2566],[-0.0274,0.2511],[-0.0274,0.2445],[-0.0274,0.2379],[-0.0263,0.2303],[-0.0252,0.2248],[-0.0252,0.2182],[-0.0241,0.2127],[-0.0241,0.2061],[-0.023,0.2007],[-0.023,0.1941],[-0.0219,0.1886],[-0.0219,0.182],[-0.0208,0.1765],[-0.0208,0.17],[-0.0197,0.1645],[-0.0219,0.1579],[-0.0362,0.1656],[-0.0461,0.1645],[-0.0526,0.1579],[-0.0603,0.1502],[-0.0614,0.1491],[-0.0614,0.1491],[-0.0614,0.1491],[-0.0603,0.148],[-0.0603,0.148],[-0.0614,0.1447],[-0.0625,0.1414],[-0.0647,0.1371],[-0.057,0.125],[-0.0636,0.1228],[-0.0713,0.1195],[-0.0735,0.1217],[-0.0735,0.1239],[-0.0757,0.1261],[-0.0779,0.1283],[-0.0789,0.1294],[-0.0779,0.1305],[-0.0779,0.1305],[-0.0779,0.1305],[-0.0779,0.1305],[-0.0735,0.1261],[-0.0735,0.1151],[-0.0746,0.1053],[-0.0757,0.0954],[-0.0713,0.091],[-0.0362,0.0581],[-0.0351,0.0592],[-0.0351,0.0592],[-0.0351,0.0614],[-0.0351,0.0636],[-0.034,0.0647],[-0.0351,0.0658],[-0.0351,0.068],[-0.034,0.0691],[-0.034,0.0691],[-0.034,0.0691],[-0.034,0.0691],[-0.0219,0.0482]]}],[{"aspect":0.5637755102040817,"profile":[[0.0599,0.1658],[0.0587,0.1709],[0.0517,0.1779],[0.051,0.1786],[0.0587,0.1862],[0.0179,0.227],[0.0121,0.2328],[0.0096,0.2353],[0.0096,0.2353],[0.0019,0.2341],[0.0051,0.2385],[-0.0006,0.2443],[-0.0064,0.25],[-0.0128,0.2564],[-0.0172,0.2634],[-0.0096,0.2749],[-0.0083,0.2761],[-0.0083,0.2761],[-0.0083,0.2761],[-0.0083,0.2761],[-0.0064,0.2781],[0,0.2844],[0.0019,0.2825],[0.0038,0.2806],[0.0057,0.2787],[0.0026,0.2819],[0,0.2844],[0,0.2844],[0,0.2844],[0,0.2844],[-0.0019,0.2825],[-0.0045,0.28],[-0.0083,0.2774],[-0.0108,0.2749],[-0.0121,0.2736],[-0.0115,0.2742],[-0.0115,0.2742],[-0.0115,0.2742],[-0.0077,0.2704],[-0.0108,0.2723],[-0.0108,0.2723],[-0.0089,0.2742],[-0.0083,0.2749],[-0.007,0.2736],[-0.0019,0.2685],[0.0013,0.2653],[-0.0045,0.2621],[-0.0102,0.2564],[-0.0159,0.2506],[-0.021,0.2455],[-0.0198,0.2443],[-0.0153,0.2398],[-0.0108,0.2341],[-0.0089,0.227],[-0.0121,0.2149],[-0.0166,0.2015],[-0.0198,0.1869],[-0.0242,0.1735],[-0.0281,0.1607],[-0.0261,0.1537],[-0.0159,0.1537],[-0.0121,0.1537],[-0.0121,0.1537],[-0.0121,0.1537],[-0.0121,0.1537],[-0.0121,0.1537],[-0.0121,0.1499],[-0.0115,0.1467],[-0.0115,0.1429],[-0.0115,0.1403],[-0.0121,0.1371],[-0.0128,0.1314],[-0.0153,0.1084],[-0.0166,0.1122],[-0.0179,0.1161],[-0.0204,0.1186],[-0.0223,0.1205],[-0.0255,0.1237],[-0.0274,0.1269],[-0.0281,0.1314],[-0.0293,0.1352],[-0.0306,0.1403],[-0.0325,0.1448],[-0.0338,0.1499],[-0.0325,0.1524],[-0.0306,0.1543],[-0.0287,0.1563],[-0.0268,0.1582],[-0.0045,0.1409],[-0.0032,0.1448],[-0.0019,0.1486],[0,0.1518],[0,0.1518],[0,0.1518],[0,0.1518],[-0.0013,0.1059],[-0.0006,0.1001]]},{"aspect":0.7820773930753564,"profile":[[0.0784,0.1232],[0.0825,0.1375],[0.0764,0.1456],[0.0764,0.1456],[0.0835,0.1527],[0.054,0.1823],[0.0468,0.1894],[0.0448,0.1914],[0.0448,0.1914],[0.0265,0.1833],[0.0275,0.2026],[0.0234,0.2088],[0.0163,0.2159],[0.0102,0.222],[0.0041,0.2322],[0.0031,0.2413],[0.0071,0.2475],[0.0112,0.2515],[0.0153,0.2556],[0.0183,0.2587],[0.0193,0.2576],[0.0204,0.2566],[0.0214,0.2556],[0.0214,0.2556],[0.0193,0.2536],[0.0061,0.2627],[0.002,0.2607],[-0.0031,0.2617],[-0.0041,0.2607],[-0.0061,0.2587],[-0.0081,0.2566],[-0.0112,0.2536],[-0.0061,0.2546],[-0.0061,0.2546],[-0.0061,0.2546],[-0.0061,0.2546],[-0.0061,0.2546],[-0.0081,0.2505],[-0.0041,0.2403],[-0.0071,0.2373],[-0.0102,0.2342],[-0.0132,0.2312],[-0.0163,0.2281],[-0.0193,0.2251],[-0.0224,0.222],[-0.0214,0.2169],[-0.0214,0.2047],[-0.0214,0.1945],[-0.0244,0.1874],[-0.0285,0.1833],[-0.0305,0.1813],[-0.0295,0.1762],[-0.0275,0.1701],[-0.0275,0.1619],[-0.0265,0.1548],[-0.0265,0.1446],[-0.0316,0.1415],[-0.0387,0.1385],[-0.0448,0.1344],[-0.0489,0.1303],[-0.0499,0.1314],[-0.0499,0.1314],[-0.0499,0.1314],[-0.0499,0.1314],[-0.0509,0.1303],[-0.053,0.1283],[-0.055,0.1263],[-0.056,0.1232],[-0.0418,0.1029],[-0.0438,0.1049],[-0.0438,0.1069],[-0.0448,0.11],[-0.0468,0.112],[-0.0479,0.1151],[-0.0499,0.1171],[-0.0519,0.1191],[-0.054,0.1212],[-0.057,0.1242],[-0.0682,0.1171],[-0.0703,0.1212],[-0.0713,0.1242],[-0.0733,0.1283],[-0.0754,0.1324],[-0.0743,0.1334],[-0.0723,0.1354],[-0.0703,0.1375],[-0.0672,0.1405],[-0.054,0.1314],[-0.053,0.1344],[-0.0509,0.1385],[-0.0499,0.1415],[-0.0499,0.1415],[-0.0499,0.1415],[-0.0499,0.1415],[-0.0285,0.1202],[-0.0479,0.0967],[-0.0468,0.0916]]},{"aspect":0.7836734693877551,"profile":[[0.0327,0.0612],[0.0347,0.0673],[0.0367,0.0714],[0.0357,0.0724],[0.0418,0.0806],[0.0418,0.1173],[0.0429,0.1204],[0.0439,0.1235],[0.0469,0.1265],[0.048,0.1276],[0.0367,0.1449],[0.0347,0.1469],[0.0173,0.1663],[0.0194,0.1765],[0.0214,0.1806],[0.0265,0.1857],[0.0255,0.199],[0.0194,0.2051],[0.0112,0.2133],[0.0112,0.2133],[0.0112,0.2133],[0.0102,0.2122],[0.0071,0.2092],[0.0041,0.2082],[-0.0051,0.2133],[-0.0122,0.2163],[-0.0173,0.2173],[-0.0204,0.2163],[-0.0255,0.2173],[-0.0286,0.2163],[-0.0306,0.2143],[-0.0337,0.2112],[-0.0347,0.2102],[-0.0408,0.2102],[-0.048,0.2133],[-0.051,0.2122],[-0.0531,0.2102],[-0.0592,0.2122],[-0.0612,0.2102],[-0.0633,0.2082],[-0.0653,0.2061],[-0.0684,0.2031],[-0.0684,0.199],[-0.0602,0.1867],[-0.0633,0.1837],[-0.0653,0.1816],[-0.0673,0.1796],[-0.0663,0.1745],[-0.0612,0.1673],[-0.0622,0.1643],[-0.0612,0.1571],[-0.0612,0.151],[-0.0592,0.1449],[-0.0592,0.1388],[-0.0592,0.1327],[-0.0602,0.1276],[-0.0663,0.1276],[-0.0724,0.1255],[-0.0776,0.1224],[-0.0857,0.1184],[-0.0888,0.1153],[-0.0888,0.1153],[-0.0888,0.1153],[-0.0878,0.1163],[-0.0847,0.1153],[-0.0847,0.1173],[-0.0857,0.1184],[-0.0857,0.1204],[-0.0857,0.1224],[-0.0867,0.1235],[-0.0867,0.1235],[-0.0867,0.1255],[-0.0867,0.1276],[-0.0867,0.1276],[-0.0867,0.1276],[-0.0878,0.1286],[-0.0878,0.1286],[-0.0878,0.1286],[-0.0959,0.1204],[-0.0969,0.1194],[-0.0959,0.1204],[-0.0959,0.1204],[-0.0949,0.1214],[-0.0939,0.1224],[-0.0918,0.1224],[-0.0908,0.1235],[-0.0888,0.1235],[-0.0878,0.1245],[-0.0857,0.1245],[-0.0796,0.1204],[-0.0796,0.1224],[-0.0796,0.1224],[-0.0796,0.1224],[-0.0796,0.1224],[-0.0796,0.1224],[-0.0592,0.1],[-0.0418,0.0622]]},{"aspect":0.7804878048780488,"profile":[[-0.0071,0.0722],[-0.0071,0.0762],[0.0518,0.1392],[0.0498,0.1514],[0.0427,0.1585],[0.0427,0.1585],[0.0427,0.1585],[0.0325,0.1728],[0.0376,0.1778],[0.0183,0.2154],[0.0254,0.2226],[0.0285,0.2256],[0.0285,0.2256],[0.0285,0.2256],[0.0285,0.2256],[0.0335,0.2287],[0.0386,0.2317],[0.0396,0.2307],[0.0285,0.2419],[0.0152,0.2551],[0.0122,0.2561],[0,0.2642],[-0.0061,0.2663],[-0.0102,0.2642],[-0.0142,0.2622],[-0.0163,0.2602],[-0.0193,0.2571],[-0.0224,0.2541],[-0.0244,0.252],[-0.0264,0.248],[-0.0244,0.2419],[-0.0203,0.2317],[-0.0234,0.2287],[-0.0264,0.2256],[-0.0305,0.2236],[-0.0335,0.2226],[-0.0356,0.2205],[-0.0396,0.2185],[-0.0457,0.2205],[-0.0488,0.2195],[-0.0518,0.2165],[-0.0539,0.2144],[-0.0569,0.2114],[-0.0589,0.2073],[-0.0569,0.1992],[-0.0559,0.1941],[-0.0549,0.187],[-0.0518,0.1799],[-0.0518,0.1738],[-0.0549,0.1707],[-0.0579,0.1677],[-0.0569,0.1606],[-0.0549,0.1524],[-0.0528,0.1463],[-0.0518,0.1372],[-0.0498,0.1291],[-0.0549,0.126],[-0.062,0.125],[-0.0701,0.123],[-0.0783,0.1189],[-0.0803,0.1209],[-0.0803,0.1209],[-0.0793,0.122],[-0.0783,0.123],[-0.0772,0.124],[-0.0762,0.125],[-0.0742,0.125],[-0.0691,0.122],[-0.06,0.1128],[-0.061,0.1159],[-0.062,0.1189],[-0.063,0.122],[-0.064,0.123],[-0.065,0.126],[-0.0671,0.128],[-0.0681,0.1291],[-0.0691,0.1301],[-0.0722,0.1311],[-0.0783,0.127],[-0.0783,0.1291],[-0.0783,0.1311],[-0.0772,0.1321],[-0.0772,0.1341],[-0.0762,0.1372],[-0.0772,0.1382],[-0.0772,0.1402],[-0.0762,0.1433],[-0.0762,0.1453],[-0.0762,0.1474],[-0.0762,0.1494],[-0.0752,0.1504],[-0.0752,0.1504],[-0.0752,0.1504],[-0.0539,0.1291],[-0.0132,0.0884],[-0.0142,0.0874],[-0.0163,0.0711]]},{"aspect":0.7695390781563126,"profile":[[-0.0902,0.0902],[-0.0361,0.1603],[-0.0331,0.1653],[-0.0271,0.1713],[-0.0301,0.1743],[-0.001,0.2114],[0.001,0.2134],[0.004,0.2164],[0.004,0.2164],[0.005,0.2154],[0.008,0.2124],[0.014,0.2244],[0.017,0.2275],[0.0321,0.2425],[0.019,0.2555],[0.019,0.2555],[0.018,0.2565],[0.018,0.2585],[0.018,0.2585],[0.018,0.2585],[0.014,0.2625],[0.009,0.2655],[0.003,0.2675],[-0.003,0.2675],[-0.007,0.2695],[-0.006,0.2725],[-0.003,0.2756],[-0.001,0.2776],[-0.001,0.2776],[-0.001,0.2776],[0.002,0.2745],[0.004,0.2705],[0.004,0.2645],[0.003,0.2575],[0.007,0.2555],[0.01,0.2525],[0.011,0.2515],[0.011,0.2515],[0.014,0.2485],[0.011,0.2455],[0.007,0.2415],[0.004,0.2385],[0.001,0.2355],[-0.004,0.2305],[-0.001,0.2255],[0.003,0.2214],[0.007,0.2174],[0.011,0.2134],[0.014,0.2104],[0.016,0.2064],[0.014,0.1984],[0.012,0.1904],[0.011,0.1814],[0.01,0.1703],[0.009,0.1613],[0.009,0.1513],[0.008,0.1403],[0.007,0.1293],[0.005,0.1132],[0.002,0.0962],[0,0.0882],[0,0.0882],[-0.001,0.0892],[0,0.0922],[0,0.0942],[0,0.0962],[-0.001,0.0972],[0,0.0982],[0,0.1002],[0,0.1022],[0,0.1042],[0.001,0.1052],[0,0.1062],[0,0.1062],[0,0.1062],[0,0.1062],[-0.002,0.0982],[0.002,0.0802],[0,0.0782],[0,0.0822],[0,0.0842],[0.001,0.0872],[0.001,0.0912],[0.001,0.0932],[0.001,0.0952],[0.002,0.0982],[0.002,0.1002],[0.003,0.1032],[0.003,0.1052],[0.003,0.1052],[0.003,0.1052],[0.003,0.1052],[0.002,0.1022],[0.004,0.0902],[0.004,0.0902],[0.002,0.0882],[0.006,0.0621]]},{"aspect":0.7710843373493976,"profile":[[-0.0151,0.0432],[-0.0813,0.1155],[-0.0813,0.1255],[-0.0733,0.1335],[-0.0733,0.1335],[-0.0733,0.1456],[-0.0713,0.1476],[-0.0693,0.1496],[-0.0643,0.1546],[-0.0592,0.1596],[-0.0181,0.1787],[-0.0251,0.1998],[-0.0261,0.2008],[-0.0291,0.2078],[-0.0301,0.2088],[-0.0291,0.2098],[-0.0271,0.2118],[-0.0261,0.2129],[-0.0241,0.2108],[-0.0181,0.2269],[-0.0161,0.243],[-0.0171,0.248],[-0.008,0.257],[-0.006,0.259],[-0.005,0.26],[-0.005,0.26],[-0.003,0.258],[-0.001,0.256],[0.002,0.253],[0.01,0.255],[0.0141,0.253],[0.0161,0.251],[0.0191,0.248],[0.0191,0.248],[0.0191,0.248],[0.0161,0.245],[0.011,0.24],[0.0131,0.238],[0.004,0.2249],[0.008,0.2229],[0.012,0.2189],[0.0141,0.2169],[0.0171,0.2139],[0.0191,0.2098],[0.0181,0.2028],[0.0161,0.1948],[0.0151,0.1878],[0.0181,0.1847],[0.0181,0.1787],[0.0171,0.1717],[0.0161,0.1647],[0.0161,0.1586],[0.0161,0.1526],[0.0151,0.1456],[0.0141,0.1386],[0.0131,0.1315],[0.0161,0.1265],[0.0201,0.1245],[0.0251,0.1195],[0.0301,0.1145],[0.0311,0.1135],[0.0311,0.1135],[0.0301,0.1145],[0.0291,0.1155],[0.0281,0.1165],[0.0261,0.1165],[0.0241,0.1165],[0.0201,0.1124],[0.012,0.1064],[0.012,0.1084],[0.0141,0.1104],[0.0141,0.1124],[0.0161,0.1145],[0.0161,0.1165],[0.0171,0.1175],[0.0191,0.1195],[0.0201,0.1205],[0.0241,0.1185],[0.0321,0.1124],[0.0311,0.1155],[0.0311,0.1175],[0.0321,0.1205],[0.0321,0.1225],[0.0321,0.1245],[0.0301,0.1265],[0.0291,0.1275],[0.0291,0.1275],[0.0271,0.1295],[0.003,0.1074],[0.002,0.1084],[0,0.1084],[-0.0171,0.0914],[-0.0171,0.0914],[-0.0171,0.0914],[-0.0181,0.0904],[-0.0181,0.0843],[-0.0131,0.0572]]},{"aspect":0.7634194831013916,"profile":[[-0.0517,0.0159],[-0.1014,0.0696],[-0.1064,0.0785],[-0.1054,0.0815],[-0.0915,0.0954],[-0.0895,0.0974],[-0.0934,0.1014],[-0.1014,0.1113],[-0.1014,0.1153],[-0.0706,0.1481],[-0.0686,0.1541],[-0.0666,0.162],[-0.0646,0.166],[-0.0666,0.17],[-0.0646,0.172],[-0.0577,0.1789],[-0.0497,0.1869],[-0.0477,0.1889],[-0.0368,0.1978],[-0.0427,0.2038],[-0.0477,0.2087],[-0.0477,0.2087],[-0.0477,0.2087],[-0.0408,0.2157],[-0.0378,0.2167],[-0.0308,0.2197],[-0.0249,0.2217],[-0.0199,0.2227],[-0.0139,0.2227],[-0.0119,0.2207],[-0.007,0.2217],[-0.005,0.2197],[-0.003,0.2177],[-0.001,0.2157],[0.001,0.2137],[0.005,0.2117],[0.0089,0.2117],[0.0109,0.2097],[0.0129,0.2078],[0.0149,0.2058],[0.0179,0.2028],[0.0169,0.1998],[0.0199,0.1968],[0.0219,0.1948],[0.0229,0.1918],[0.0199,0.1849],[0.007,0.166],[0.0089,0.164],[0.0109,0.162],[0.0119,0.159],[0.0109,0.1541],[0.0089,0.1481],[0.008,0.1431],[0.007,0.1362],[0.005,0.1302],[0.006,0.1272],[0.0119,0.1272],[0.0179,0.1252],[0.0239,0.1233],[0.0298,0.1213],[0.0338,0.1193],[0.0338,0.1193],[0.0328,0.1203],[0.0318,0.1213],[0.0298,0.1213],[0.0239,0.1173],[0.0239,0.1193],[0.0239,0.1213],[0.0239,0.1213],[0.0239,0.1233],[0.0239,0.1252],[0.0229,0.1262],[0.0239,0.1272],[0.0229,0.1282],[0.0239,0.1292],[0.0239,0.1292],[0.0249,0.1302],[0.0258,0.1292],[0.0348,0.1223],[0.0338,0.1233],[0.0328,0.1243],[0.0318,0.1252],[0.0298,0.1272],[0.0288,0.1282],[0.0268,0.1302],[0.0268,0.1302],[0.0249,0.1322],[0.0239,0.1332],[0.0229,0.1342],[0.0209,0.1362],[0.008,0.1233],[0.008,0.1233],[0.008,0.1233],[0.008,0.1233],[0.0099,0.1213],[-0.007,0.0984],[-0.0209,0.0646]]},{"aspect":0.7649402390438247,"profile":[[-0.001,0.0149],[0.0269,0.1504],[0.0279,0.1534],[0.0189,0.1624],[0.0249,0.1683],[0.0249,0.1683],[0.006,0.1873],[-0.001,0.1942],[-0.006,0.1992],[-0.0129,0.1922],[-0.003,0.2122],[-0.005,0.2141],[-0.01,0.2191],[-0.0149,0.2241],[-0.0189,0.2281],[-0.0199,0.239],[-0.0159,0.249],[-0.0159,0.249],[-0.0159,0.249],[-0.0159,0.249],[-0.0129,0.252],[-0.006,0.253],[0,0.255],[0,0.255],[-0.002,0.257],[-0.005,0.26],[-0.005,0.26],[-0.003,0.262],[-0.003,0.262],[-0.001,0.262],[0.002,0.259],[0.005,0.256],[0.008,0.253],[0.0139,0.251],[0.0189,0.248],[0.0219,0.245],[0.0239,0.243],[0.0229,0.244],[0.0219,0.243],[0.0189,0.24],[0.0229,0.244],[0.0229,0.244],[0.0239,0.243],[0.0269,0.24],[0.0299,0.2351],[0.0269,0.2281],[0.0199,0.2211],[0.0139,0.2151],[0.011,0.2122],[0.0129,0.2102],[0.0179,0.2052],[0.0159,0.1972],[0.0129,0.1863],[0.009,0.1763],[0.007,0.1663],[0.004,0.1554],[0.003,0.1464],[0.009,0.1444],[0.0129,0.1404],[0.0179,0.1355],[0.0159,0.1375],[0.0159,0.1375],[0.0159,0.1375],[0.0159,0.1375],[0.0169,0.1365],[0.0189,0.1345],[0.0199,0.1315],[0.0199,0.1255],[0.01,0.1076],[0.0149,0.1046],[0.0199,0.1036],[0.0209,0.1046],[0.0219,0.1076],[0.0239,0.1096],[0.0229,0.1125],[0.0229,0.1165],[0.0229,0.1205],[0.0219,0.1255],[0.0209,0.1305],[0.0189,0.1345],[0.0189,0.1384],[0.0169,0.1444],[0.0149,0.1484],[0.0139,0.1534],[0.0159,0.1554],[0.0169,0.1564],[0.0179,0.1574],[0.0199,0.1594],[0.0488,0.1325],[0.0488,0.1345],[0.0468,0.1365],[0.0458,0.1375],[0.0458,0.1375],[0.0458,0.1375],[0.0299,0.1215],[0.0478,0.0996],[0.0189,0.0588]]}],[{"aspect":0.9451697127937336,"profile":[[0.0065,0.1136],[0.03,0.1658],[-0.0313,0.2272],[-0.0313,0.2272],[-0.0209,0.2376],[0.0144,0.2728],[0.0144,0.2728],[-0.0065,0.2937],[-0.017,0.3042],[-0.0418,0.3264],[-0.0587,0.3407],[-0.0509,0.3486],[-0.0326,0.3668],[-0.0183,0.3812],[-0.0065,0.393],[-0.0052,0.3916],[-0.0039,0.3903],[-0.0026,0.389],[-0.0052,0.3916],[-0.0157,0.3995],[-0.0287,0.4073],[-0.0392,0.4151],[-0.0392,0.4178],[-0.0274,0.4295],[-0.0196,0.4373],[-0.0131,0.4439],[-0.0091,0.4426],[-0.0065,0.4399],[-0.0026,0.436],[0,0.4334],[0.0013,0.4295],[0.0013,0.4217],[-0.0013,0.4164],[-0.0117,0.4191],[-0.0131,0.4204],[-0.0131,0.4204],[-0.0131,0.4204],[-0.0131,0.4204],[-0.0104,0.4178],[-0.0117,0.406],[-0.0131,0.3969],[-0.0091,0.3903],[-0.0104,0.389],[-0.017,0.3825],[-0.0235,0.376],[-0.0274,0.3695],[-0.0274,0.3564],[-0.0261,0.3446],[-0.0248,0.3303],[-0.0235,0.3185],[-0.0222,0.3068],[-0.0222,0.2963],[-0.0235,0.2872],[-0.0235,0.2768],[-0.0248,0.2676],[-0.0248,0.2572],[-0.0248,0.2493],[-0.0248,0.2389],[-0.0248,0.2285],[-0.0248,0.218],[-0.0261,0.2063],[-0.0131,0.1854],[-0.0117,0.1841],[-0.0117,0.1841],[-0.0117,0.1841],[-0.0117,0.1841],[-0.0131,0.1802],[-0.0131,0.1749],[-0.0144,0.171],[-0.0144,0.1658],[-0.0144,0.1606],[-0.0157,0.154],[-0.0287,0.1305],[-0.0144,0.1214],[-0.0144,0.1266],[-0.0157,0.1305],[-0.0157,0.1358],[-0.0157,0.1384],[-0.0157,0.1436],[-0.0157,0.1488],[-0.017,0.1527],[-0.017,0.1554],[-0.017,0.158],[-0.017,0.158],[-0.017,0.158],[-0.017,0.158],[-0.0183,0.154],[-0.0183,0.1436],[-0.0196,0.1345],[-0.0196,0.1266],[-0.0209,0.1175],[-0.0209,0.1097],[-0.0131,0.0992],[-0.0144,0.0927],[0,0.0183],[0,0.0183],[0,0.0183]]},{"aspect":0.7878151260504201,"profile":[[0.0399,0.0179],[0.0263,0.0336],[0.1261,0.1334],[0.0798,0.1901],[0.0788,0.1912],[0.0809,0.1933],[0.0945,0.2069],[0.1239,0.2363],[0.0777,0.2826],[0.0756,0.2847],[0.0756,0.2847],[0.0746,0.2836],[0.0725,0.2815],[0.0504,0.2994],[0.0441,0.3204],[0.0557,0.3319],[0.0609,0.3372],[0.0609,0.3372],[0.0609,0.3372],[0.062,0.3361],[0.0557,0.3424],[0.0441,0.3477],[0.0305,0.355],[0.0231,0.354],[0.02,0.3508],[0.0179,0.3487],[0.0221,0.3529],[0.0263,0.355],[0.0284,0.3571],[0.0284,0.3571],[0.0336,0.3519],[0.0336,0.3519],[0.0242,0.3571],[0.0168,0.354],[0.0116,0.3487],[0.0053,0.3424],[0,0.3372],[-0.0053,0.3298],[-0.0042,0.3225],[-0.0095,0.3193],[-0.0147,0.3141],[-0.0189,0.3099],[-0.0231,0.3057],[-0.0263,0.3004],[-0.0252,0.291],[-0.0242,0.2815],[-0.0231,0.2721],[-0.0221,0.2626],[-0.0231,0.2532],[-0.021,0.2426],[-0.02,0.2332],[-0.0189,0.2258],[-0.02,0.2164],[-0.02,0.2059],[-0.0189,0.1964],[-0.0231,0.1901],[-0.0336,0.188],[-0.0389,0.1828],[-0.0452,0.1765],[-0.0504,0.1712],[-0.0557,0.1639],[-0.062,0.1576],[-0.0672,0.1502],[-0.0672,0.1481],[-0.0693,0.146],[-0.0683,0.145],[-0.0662,0.1429],[-0.0557,0.1282],[-0.0578,0.1303],[-0.0599,0.1324],[-0.062,0.1345],[-0.0641,0.1366],[-0.0662,0.1387],[-0.0683,0.1408],[-0.0693,0.1418],[-0.0714,0.1439],[-0.0756,0.1397],[-0.0756,0.1397],[-0.0746,0.1408],[-0.0735,0.1418],[-0.0704,0.1408],[-0.0672,0.1397],[-0.063,0.1376],[-0.0599,0.1366],[-0.0557,0.1345],[-0.0525,0.1334],[-0.0168,0.0998],[-0.0168,0.1019],[-0.0168,0.1061],[-0.0168,0.1082],[-0.0168,0.1103],[-0.0168,0.1103],[-0.0168,0.1103],[-0.0168,0.1103],[-0.0168,0.1103],[-0.0168,0.083],[-0.0378,0.0536]]},{"aspect":0.8042105263157895,"profile":[[0.0642,0.0137],[0.1516,0.1074],[0.1242,0.1347],[0.1211,0.1379],[0.1211,0.1379],[0.1211,0.1379],[0.1389,0.1558],[0.1453,0.1621],[0.1221,0.1853],[0.1147,0.1926],[0.1147,0.1926],[0.1137,0.1916],[0.1105,0.1884],[0.0768,0.2179],[0.0716,0.2189],[0.0505,0.2337],[0.0463,0.2337],[0.0411,0.2347],[0.0358,0.2337],[0.0442,0.2421],[0.0442,0.2421],[0.0442,0.2421],[0.0442,0.2421],[0.0463,0.24],[0.0168,0.2632],[0.0105,0.2632],[0.0063,0.2632],[0.0032,0.26],[0,0.2568],[-0.0021,0.2547],[-0.0053,0.2516],[-0.0063,0.2463],[-0.0168,0.2505],[-0.02,0.2495],[-0.0232,0.2463],[-0.0284,0.2474],[-0.0316,0.2442],[-0.0337,0.2421],[-0.0368,0.2389],[-0.0368,0.2347],[-0.0442,0.2358],[-0.0484,0.2358],[-0.0526,0.2337],[-0.0558,0.2326],[-0.0579,0.2305],[-0.0611,0.2274],[-0.0632,0.2253],[-0.0663,0.2221],[-0.0674,0.2189],[-0.0663,0.2137],[-0.0358,0.1768],[-0.0284,0.1632],[-0.0305,0.1611],[-0.0347,0.1589],[-0.0432,0.1611],[-0.0474,0.1611],[-0.0516,0.1589],[-0.0558,0.1589],[-0.06,0.1568],[-0.0632,0.1537],[-0.0663,0.1505],[-0.0695,0.1474],[-0.0726,0.1442],[-0.0737,0.1432],[-0.0726,0.14],[-0.0674,0.1347],[-0.0674,0.1326],[-0.0684,0.1337],[-0.0695,0.1347],[-0.0695,0.1368],[-0.0705,0.1379],[-0.0705,0.1379],[-0.0705,0.1379],[-0.0705,0.1379],[-0.0705,0.1379],[-0.0705,0.1379],[-0.0758,0.1326],[-0.0747,0.1337],[-0.0737,0.1347],[-0.0726,0.1358],[-0.0705,0.1358],[-0.0684,0.1358],[-0.0674,0.1347],[-0.0642,0.1337],[-0.0621,0.1337],[-0.0589,0.1326],[-0.0558,0.1316],[-0.0189,0.0968],[-0.0189,0.0989],[-0.0189,0.1011],[-0.0179,0.1042],[-0.0179,0.1042],[-0.0179,0.1042],[-0.0179,0.1042],[-0.0179,0.1042],[-0.0232,0.0905],[-0.0274,0.0568]]},{"aspect":0.8067226890756303,"profile":[[-0.0042,0.0147],[0.0168,0.0714],[0.02,0.0746],[0.105,0.1597],[0.0998,0.1649],[0.0473,0.2174],[0.0452,0.2195],[0.0441,0.2206],[0.041,0.2195],[0.0588,0.2374],[0.0746,0.2532],[0.0494,0.2826],[0.0494,0.2826],[0.0494,0.2826],[0.0494,0.2826],[0.0231,0.3046],[0.021,0.3025],[0.0126,0.3046],[0.0095,0.3015],[0.0105,0.3025],[0.0137,0.3057],[0.0147,0.3046],[0.0032,0.3162],[-0.0053,0.3246],[-0.0147,0.3298],[-0.0189,0.3277],[-0.0231,0.3235],[-0.0252,0.3214],[-0.0294,0.3172],[-0.0326,0.3141],[-0.0273,0.3025],[-0.0347,0.3036],[-0.0378,0.3004],[-0.042,0.2962],[-0.0452,0.2931],[-0.0483,0.2899],[-0.0494,0.2847],[-0.063,0.292],[-0.0704,0.2931],[-0.0756,0.292],[-0.0798,0.2899],[-0.083,0.2868],[-0.0861,0.2836],[-0.0903,0.2794],[-0.0935,0.2763],[-0.0956,0.2721],[-0.0966,0.2668],[-0.063,0.2269],[-0.0662,0.2237],[-0.0672,0.2185],[-0.063,0.208],[-0.0609,0.1996],[-0.0578,0.1901],[-0.0546,0.1807],[-0.0515,0.1712],[-0.0483,0.1618],[-0.0525,0.1597],[-0.0557,0.1565],[-0.0588,0.1534],[-0.063,0.1492],[-0.0662,0.146],[-0.0714,0.1408],[-0.0714,0.1408],[-0.0714,0.1387],[-0.0714,0.1366],[-0.0693,0.1345],[-0.0504,0.1176],[-0.0504,0.1197],[-0.0515,0.1208],[-0.0515,0.1229],[-0.0504,0.1239],[-0.0515,0.125],[-0.0525,0.1261],[-0.0525,0.1261],[-0.0536,0.1271],[-0.0546,0.1261],[-0.0609,0.1197],[-0.0609,0.1197],[-0.0588,0.1218],[-0.0588,0.1218],[-0.0546,0.1197],[-0.0504,0.1176],[-0.0462,0.1155],[-0.041,0.1124],[-0.0357,0.1113],[-0.0147,0.0903],[-0.0147,0.0924],[-0.0147,0.0945],[-0.0137,0.0977],[-0.0126,0.0987],[-0.0126,0.1008],[-0.0137,0.1019],[-0.0137,0.1019],[-0.0137,0.1019],[-0.0158,0.0998],[-0.0252,0.0882],[-0.0084,0.0525]]},{"aspect":0.7983367983367984,"profile":[[0.0385,0.0177],[0.052,0.0333],[0.1216,0.1029],[0.0811,0.1455],[0.053,0.1736],[0.0509,0.1757],[0.0073,0.2193],[0.0073,0.2193],[0.0416,0.2536],[0.0416,0.2536],[0.0416,0.2536],[0.0426,0.2526],[0.0478,0.2848],[0.0281,0.3046],[0.0333,0.3285],[0.0249,0.3368],[0.0249,0.3368],[0.0249,0.3368],[0.0249,0.3368],[0.0218,0.3337],[0.0249,0.3306],[0.0208,0.3347],[0.0218,0.3524],[0.0229,0.3659],[0.0218,0.369],[0.0218,0.369],[0.0218,0.369],[0.0218,0.369],[0.0218,0.3649],[0.0218,0.3565],[0.0208,0.3493],[0.0166,0.3451],[0.0135,0.342],[0.0135,0.342],[0.0135,0.342],[0.0135,0.342],[0.0166,0.3389],[0.0166,0.3306],[0.0166,0.3222],[0.0166,0.3119],[0.0156,0.3025],[0.0156,0.2942],[0.0146,0.2848],[0.0146,0.2744],[0.0146,0.2661],[0.0146,0.2578],[0.0135,0.2484],[0.0146,0.2391],[0.0146,0.2308],[0.0135,0.2214],[0.0135,0.2131],[0.0135,0.2048],[0.0146,0.1954],[0.0135,0.1861],[0.0146,0.1767],[0.0156,0.1674],[0.0166,0.158],[0.0166,0.1476],[0.0166,0.1372],[0.0177,0.1279],[0.0177,0.1175],[0.0198,0.105],[0.0187,0.104],[0.0187,0.1019],[0.0187,0.0998],[0.0187,0.0998],[0.0177,0.1008],[0.0187,0.1019],[0.0187,0.104],[0.0187,0.104],[0.0187,0.106],[0.0187,0.106],[0.0187,0.106],[0.0187,0.106],[0.0187,0.106],[0.0198,0.1029],[0.0198,0.0884],[0.0198,0.0904],[0.0198,0.0925],[0.0198,0.0925],[0.0198,0.0967],[0.0187,0.0977],[0.0208,0.0998],[0.0208,0.1019],[0.0198,0.105],[0.0198,0.1071],[0.0198,0.1091],[0.0198,0.1112],[0.0198,0.1133],[0.0198,0.1175],[0.0187,0.1185],[0.0187,0.1185],[0.0187,0.1185],[0.0187,0.1185],[0.0177,0.1175],[0.0198,0.0884],[0.0052,0.0551]]},{"aspect":0.8,"profile":[[-0.0719,0.0156],[-0.0583,0.0313],[0.0083,0.0979],[0.0094,0.099],[-0.0406,0.149],[-0.0427,0.151],[-0.0708,0.1792],[-0.0708,0.1792],[-0.025,0.225],[-0.024,0.226],[-0.024,0.226],[-0.026,0.2281],[-0.0344,0.2365],[-0.0427,0.2448],[-0.0469,0.2573],[-0.049,0.2594],[-0.0469,0.2615],[-0.0115,0.2969],[-0.0094,0.299],[-0.0073,0.299],[-0.001,0.299],[0.001,0.2969],[0.0031,0.2948],[0.0052,0.2927],[0.0042,0.2917],[0.0052,0.3052],[0.0125,0.3146],[0.0167,0.3187],[0.0177,0.3198],[0.0177,0.3198],[0.0198,0.3177],[0.0219,0.3156],[0.025,0.3125],[0.0156,0.2969],[0.0198,0.2969],[0.0333,0.3042],[0.0396,0.3042],[0.0448,0.3031],[0.049,0.301],[0.0521,0.2979],[0.0552,0.2948],[0.0583,0.2917],[0.0604,0.2896],[0.0635,0.2865],[0.0635,0.2802],[0.0417,0.2521],[0.0437,0.2479],[0.0406,0.2385],[0.0385,0.2302],[0.0354,0.2208],[0.0333,0.2104],[0.0313,0.2021],[0.0292,0.1938],[0.026,0.1844],[0.024,0.174],[0.0208,0.1646],[0.0177,0.1552],[0.0156,0.1448],[0.0135,0.1344],[0.0094,0.124],[0.0073,0.1135],[0.0042,0.1021],[0.0052,0.101],[0.0042,0.0979],[0.0042,0.0979],[0.0042,0.0979],[0.0031,0.099],[0.0031,0.101],[0.0031,0.101],[0.0031,0.1031],[0.0031,0.1052],[0.0031,0.1052],[0.0031,0.1052],[0.0031,0.1052],[0.0031,0.1052],[0.001,0.0906],[-0.001,0.0885],[0,0.0917],[-0.001,0.0927],[-0.001,0.0948],[-0.001,0.0969],[0,0.1],[0,0.1021],[0,0.1042],[0,0.1062],[-0.001,0.1094],[-0.001,0.1115],[0,0.1146],[0,0.1167],[0,0.1187],[0,0.1208],[0,0.1208],[0,0.1208],[0,0.1208],[-0.0021,0.1187],[-0.0063,0.0875],[-0.0187,0.0521]]},{"aspect":0.8,"profile":[[-0.0792,0.0146],[-0.0333,0.0625],[-0.0344,0.0635],[-0.099,0.1281],[-0.099,0.1281],[-0.0938,0.1333],[-0.0708,0.1563],[-0.0635,0.1615],[-0.0927,0.1948],[-0.0667,0.2208],[-0.0667,0.2208],[-0.0667,0.2208],[-0.0667,0.2208],[-0.0646,0.2188],[-0.0656,0.2156],[-0.0625,0.2146],[-0.0365,0.2365],[-0.0344,0.2344],[-0.026,0.2385],[-0.0281,0.2406],[-0.0375,0.25],[-0.0375,0.25],[-0.0344,0.2531],[-0.0187,0.2687],[-0.0115,0.2719],[-0.0073,0.2698],[-0.0052,0.2677],[-0.0021,0.2646],[0.0042,0.2667],[0.0073,0.2635],[0.0125,0.2646],[0.0156,0.2615],[0.0187,0.2604],[0.0219,0.2573],[0.0271,0.2562],[0.0313,0.2562],[0.0365,0.2573],[0.0406,0.2552],[0.0427,0.2531],[0.0458,0.25],[0.049,0.2469],[0.05,0.2437],[0.0469,0.2344],[0.049,0.2323],[0.0521,0.2292],[0.0531,0.226],[0.0542,0.2208],[0.051,0.2135],[0.0344,0.1906],[0.0354,0.1875],[0.024,0.1698],[0.0271,0.1667],[0.0187,0.1542],[0.0187,0.1479],[0.025,0.15],[0.0302,0.149],[0.0344,0.1469],[0.0375,0.1458],[0.0417,0.1437],[0.0448,0.1406],[0.0479,0.1375],[0.0521,0.1333],[0.051,0.1323],[0.0521,0.1292],[0.051,0.1281],[0.0469,0.124],[0.0469,0.126],[0.0469,0.1281],[0.0479,0.1292],[0.0479,0.1313],[0.0479,0.1333],[0.0479,0.1333],[0.049,0.1344],[0.049,0.1344],[0.049,0.1344],[0.0563,0.1271],[0.0552,0.1281],[0.0542,0.1292],[0.0542,0.1292],[0.0531,0.1302],[0.0521,0.1313],[0.05,0.1313],[0.05,0.1313],[0.0479,0.1313],[0.0458,0.1313],[0.0448,0.1302],[0.0427,0.1302],[0.0052,0.0948],[0.0063,0.0979],[0.0063,0.1],[0.0063,0.1021],[0.0052,0.1031],[0.0052,0.1031],[0.0052,0.1031],[0.0052,0.1031],[0.0042,0.0958],[0.0125,0.0521]]},{"aspect":0.8,"profile":[[-0.0563,0.0146],[-0.0583,0.0208],[-0.0698,0.0323],[-0.0823,0.1344],[-0.0344,0.1865],[-0.0333,0.1875],[-0.0333,0.1875],[-0.0365,0.1906],[-0.0229,0.2333],[-0.0479,0.2687],[-0.0688,0.2896],[-0.0729,0.2938],[-0.0729,0.2938],[-0.0688,0.2979],[-0.0677,0.299],[-0.049,0.3156],[-0.0354,0.325],[-0.0292,0.325],[-0.0427,0.3385],[-0.0458,0.3417],[-0.049,0.3448],[-0.05,0.3458],[-0.051,0.3448],[-0.0448,0.351],[-0.0323,0.3635],[-0.0229,0.3688],[-0.0187,0.3646],[-0.0146,0.3604],[-0.0104,0.3563],[-0.0073,0.3531],[-0.0052,0.3469],[-0.0094,0.351],[-0.0042,0.3583],[-0.0021,0.3604],[-0.0021,0.3604],[-0.0021,0.3604],[0,0.3583],[0.0042,0.35],[0.0052,0.3406],[0.0115,0.3344],[0.0167,0.3292],[0.0198,0.324],[0.0177,0.3135],[0.0167,0.3021],[0.0146,0.2917],[0.0146,0.2813],[0.0125,0.2708],[0.0125,0.2604],[0.0125,0.2521],[0.0115,0.2427],[0.0115,0.2344],[0.0104,0.225],[0.0094,0.2156],[0.0094,0.2073],[0.0083,0.1979],[0.0083,0.1896],[0.0177,0.1885],[0.0229,0.1854],[0.0271,0.1812],[0.0323,0.176],[0.0396,0.1688],[0.0406,0.1656],[0.0396,0.1646],[0.0417,0.1604],[0.0417,0.1563],[0.0437,0.1521],[0.0437,0.1479],[0.0229,0.1271],[0.025,0.1292],[0.0271,0.1313],[0.0292,0.1333],[0.0313,0.1354],[0.0333,0.1375],[0.0354,0.1396],[0.0375,0.1417],[0.0417,0.1417],[0.0396,0.1437],[0.0375,0.1458],[0.0375,0.1458],[0.0375,0.1458],[0.0344,0.1427],[0.0344,0.1385],[0.0354,0.1313],[0.0313,0.1292],[0.0271,0.1271],[0.0229,0.125],[0.0031,0.1094],[0.0031,0.1115],[0.0031,0.1135],[0.0031,0.1177],[0.001,0.1198],[0.001,0.1198],[0.001,0.1198],[0.001,0.1198],[-0.0104,0.1062],[-0.001,0.0802],[-0.0042,0.0729]]}]]

let turnIndex = 0, closeUp = false, held = null, currentTier = -1, motion = 0, target = 0, ready = false;
const surface = document.createElement('canvas');
surface.hidden = true;
const glSpin = surface.getContext('webgl', { alpha: false, antialias: true });
let display = null;

function spinRenderer(g) {
  if (!g) return null;
  const p = g.createProgram(), buffers = [], textures = [];
  function add(type, src) {
    const sh = g.createShader(type);
    g.shaderSource(sh, src);
    g.compileShader(sh);
    if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(sh));
    g.attachShader(p, sh);
  }
  add(g.VERTEX_SHADER, `attribute vec4 geom;attribute vec3 params;
  uniform vec4 ctrl;uniform vec2 ratios;varying vec2 a,b;varying float weight;
  void main(){
    float t=ctrl.x,angle=geom.x,depth=params.z*.48;
    float x=sin(angle),z=cos(angle),r=mix(geom.w,params.y,t),center=mix(geom.z,params.x,t);
    float delta=t*.78539816,back=delta-.78539816;
    float u=x+z*z*sin(delta)*depth/max(.01,geom.w);
    float v=x+z*z*sin(back)*depth/max(.01,params.y);
    a=vec2(.5+(geom.z+geom.w*u)/ratios.x,geom.y);
    b=vec2(.5+(params.x+params.y*v)/ratios.y,geom.y);
    weight=smoothstep(.36,.64,t-x*1.45*t*(1.-t));
    gl_Position=vec4(2.*(center+x*r)*ctrl.y,1.-2.*geom.y,0.,1.);
  }`);
  add(g.FRAGMENT_SHADER, `precision highp float;uniform sampler2D texA,texB;varying vec2 a,b;varying float weight;
  void main(){gl_FragColor=mix(texture2D(texA,a),texture2D(texB,b),weight);}`);
  g.linkProgram(p);
  g.useProgram(p);
  g.clearColor(1, 1, 1, 1);
  const loc = n => g.getUniformLocation(p, n);
  const A = g.getAttribLocation(p, 'geom'), B = g.getAttribLocation(p, 'params');
  g.enableVertexAttribArray(A);
  g.enableVertexAttribArray(B);
  g.uniform1i(loc('texA'), 0);
  g.uniform1i(loc('texB'), 1);
  let last = -1;
  return (tIdx, n, imgsArr) => {
    const prof = lilyProfiles[tIdx];
    if (last !== tIdx) {
      for (let j = 0; j < 8; j++) {
        const tex = textures[j] || (textures[j] = g.createTexture());
        g.activeTexture(g.TEXTURE0);
        g.bindTexture(g.TEXTURE_2D, tex);
        for (const key of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, key, g.CLAMP_TO_EDGE);
        for (const key of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, key, g.LINEAR);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, imgsArr[j]);
        const verts = [];
        for (let row = 0; row < 96; row++) {
          for (let col = 0; col <= 40; col++) {
            for (let side = 0; side < 2; side++) {
              const y = row + side;
              const angle = ((row % 2 ? 40 - col : col) / 40 - 0.5) * Math.PI;
              const [cx, r] = prof[j].profile[y], [cx2, r2] = prof[(j + 1) % 8].profile[y];
              verts.push(angle, y / 96, cx, r, cx2, r2, Math.min(r, r2, prof[(j + 2) % 8].profile[y][1]) * 0.86);
            }
          }
        }
        const buf = buffers[j] || (buffers[j] = g.createBuffer());
        g.bindBuffer(g.ARRAY_BUFFER, buf);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array(verts), g.STATIC_DRAW);
      }
      last = tIdx;
    }
    const j = Math.floor(n), k = (j + 1) % 8;
    const s = Math.min(devicePixelRatio, 1.75);
    const w = Math.round(dragZone.clientWidth * s), h = Math.round(dragZone.clientHeight * s);
    if (surface.width !== w || surface.height !== h) { surface.width = w; surface.height = h; }
    g.viewport(0, 0, w, h);
    g.clear(g.COLOR_BUFFER_BIT);
    g.bindBuffer(g.ARRAY_BUFFER, buffers[j]);
    g.vertexAttribPointer(A, 4, g.FLOAT, false, 28, 0);
    g.vertexAttribPointer(B, 3, g.FLOAT, false, 28, 16);
    g.uniform4f(loc('ctrl'), n - j, h / w, 0, 0);
    g.uniform2f(loc('ratios'), prof[j].aspect, prof[k].aspect);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, textures[j]);
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, textures[k]);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 96 * 82);
  };
}
try { display = spinRenderer(glSpin); } catch {}

let imgs = [];
function updateLily(k, j) {
  cancelAnimationFrame(motion);
  held = null;
  if (k !== 2) {
    viewer.hidden = true;
    mode.hidden = k >= 20 || !updateModelAvailable;
    return false;
  }
  mode.hidden = true;
  for (const id of ['bloom3d', 'bundle', 'hint3d', 'spin', 'closer']) document.getElementById(id).hidden = true;
  viewer.hidden = false;
  if (currentTier !== j) {
    currentTier = j;
    ready = false;
    imgs = [variants[2][j], ...lilyFrames[j]].map((src, a) => {
      const im = new Image();
      im.alt = 'Beyaz Lilyum · ' + levels[j] + ' · ' + a * 45 + '°';
      im.draggable = false;
      im.src = src;
      return im;
    });
    dragZone.replaceChildren(...imgs, surface);
    const batch = imgs;
    Promise.all(imgs.map(im => im.decode())).then(() => { if (batch === imgs) ready = true; }).catch(() => {});
  }
  showAngle(Math.round(turnIndex));
  target = turnIndex;
  return true;
}

function showAngle(n) {
  turnIndex = n;
  const t = ((n % 8) + 8) % 8, j = Math.floor(t), f = t - j;
  let drawing = ready && display && f > 0.00001 && !reduced;
  if (drawing) try { display(currentTier, t, imgs); } catch { display = null; drawing = false; }
  surface.hidden = !drawing;
  imgs.forEach((im, i) => {
    const first = i === j, second = i === (j + 1) % 8;
    im.hidden = !!drawing || !(first || (second && f > 0));
    im.style.opacity = first ? '1' : String(f);
    im.style.zIndex = first ? '0' : '1';
  });
  const deg = Math.round(t * 45) % 360;
  resetAngle.textContent = deg + '°';
  dragZone.setAttribute('aria-valuenow', String(deg));
  dragZone.setAttribute('aria-valuetext', deg + ' derece');
  viewer.classList.toggle('zoomed', closeUp);
  zoomButton.textContent = closeUp ? '−' : '+';
  zoomButton.setAttribute('aria-label', closeUp ? 'Uzaklaştır' : 'Yakınlaştır');
}

function coast(to, velocity = 0) {
  cancelAnimationFrame(motion);
  target = to;
  const from = turnIndex, t0 = performance.now(), ms = Math.min(700, 245 + Math.abs(to - from) * 110);
  if (reduced || from === to) { showAngle(to); return; }
  function run(now) {
    const t = Math.max(0, Math.min(1, (now - t0) / ms));
    const v = Math.min(2.4, Math.max(0, velocity * ms / (to - from)));
    showAngle(t === 1 ? to : from + (to - from) * (t * t * (3 - 2 * t) + v * t * (1 - t) * (1 - t)));
    if (t < 1) motion = requestAnimationFrame(run);
  }
  motion = requestAnimationFrame(run);
}

dragZone.onpointerdown = e => {
  if (!e.isPrimary) return;
  cancelAnimationFrame(motion);
  held = { x: e.clientX, time: e.timeStamp, v: 0, id: e.pointerId };
  dragZone.setPointerCapture(e.pointerId);
};
dragZone.onpointermove = e => {
  if (!held || held.id !== e.pointerId) return;
  const dx = (held.x - e.clientX) / Math.max(30, dragZone.clientWidth / 8);
  const dt = Math.max(5, e.timeStamp - held.time);
  held.v = held.v * 0.45 + 0.55 * dx / dt;
  held.x = e.clientX;
  held.time = e.timeStamp;
  showAngle(turnIndex + dx);
};
function release(e) {
  if (!held || held.id !== e.pointerId) return;
  const v = e.type === 'pointerup' && e.timeStamp - held.time < 80 ? Math.max(-0.015, Math.min(0.015, held.v)) : 0;
  held = null;
  coast(Math.round(turnIndex + v * 100), v);
}
dragZone.onpointerup = dragZone.onpointercancel = dragZone.onlostpointercapture = release;
dragZone.onkeydown = e => {
  if (['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) {
    e.preventDefault();
    if (e.key === 'Home') resetAngle.click();
    else coast(target + (e.key === 'ArrowRight' ? 1 : -1));
  }
};
viewer.querySelector('#lilyPrev').onclick = () => coast(target - 1);
viewer.querySelector('#lilyNext').onclick = () => coast(target + 1);
resetAngle.onclick = () => { closeUp = false; coast(Math.round(turnIndex / 8) * 8); };
zoomButton.onclick = () => { closeUp = !closeUp; showAngle(turnIndex); };
dragZone.ondblclick = zoomButton.onclick;

/* Upgraded Smooth-Normal Phong Stylized 3D Bouquet Studio */
let updateModel = null;
let isPhotoMode = () => true;

try { updateModel = startStudio(); } catch (e) { console.warn(e); }
const updateModelAvailable = !!updateModel;
if (!updateModel) {
  for (const id of ['bloom3d', 'mode']) document.getElementById(id).hidden = true;
  bundle.hidden = false;
  closer.onclick = () => setPhotoZoom(!photoZoom);
  spin.onclick = () => setPhotoZoom(false);
  updateModel = () => {};
}

function startStudio() {
  const canvas = document.querySelector('#bloom3d');
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;

  const prog = gl.createProgram();
  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(prog, s);
  }
  shader(gl.VERTEX_SHADER, `
    attribute vec3 position, normal, color;
    uniform vec4 cam;
    varying vec3 vNorm, vCol;
    void main() {
      float a = cam.x, b = cam.y;
      mat3 rot = mat3(1.,0.,0., 0.,cos(b),sin(b), 0.,-sin(b),cos(b)) *
                 mat3(cos(a),0.,-sin(a), 0.,1.,0., sin(a),0.,cos(a));
      vec3 p = rot * position;
      vNorm = rot * normal;
      vCol = color;
      gl_Position = vec4(p.x * cam.z, (p.y + .03) * cam.w, -p.z * .22, 1. - p.z * .075);
    }
  `);
  shader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 vNorm, vCol;
    void main() {
      vec3 n = normalize(gl_FrontFacing ? vNorm : -vNorm);
      vec3 L = normalize(vec3(-.58, .92, .75));
      vec3 L2 = normalize(vec3(.65, .25, .45));
      float diff = max(dot(n, L), 0.0);
      float wrap = max((dot(n, L) + 0.45) / 1.45, 0.0);
      float fill = max(dot(n, L2), 0.0) * 0.14;
      float hemi = 0.5 + 0.5 * n.y;
      vec3 halfV = normalize(L + vec3(0.0, 0.0, 1.0));
      float spec = pow(max(dot(n, halfV), 0.0), 28.0) * 0.16;
      float rim = pow(1.0 - abs(n.z), 2.5) * 0.11;
      vec3 lit = vCol * (0.64 + 0.34 * wrap + 0.08 * hemi + fill)
               + vec3(1.0, 0.96, 0.91) * (spec + diff * 0.04)
               + mix(vCol, vec3(1.0, 0.97, 0.93), 0.55) * rim;
      gl_FragColor = vec4(lit, 1.0);
    }
  `);

  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);

  const buffer = gl.createBuffer();
  const uni = gl.getUniformLocation(prog, 'cam');
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  ['position', 'normal', 'color'].forEach((n, i) => {
    const a = gl.getAttribLocation(prog, n);
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, i * 12);
  });

  let count = 0, yaw = 0, pitch = 0.29, drag = null, zoom = 1, photo = true, active = '', handle = 0;
  isPhotoMode = () => photo;

  const tau = 2 * Math.PI, { sin, cos } = Math;
  const add = (a, b, t = 1) => [a[0] + t * b[0], a[1] + t * b[1], a[2] + t * b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const m = Math.hypot(a[0], a[1], a[2]); return m > 1e-6 ? [a[0] / m, a[1] / m, a[2] / m] : [0, 0, 1]; };
  const up = [0, 1, 0], white = [1, 1, 1];
  const rad = (a, y = 0) => [sin(a), y, cos(a)];
  const mix = (a, b, t) => add(mul(a, 1 - t), b, t);
  const hex = s => s.replace('#', '').match(/../g).map(x => parseInt(x, 16) / 255);

  function build(k, j) {
    let seed = 123 + k * 11 + j;
    const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
    let store = new Float32Array(900000), len = 0;

    function pushVert(v, n) {
      if (len + 9 >= store.length) {
        const larger = new Float32Array(store.length * 2);
        larger.set(store);
        store = larger;
      }
      store[len++] = v[0]; store[len++] = v[1]; store[len++] = v[2];
      store[len++] = n[0]; store[len++] = n[1]; store[len++] = n[2];
      store[len++] = v[3]; store[len++] = v[4]; store[len++] = v[5];
    }

    function patch(n, m, fn) {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const row = [];
        for (let l = 0; l <= m; l++) row.push(fn(i / n, l / m));
        pts.push(row);
      }
      const norms = [];
      for (let i = 0; i <= n; i++) {
        const nrow = [];
        const i0 = Math.max(0, i - 1), i1 = Math.min(n, i + 1);
        for (let l = 0; l <= m; l++) {
          const l0 = Math.max(0, l - 1), l1 = Math.min(m, l + 1);
          const du = sub(pts[i1][l], pts[i0][l]);
          const dv = sub(pts[i][l1], pts[i][l0]);
          let nm = cross(du, dv);
          if (Math.hypot(nm[0], nm[1], nm[2]) < 1e-6) nm = [0, 1, 0];
          nrow.push(unit(nm));
        }
        norms.push(nrow);
      }
      for (let i = 1; i <= n; i++) {
        for (let l = 1; l <= m; l++) {
          pushVert(pts[i - 1][l - 1], norms[i - 1][l - 1]);
          pushVert(pts[i][l - 1], norms[i][l - 1]);
          pushVert(pts[i][l], norms[i][l]);
          pushVert(pts[i - 1][l - 1], norms[i - 1][l - 1]);
          pushVert(pts[i][l], norms[i][l]);
          pushVert(pts[i - 1][l], norms[i - 1][l]);
        }
      }
    }

    function tube(a, b, r, c) {
      patch(1, 8, (u, v) => [...add(mix(a, b, u), rad(v * tau), r), ...c]);
    }
    function basis(n) {
      const x = unit(cross(n, Math.abs(n[1]) > 0.91 ? [0, 0, 1] : up));
      return [x, cross(n, x)];
    }

    function flower(o, n, r, col, modeNum, angle, centerCol) {
      const [x, y] = basis(n), vec = a => add(mul(x, cos(a)), y, sin(a));
      const small = modeNum === 0, rose = modeNum === 1, tulip = modeNum === 2, daisy = modeNum === 3, lily = modeNum === 4;
      const number = small ? 5 : rose ? 22 : tulip ? 7 : daisy ? 22 : lily ? 6 : 13;
      for (let l = 0; l < number; l++) {
        const a = angle + (rose ? l * 2.4 : l * tau / number);
        const d = vec(a), side = vec(a + tau / 4), q = l / number;
        const color = mul(col, 0.88 + rand() * 0.18), length = r * (0.91 + 0.16 * rand());
        patch(small ? 4 : 8, small ? 4 : 7, (u, v) => {
          const w = v * 2 - 1;
          const shape = Math.pow(Math.max(0, sin(Math.PI * (u * 0.97 + 0.01))), lily ? 0.85 : 0.52);
          const spread = small ? 0.52 : rose ? 0.50 : tulip ? 0.49 : daisy ? 0.145 : lily ? 0.34 : 0.27;
          const width = shape * spread * (rose ? 1 - 0.66 * q : 1);
          const reach = rose ? (0.07 + u * (0.97 - 0.88 * q)) : tulip ? 0.12 + 0.49 * sin(u * 2.55) : u;
          const z = rose ? u * (0.57 + 0.46 * q) + 0.25 * sin(u * 3) - w * w * 0.09
            : tulip ? u * 1.42 - 0.15 * w * w
            : small ? 0.14 * u + 0.2 * w * w * shape
            : 0.34 * sin(u * 2.2) + 0.13 * w * w + sin(a * 9) * u * 0.14;
          const point = add(add(add(o, d, length * reach), side, length * width * w), n, length * z);
          return [...point, ...mul(color, (0.62 + 0.4 * u) * (1 - 0.08 * w * w))];
        });
      }
      if (!rose && !tulip) {
        const center = small ? 0.16 : daisy ? 0.37 : 0.135;
        const cCol = centerCol || (daisy && k === 3 ? [0.34, 0.18, 0.05] : [0.98, 0.77, 0.24]);
        patch(3, small ? 6 : 16, (u, v) => [
          ...add(add(o, vec(tau * v), r * center * cos(u * 1.55)), n, r * (0.11 + center * sin(u * 1.55))),
          ...mul(cCol, 0.8 + rand() * 0.22)
        ]);
      }
    }

    const base = hex(products[k][4]);
    const paper = mix(hex(products[k][2]), base, 0.18);
    const silk = mix(base, [0.58, 0.52, 0.55], 0.12);
    const N = stems[j], R = [0.65, 0.84, 1.03][j];
    const cluster = [5, 11, 14, 15].includes(k);
    const modeNum = [1, 1, 4, 3, 2, 0, 1, 3, 1, 3, 1, 0, 1, 4, 0, 0, 3, 1, 2, 4][k];

    for (let i = 0; i < N; i++) {
      const t = N === 3 ? 0.58 : Math.sqrt(i / (N - 1));
      const a = i * 2.39996 + 0.2;
      const h = 1.10 - 0.46 * t * t + (rand() - 0.5) * 0.09;
      const o = mul(rad(a), t * R * 0.815); o[1] = h;
      const n = unit(rad(a, 1 / (t * 1.4 + 0.001)));
      const r = [0.412, 0.389, 0.307][j];
      const stem = mul(rad(a + 3), 0.07 + 0.12 * t); stem[1] = -1.49 + rand() * 0.11;
      const joint = mul(rad(a), 0.085); joint[1] = -0.52;
      tube(stem, joint, 0.023, [0.31, 0.42, 0.14]);
      tube(joint, o, 0.021, [0.29, 0.43, 0.13]);
      const color = k === 16 ? hex(['ee92ae', 'ffce82', 'b398ef', 'fffcf4'][i % 4]) : base;
      if (cluster) {
        const [x, y] = basis(n), spike = k === 11 || k === 14 || k === 15;
        const num = spike ? 12 : 28;
        for (let z = 0; z < num; z++) {
          const ph = z * 2.4, ct = 1 - z / num * 1.32, f = Math.sqrt(Math.max(0, 1 - ct * ct));
          const axis = add(add(mul(n, ct), x, f * cos(ph)), y, f * sin(ph));
          const center = spike ? add(add(o, n, r * (z / num * 1.46 - 0.12)), rad(ph), r * 0.18) : add(o, axis, r * 0.79);
          flower(center, spike ? unit(add(n, rad(ph))) : axis, r * (spike ? (k === 15 ? 0.44 : 0.25) : 0.355), mix(color, white, rand() * 0.36), 0, rand() * 6);
        }
      } else {
        flower(o, n, r, color, modeNum, rand() * tau);
      }
    }

    // Companion mini white daisies for Sunflower bouquet (k===3) so 3D matches description!
    if (k === 3) {
      const miniCount = [6, 10, 14][j];
      for (let d = 0; d < miniCount; d++) {
        const a = d * 2.39996 + 1.1;
        const rt = 0.55 + 0.42 * ((d + 0.5) / miniCount);
        const o = mul(rad(a), rt * R * 0.94);
        o[1] = 0.95 - 0.38 * rt * rt + (rand() - 0.5) * 0.08;
        const n = unit(rad(a, 1 / (rt * 1.5 + 0.1)));
        flower(o, n, 0.135, [0.99, 0.98, 0.95], 0, rand() * tau, [0.98, 0.78, 0.18]);
      }
    }

    // Foliage leaves
    for (let l = 0; l < 19; l++) {
      const a = tau * l / 19, v = rad(a + tau / 4), h = 0.47 + rand() * 0.31;
      patch(7, 4, (u, z) => {
        const w = z * 2 - 1, f = sin(u * 3.14);
        return [...add(mul(rad(a, 0), R * (0.38 + 0.73 * u)), v, 0.18 * f * w).map((b, i) => i === 1 ? 0.01 + h * u + 0.13 * f - 0.09 * Math.abs(w) * f : b), ...mul([0.23, 0.44, 0.18], 0.66 + 0.44 * u + 0.08 * w)];
      });
    }

    // Pleated wrapping sheets
    for (let i = 0; i < 9; i++) {
      const a = tau * i / 9;
      patch(6, 16, (u, v) => {
        const phi = a + (v - 0.5) * 1.19 + 0.17 * u;
        const edge = 0.48 - 0.23 * cos(phi) + 0.18 * (1 - Math.abs(v - 0.5) * 2);
        const r = 0.14 + u * (R * 1.07 + 0.085 + 0.105 * cos(6 * v) + 0.027 * sin(12 * v));
        const pos = mul(rad(phi), r); pos[1] = -0.61 + u * (edge + 0.61);
        return [...pos, ...mul(paper, 0.80 + 0.20 * u + 0.04 * cos(v * 7))];
      });
    }
    patch(4, 60, (u, v) => {
      const r = 0.13 + u * (0.16 + 0.035 * sin(11 * v * tau));
      return [...mul(rad(v * tau), r).map((x, i) => i === 1 ? -0.56 - u * (0.45 + 0.04 * sin(5 * v * tau)) : x), ...paper];
    });
    patch(2, 36, (u, v) => [...mul(rad(v * tau), 0.213).map((x, i) => i === 1 ? -0.65 + u * 0.16 : x), ...silk]);
    for (const s of [-1, 1]) {
      patch(36, 8, (u, v) => {
        const a = tau * u, w = v - 0.5;
        return [s * (0.055 + 0.48 * sin(a / 2)), -0.57 + 0.19 * sin(a / 2) + 0.115 * sin(a) + w * 0.18, 0.275 + 0.095 * cos(a / 2) + w * 0.105 + 0.025 * sin(v * 3.14), ...mul(silk, 0.86 + 0.15 * sin(v * 3.14))];
      });
      patch(20, 6, (u, v) => [s * (0.055 + 0.38 * u + 0.09 * sin(5 * u) + (v - 0.5) * 0.16), -0.59 - u * (0.67 + s * 0.08) + 0.09 * (u ** 8) * (1 - Math.abs(2 * v - 1)), 0.29 + 0.1 * sin(u * 7) + 0.06 * v, ...silk]);
    }
    patch(10, 16, (u, v) => [0.12 * cos(v * tau) * sin(u * Math.PI), -0.56 + 0.105 * cos(u * Math.PI), 0.32 + 0.097 * sin(v * tau) * sin(u * Math.PI), ...silk]);

    gl.bufferData(gl.ARRAY_BUFFER, store.subarray(0, len), gl.STATIC_DRAW);
    count = len / 9;
  }

  function paint() {
    if (photo || detail.hidden || selected >= 20) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const d = Math.min(2, devicePixelRatio);
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const s = Math.min(w / 2.94, h / 3.55) * 2 * zoom;
    gl.uniform4f(uni, yaw, pitch, s / w, s / h);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  }

  function refresh() { cancelAnimationFrame(handle); handle = requestAnimationFrame(paint); }
  function turn(dx, dy) { yaw += dx; pitch = Math.max(-0.27, Math.min(1.08, pitch + dy)); refresh(); }

  canvas.onpointerdown = e => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = e => { if (!drag) return; turn((e.clientX - drag[0]) * 0.012, (e.clientY - drag[1]) * 0.007); drag = [e.clientX, e.clientY]; };
  canvas.onlostpointercapture = () => { drag = null; };
  canvas.onkeydown = e => {
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -0.25 : e.key === 'ArrowRight' ? 0.25 : 0, e.key === 'ArrowDown' ? 0.12 : e.key === 'ArrowUp' ? -0.12 : 0);
    }
  };

  spin.onclick = () => {
    if (photo) { setPhotoZoom(false); return; }
    yaw = 0; pitch = 0.29; zoom = 1;
    closer.textContent = '+';
    closer.setAttribute('aria-label', 'Yakınlaştır');
    refresh();
  };
  closer.onclick = () => {
    if (photo) { setPhotoZoom(!photoZoom); return; }
    zoom = zoom === 1 ? 1.34 : 1;
    closer.textContent = zoom === 1 ? '+' : '−';
    closer.setAttribute('aria-label', zoom === 1 ? 'Yakınlaştır' : 'Uzaklaştır');
    refresh();
  };

  function setView(flag) {
    photo = flag;
    canvas.hidden = photo;
    bundle.hidden = !photo;
    if (photo) {
      setPhotoZoom(false);
      closer.hidden = false;
      spin.hidden = true;
      hint3d.hidden = false;
      hint3d.textContent = 'Yakınlaştırmak için görsele tıkla';
      mode.textContent = 'Stilize 3D';
    } else {
      closer.hidden = false;
      spin.hidden = false;
      closer.textContent = zoom === 1 ? '+' : '−';
      hint3d.hidden = false;
      hint3d.textContent = '↔ Sürükleyerek çevir';
      mode.textContent = 'Fotoğraf';
      refresh();
    }
  }

  resetPhoto = () => setView(true);
  resetPhoto();
  mode.onclick = () => {
    if (photo) updateModel(selected, tier, true);
    setView(!photo);
  };
  new ResizeObserver(refresh).observe(canvas);

  return (k, j, force = false) => {
    if (k >= 20) return;
    if (photo && !force) return;
    if (active === k + '-' + j) return;
    if (!active.startsWith(k + '-')) { yaw = 0; pitch = 0.29; zoom = 1; }
    active = k + '-' + j;
    build(k, j);
    refresh();
  };
}

go(0);
render();
if (location.hash.startsWith('#buket/') || location.hash.startsWith('#urun/')) showRoute();
