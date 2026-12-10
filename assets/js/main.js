(function () {
'use strict';
class Component {
  componentDidMount() {
    this._initPreview();
    this._initFloat();
    this._initFab();
    this._initMarquee();
    this._initLightbox();
  }
  _initLightbox() {
    const lb = document.querySelector('[data-lb]');
    const gal = document.querySelector('[data-marquee]');
    if (!lb || !gal) return;
    const img = lb.querySelector('img'), x = lb.querySelector('.lb-x'), cta = lb.querySelector('.lb-cta');
    let last = null, t = 0;
    const html = document.documentElement;
    const open = (b) => {
      last = b;
      img.src = b.getAttribute('data-src') || '';
      img.alt = b.getAttribute('data-alt') || '';
      if (cta) {
        const h = b.getAttribute('data-href');
        if (h) { cta.href = h; cta.setAttribute('aria-label', cta.textContent.replace(/[→\s]+$/, '') + ': ' + (b.getAttribute('aria-label') || '').replace(/^[^:]*:\s*/, '')); cta.hidden = false; } else { cta.hidden = true; cta.removeAttribute('href'); }
      }
      lb.classList.add('open');
      html.style.overflow = 'hidden';
      requestAnimationFrame(() => lb.classList.add('show'));
      x.focus();
    };
    const close = () => {
      if (!lb.classList.contains('open')) return;
      lb.classList.remove('show');
      html.style.overflow = '';
      const done = () => { lb.classList.remove('open'); img.removeAttribute('src'); };
      clearTimeout(t); t = setTimeout(done, 260);
      if (last) try { last.focus({ preventScroll: true }); } catch (e) {}
    };
    gal.addEventListener('click', (e) => {
      const b = e.target.closest ? e.target.closest('.tile-a') : null;
      if (b) open(b);
    });
    lb.addEventListener('click', close);
    x.addEventListener('click', (e) => { e.stopPropagation(); close(); });
    if (cta) cta.addEventListener('click', (e) => e.stopPropagation());
    this._lbKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', this._lbKey);
  }

  _initFab() {
    const fab = document.querySelector('[data-fab]');
    const sec = document.getElementById('projetos');
    const top = document.querySelector('.first-screen');
    if (!fab || !sec || !top) return;
    const lab = fab.querySelector('.fab-t'), ico = fab.querySelector('.fab-i');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduce ? 'auto' : 'smooth';
    let mode = 'go';
    const set = (m) => {
      if (m === mode) return;
      mode = m;
      fab.setAttribute('data-mode', m);
      lab.textContent = fab.getAttribute(m === 'top' ? 'data-l2' : 'data-l1');
      ico.textContent = m === 'top' ? '↑' : '↓';
      fab.setAttribute('aria-label', fab.getAttribute(m === 'top' ? 'data-a2' : 'data-a1'));
    };
    const check = () => { set(sec.getBoundingClientRect().top <= window.innerHeight * 0.5 ? 'top' : 'go'); };
    window.addEventListener('scroll', check, true);
    window.addEventListener('resize', check);
    fab.addEventListener('click', () => {
      (mode === 'top' ? top : sec).scrollIntoView({ behavior: behavior, block: 'start' });
    });
    check();
  }
  _initFloat() {
    const h = document.querySelector('.hero-h1');
    if (!h || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, inside = false;
    const step = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      h.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
      if (inside || Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) raf = requestAnimationFrame(step);
      else { raf = 0; h.style.transform = ''; x = y = 0; }
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(step); };
    h.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = h.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / (r.width || 1)) * 2 - 1;
      const ny = ((e.clientY - r.top) / (r.height || 1)) * 2 - 1;
      inside = true; tx = nx * 14; ty = ny * 8; go();
    });
    h.addEventListener('pointerleave', () => { inside = false; tx = 0; ty = 0; go(); });
  }
  _initPreview() {
    const box = document.querySelector('[data-projects]');
    const card = box && box.querySelector('[data-preview]');
    if (!box || !card) return;
    let mouseOk = true;
    const ptr = (e) => { mouseOk = e.pointerType !== 'touch'; };
    const img = card.querySelector('img');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const W = 360, H = 270;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false, boxW = box.offsetWidth;
    const local = (e) => {
      const r = box.getBoundingClientRect();
      const s = (box.offsetWidth ? r.width / box.offsetWidth : 1) || 1;
      return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s, w: box.offsetWidth };
    };
    const draw = () => {
      const px = x;
      const k = reduce ? 1 : 0.18;
      x += (tx - x) * k; y += (ty - y) * k;
      const ox = (x + 24 + W > boxW - 8) ? -W - 24 : 24;
      const tilt = reduce ? 0 : Math.max(-6, Math.min(6, (x - px) * 0.5));
      card.style.transform = 'translate3d(' + (x + ox) + 'px,' + (y - H / 2) + 'px,0) rotate(' + tilt + 'deg)';
      raf = on ? requestAnimationFrame(draw) : 0;
    };
    Array.prototype.forEach.call(box.querySelectorAll('.row'), (r) => { const u = r.getAttribute('data-img'); if (u) { const i = new Image(); i.src = u; } });
    const over = (e) => {
      const row = e.target && e.target.closest ? e.target.closest('.row') : null;
      if (!row) { if (on) out(); return; }
      if (!mouseOk) return;
      const u = row.getAttribute('data-img');
      if (u && img.getAttribute('src') !== u) img.setAttribute('src', u);
      if (!on) {
        const p = local(e); tx = x = p.x; ty = y = p.y; boxW = p.w;
        on = true; card.style.opacity = '1';
        if (!raf) raf = requestAnimationFrame(draw);
      }
    };
    const move = (e) => { const p = local(e); tx = p.x; ty = p.y; };
    const out = () => { on = false; card.style.opacity = '0'; };
    box.addEventListener('pointerdown', ptr);
    box.addEventListener('pointermove', ptr);
    box.addEventListener('mouseover', over);
    box.addEventListener('mousemove', move);
    box.addEventListener('mouseleave', out);
    document.documentElement.addEventListener('mouseleave', out);
    this._prevOff = () => {
      box.removeEventListener('pointerdown', ptr);
      box.removeEventListener('pointermove', ptr);
      box.removeEventListener('mouseover', over);
      box.removeEventListener('mousemove', move);
      box.removeEventListener('mouseleave', out);
      document.documentElement.removeEventListener('mouseleave', out);
      if (raf) cancelAnimationFrame(raf);
    };
  }
  _initMarquee() {
    const el = document.querySelector('[data-marquee]');
    if (!el || !el.firstElementChild) return;
    const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const pb = document.querySelector('[data-mq-pause]');
    if (mq && mq.matches) { if (pb && pb.parentElement) pb.parentElement.style.display = 'none'; return; }
    let paused = false, focused = false;
    if (pb) pb.addEventListener('click', () => {
      paused = !paused;
      pb.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pb.setAttribute('aria-label', pb.getAttribute(paused ? 'data-l2' : 'data-l1'));
    });
    el.addEventListener('focusin', () => { focused = true; });
    el.addEventListener('focusout', () => { focused = false; });
    const track = el.firstElementChild;
    const period = () => ((el.scrollWidth + (parseFloat(getComputedStyle(track).columnGap) || 0)) / 3);
    let pos = period();
    el.scrollLeft = pos;
    let hover = false, dragging = false, pending = false, moved = false, hold = 0, startX = 0, startLeft = 0, last = performance.now();
    const bump = (ms) => { hold = performance.now() + ms; };
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });
    el.addEventListener('pointerdown', (e) => {
      bump(2500);
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      pending = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    });
    el.addEventListener('pointermove', (e) => {
      if (pending && !dragging && Math.abs(e.clientX - startX) > 6) {
        dragging = true; moved = true;
        el.classList.add('dragging');
        try { el.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (dragging) el.scrollLeft = startLeft - (e.clientX - startX);
    });
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    const end = () => { pending = false; if (dragging) { dragging = false; el.classList.remove('dragging'); bump(1500); } };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', () => bump(2000), { passive: true });
    const tick = (t) => {
      const dt = Math.min(64, t - last) / 1000; last = t;
      const p = period();
      if (Math.abs(el.scrollLeft - pos) > 2) { pos = el.scrollLeft; bump(1500); }
      if (!dragging && !hover && !paused && !focused && performance.now() > hold) pos += 24 * dt;
      if (pos >= 2 * p) pos -= p; else if (pos <= 0) pos += p;
      if (Math.abs(el.scrollLeft - pos) > 0.01) el.scrollLeft = pos;
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  componentWillUnmount() {
    if (this._prevOff) this._prevOff();
    if (this._raf) cancelAnimationFrame(this._raf);
    if (this._lbKey) document.removeEventListener('keydown', this._lbKey);
  }
}
var c = new Component();
c.componentDidMount();
// filtros da lista de projetos
var fbtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
var items = Array.prototype.slice.call(document.querySelectorAll('[data-projects] [data-cats]'));
var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
function applyFilter(f) {
  var n = 0;
  items.forEach(function (el) {
    var show = f === 'todos' || el.getAttribute('data-cats').split(' ').indexOf(f) !== -1;
    el.classList.toggle('is-hidden', !show);
    if (show) { var num = el.querySelector('.p-num'); if (num) num.textContent = pad(++n); }
  });
  fbtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false'); });
  var card = document.querySelector('[data-preview]'); if (card) card.style.opacity = '0';
}
fbtns.forEach(function (b) { b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter')); }); });
// copiar e-mail
var cb = document.querySelector('[data-copy]');
if (cb) {
  var lab = cb.querySelector('[data-copy-label]'), orig = lab ? lab.textContent : '', tm = 0;
  cb.addEventListener('click', function () {
    var v = cb.getAttribute('data-copy');
    var fallback = function () {
      try { var t = document.createElement('textarea'); t.value = v; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); } catch (e) {}
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).catch(fallback); else fallback();
    } catch (e) { fallback(); }
    if (lab) { lab.textContent = cb.getAttribute('data-done'); clearTimeout(tm); tm = setTimeout(function () { lab.textContent = orig; }, 2000); }
  });
}
})();
