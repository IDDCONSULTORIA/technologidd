/* Technologidd · Tráiler animado (30 s)
   Motion design hecho con HTML/CSS: bloques de color, tipografía grande, tarjetas, portátil con proyectos reales.
   El reloj es la pista de música; cada fotograma se calcula a partir del segundo exacto (se puede reproducir,
   saltar a cualquier punto y grabar fotograma a fotograma). Los textos salen en el idioma de la web. */
(() => {
  const root = document.getElementById('trailer');
  if (!root) return;
  const stage = root.querySelector('.tl-stage');
  const audio = root.querySelector('audio');
  const T = k => (window.TGD ? TGD.t(k) : k);
  const DUR = 30.25;

  /* ---------- utilidades de animación ---------- */
  const EASE = {
    out: p => 1 - Math.pow(1 - p, 3),
    out5: p => 1 - Math.pow(1 - p, 5),
    back: p => { const c = 1.55; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
    io: p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    lin: p => p
  };
  // progreso 0→1 de una animación que empieza en «a» y dura «d»
  const k = (t, a, d, e = 'out') => (t <= a ? 0 : t >= a + d ? 1 : EASE[e]((t - a) / d));
  const mix = (a, b, p) => a + (b - a) * p;
  const css = (el, o) => { for (const p in o) el.style[p] = o[p]; };
  // entrada de una línea de texto que sube desde su máscara
  const rise = (el, t, a, d = 0.55) => { const p = k(t, a, d, 'out5'); css(el, { transform: `translateY(${mix(105, 0, p)}%)`, opacity: p > 0 ? 1 : 0 }); };
  const pop = (el, t, a, d = 0.6) => { const p = k(t, a, d, 'back'); css(el, { transform: `scale(${mix(0.6, 1, p)})`, opacity: Math.min(1, k(t, a, d * 0.5)) }); };
  const fade = (el, t, a, d = 0.4) => { el.style.opacity = k(t, a, d); };

  /* ---------- plantilla ---------- */
  const ic = id => `<svg class="tl-ic" aria-hidden="true"><use href="#${id}"/></svg>`;
  const ln = (key, cls = '') => `<span class="tl-ln ${cls}"><span data-k="${key}"></span></span>`;
  const laptop = (cls = '') => `<div class="tl-laptop ${cls}"><div class="tl-screen"><div class="tl-vids"></div></div><div class="tl-base"></div></div>`;
  const FOLDER = '<svg viewBox="0 0 120 96" class="tl-folder" aria-hidden="true"><path d="M8 10a8 8 0 0 1 8-8h30l10 11h48a8 8 0 0 1 8 8v8H8z" fill="#00A79D"/><rect x="4" y="24" width="112" height="70" rx="9" fill="#2EE6D6"/></svg>';
  const DOC = n => `<div class="tl-doc d${n}"><i></i><i></i><i></i><i></i><b></b></div>`;
  const CURSOR = '<svg viewBox="0 0 24 24" class="tl-cursor" aria-hidden="true"><path d="M5 3l14 8-6.5 1.5L9 19z" fill="#fff" stroke="#041A24" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  const SERV = [['i-doc', 'sol.1h', 'digitalizacion'], ['i-flow', 'sol.2h', 'protocolos'], ['i-bolt', 'sol.3h', 'pildoras'], ['i-path', 'sol.4h', 'cursos'], ['i-camera', 'sol.5h', 'audiovisual'], ['i-branch', 'sol.6h', 'interactivos']];
  const WORDS = ['tr.w1', 'tr.w2', 'tr.w3', 'tr.w4', 'tr.w5'];

  stage.innerHTML = `
  <section class="tl-sc s1 deep">
    <div class="tl-col">${ln('tr.o1', 'h1')}${ln('tr.o2', 'h1')}${ln('tr.o3', 'h1')}</div>
    <div class="tl-pile">${DOC(1)}${DOC(2)}${DOC(3)}<div class="tl-fold">${FOLDER}</div></div>
  </section>
  <section class="tl-sc s2 cream">
    <div class="tl-col">${ln('tr.o4', 'h1 dark')}
      <div class="tl-card prog"><span class="tl-lbl" data-k="tr.p0"></span><b class="tl-pct">0%</b><i class="tl-bar"><i></i></i></div>
    </div>
    <div class="tl-col r">${ln('tr.q1', 'h2 teal')}${ln('tr.q2', 'h2 teal')}${ln('tr.q3', 'h2 teal')}</div>
  </section>
  <section class="tl-sc s3 mint">
    <img class="tl-logo dark" src="assets/technologidd-logo-principal.svg" alt="" width="598" height="126">
    <div class="tl-sub">${ln('tr.sub', 'h3 dark')}</div>
  </section>
  <section class="tl-sc s4 deep">
    <div class="tl-top">${ln('tr.b1', 'h2')}${ln('tr.b2', 'h1 mint')}</div>
    ${laptop('l4')}
  </section>
  <section class="tl-sc s5 petrol">
    <div class="tl-list"><span class="tl-kick" data-k="sol.label"></span>
      ${SERV.map(([i, key]) => `<div class="tl-item">${ic(i)}<span data-k="${key}"></span></div>`).join('')}
    </div>
    ${laptop('l5')}
  </section>
  <section class="tl-sc s6 cream">
    <div class="tl-col">${ln('tr.d1', 'h1 dark')}<p class="tl-p" data-k="tr.d2"></p></div>
    <div class="tl-quiz">
      <span class="tl-qk" data-k="tr.qk"></span><p class="tl-qq" data-k="tr.qq"></p>
      <div class="tl-opt o1"><i></i><span data-k="tr.qa1"></span></div>
      <div class="tl-opt o2"><i>${ic('i-check')}</i><span data-k="tr.qa2"></span></div>
      <div class="tl-opt o3"><i></i><span data-k="tr.qa3"></span></div>
      <div class="tl-ok" data-k="tr.qok"></div>
      ${CURSOR}
    </div>
    <div class="tl-score"><b>6/6</b><span data-k="tr.qs"></span></div>
  </section>
  <section class="tl-sc s7">
    <div class="tl-half"><div class="tl-vids"></div></div>
    <div class="tl-col r deep">${ln('tr.v1', 'h1')}${ln('tr.v2', 'h2 mint')}${ln('tr.v3', 'h2')}</div>
  </section>
  ${WORDS.map((w, i) => `<section class="tl-sc s8 w${i}">${ln(w, 'h0')}</section>`).join('')}
  <section class="tl-sc s9 deep"><div class="tl-mid">${ln('tr.t1', 'h1')}${ln('tr.t2', 'h1 mint')}</div></section>
  <section class="tl-sc s10 deep">
    <img class="tl-logo" src="assets/technologidd-logo-negativo.svg" alt="" width="598" height="126">
    <div class="tl-sub">${ln('tr.end', 'h3')}</div>
    <a class="cta-prop tl-cta" href="#contacto"><span class="cta-prop-ic" aria-hidden="true"><svg class="ic"><use href="#i-send"/></svg></span><span data-k="tr.cta"></span></a>
  </section>`;

  const $ = s => stage.querySelector(s);
  const $$ = (s, el = stage) => [...el.querySelectorAll(s)];
  const sc = $$('.tl-sc');
  const [S1, S2, S3, S4, S5, S6, S7] = sc;
  const S8 = sc.slice(7, 12), S9 = sc[12], S10 = sc[13];

  /* ---------- vídeos de los proyectos ---------- */
  const clipsEl = [];
  const addClip = (box, name, start, dur, off = 0) => {
    const v = document.createElement('video');
    v.src = `assets/trailer/${name}.mp4`; v.muted = true; v.playsInline = true; v.preload = window.TL_EXPORT ? 'auto' : 'none';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    box.append(v); clipsEl.push({ v, start, dur, off });
    return v;
  };
  addClip($('.l4 .tl-vids'), 'cursos', 7.6, 1.8);
  SERV.forEach(([, , clip], i) => addClip($('.l5 .tl-vids'), clip, 9.75 + i * 0.81, 0.85));
  addClip($('.s7 .tl-vids'), 'presentadora', 17.9, 1.45);
  addClip($('.s7 .tl-vids'), 'audiovisual', 19.35, 1.25);

  /* ---------- textos ---------- */
  const texts = () => { $$('[data-k]').forEach(el => { el.textContent = T(el.dataset.k); }); };
  texts();

  /* ---------- escenas: cada una se dibuja según el segundo «t» ---------- */
  const SCENES = [
    // [inicio, fin, elemento, transición de entrada, dibujo]
    [0, 2.45, S1, null, (t) => {
      $$('.s1 .tl-ln').forEach((l, i) => rise(l, t, 0.25 + i * 0.5));
      $$('.s1 .tl-doc').forEach((d, i) => { const p = k(t, 0.15 + i * 0.28, 0.7, 'back'); css(d, { transform: `translate(${mix(30, 0, p)}cqw, ${mix(-40, 0, p)}cqw) rotate(${mix(-25, [-8, 5, -2][i], p)}deg)`, opacity: k(t, 0.15 + i * 0.28, 0.2) }); });
      const f = k(t, 1.0, 0.7, 'back'); css($('.s1 .tl-fold'), { transform: `translateY(${mix(30, 0, f)}cqw) scale(${mix(0.7, 1, f)})`, opacity: k(t, 1.0, 0.2) });
    }],
    [2.45, 4.95, S2, 'up', (t) => {
      const l = t - 2.45;
      rise($('.s2 .h1'), l, 0.15);
      pop($('.s2 .prog'), l, 0.55, 0.6);
      const b = k(l, 0.9, 1.0, 'out') * 0.12; $('.s2 .tl-bar>i').style.transform = `scaleX(${b})`; $('.s2 .tl-pct').textContent = Math.round(b * 100) + '%';
      $$('.s2 .r .tl-ln').forEach((x, i) => rise(x, l, 0.75 + i * 0.4));
    }],
    [4.95, 7.25, S3, 'circle', (t) => {
      const l = t - 4.95, p = k(l, 0.12, 0.75, 'back');
      css($('.s3 .tl-logo'), { transform: `scale(${mix(0.82, 1, p)})`, opacity: k(l, 0.12, 0.3) });
      rise($('.s3 .tl-ln'), l, 0.7);
    }],
    [7.25, 9.4, S4, 'left', (t) => {
      const l = t - 7.25;
      $$('.s4 .tl-ln').forEach((x, i) => rise(x, l, 0.12 + i * 0.3));
      const p = k(l, 0.35, 0.9, 'out5'); css($('.l4'), { transform: `translate(-50%, ${mix(60, 0, p)}%) perspective(120cqw) rotateX(${mix(18, 6, p)}deg)` });
    }],
    [9.4, 14.6, S5, 'up', (t) => {
      const l = t - 9.4;
      fade($('.s5 .tl-kick'), l, 0.05, 0.3);
      const items = $$('.s5 .tl-item'), act = Math.min(5, Math.floor(Math.max(0, l - 0.35) / 0.81));
      items.forEach((it, i) => { const p = k(l, 0.05 + i * 0.07, 0.45, 'out5'); css(it, { transform: `translateX(${mix(-14, 0, p)}cqw)`, opacity: p }); it.classList.toggle('on', l > 0.35 && i === act); it.classList.toggle('done', l > 0.35 && i < act); });
      const p = k(l, 0.15, 0.7, 'out5'); css($('.l5'), { transform: `translateX(${mix(40, 0, p)}cqw) perspective(120cqw) rotateY(-9deg) rotateX(4deg)` });
    }],
    [14.6, 17.9, S6, 'left', (t) => {
      const l = t - 14.6;
      rise($('.s6 .h1'), l, 0.1); fade($('.s6 .tl-p'), l, 0.5);
      pop($('.s6 .tl-quiz'), l, 0.2, 0.6);
      $$('.s6 .tl-opt').forEach((o, i) => { fade(o, l, 0.45 + i * 0.12, 0.3); });
      const c = $('.s6 .tl-cursor'), mv = k(l, 0.8, 0.7, 'io');
      css(c, { left: mix(92, 48, mv) + '%', top: mix(98, 60, mv) + '%', opacity: k(l, 0.75, 0.15) * (1 - k(l, 2.4, 0.2)), transform: `scale(${l > 1.55 && l < 1.7 ? 0.85 : 1})` });
      $('.s6 .o2').classList.toggle('picked', l > 1.6);
      const ok = $('.s6 .tl-ok'); css(ok, { opacity: k(l, 1.75, 0.3), transform: `translateY(${mix(8, 0, k(l, 1.75, 0.45))}px)` });
      pop($('.s6 .tl-score'), l, 2.2, 0.6);
    }],
    [17.9, 20.6, S7, 'up', (t) => {
      const l = t - 17.9;
      $$('.s7 .tl-ln').forEach((x, i) => rise(x, l, 0.15 + i * 0.45));
      const p = k(l, 0, 0.6, 'out5'); css($('.s7 .tl-half'), { clipPath: `inset(0 ${mix(100, 0, p)}% 0 0)` });
      const [a, b] = $$('.s7 video'); const s = k(l, 1.45, 0.4, 'io');
      css(b, { clipPath: `circle(${s * 75}% at 50% 50%)` }); a.style.opacity = 1;
    }],
    ...[20.6, 21.3, 21.95, 22.6, 23.25].map((s, i, arr) => [s, i < 4 ? arr[i + 1] : 24.05, S8[i], ['left', 'up', 'right', 'down', 'left'][i], (t) => {
      const l = t - s, el = S8[i].querySelector('.tl-ln');
      const p = k(l, 0.05, 0.45, 'out5'); css(el, { transform: `translateY(${mix(70, 0, p)}%) scale(${mix(1.25, 1, p)})`, opacity: p, filter: `blur(${mix(10, 0, p)}px)` });
    }]),
    [24.05, 25.5, S9, 'up', (t) => { const l = t - 24.05; $$('.s9 .tl-ln').forEach((x, i) => rise(x, l, 0.08 + i * 0.32)); }],
    [25.5, DUR + 1, S10, 'circle', (t) => {
      const l = t - 25.5, p = k(l, 0.15, 0.8, 'back');
      css($('.s10 .tl-logo'), { transform: `scale(${mix(0.85, 1, p)})`, opacity: k(l, 0.15, 0.3) });
      rise($('.s10 .tl-ln'), l, 0.7);
      const c = k(l, 1.2, 0.6, 'back'); css($('.s10 .tl-cta'), { transform: `translateY(${mix(14, 0, c)}px) scale(${mix(0.92, 1, c)})`, opacity: k(l, 1.2, 0.3) });
    }]
  ];
  // transición de entrada (bloque de color que «barre» la escena anterior)
  const wipe = (el, type, l) => {
    const p = k(l, 0, 0.42, 'io'), q = (1 - p) * 100;
    el.style.clipPath = !type ? 'none' : type === 'circle' ? `circle(${p * 80}% at 50% 50%)` : type === 'left' ? `inset(0 ${q}% 0 0)` : type === 'right' ? `inset(0 0 0 ${q}%)` : type === 'up' ? `inset(${q}% 0 0 0)` : `inset(0 0 ${q}% 0)`;
  };

  /* ---------- dibujo de un fotograma ---------- */
  let seeking = false;
  const render = (t) => {
    SCENES.forEach(([s, e, el, type, draw], i) => {
      // una escena sigue visible mientras entra la siguiente (la barre por encima)
      const next = SCENES[i + 1], tail = next ? next[0] + 0.45 : e;
      const vis = t >= s && t < Math.max(e, tail);
      el.style.visibility = vis ? 'visible' : 'hidden';
      el.style.zIndex = i + 1;
      if (vis) { wipe(el, type, t - s); draw(t); }
    });
    // vídeos: en su tramo, sincronizados con el reloj
    clipsEl.forEach(c => {
      const want = t - c.start + c.off, on = t >= c.start - 0.05 && t < c.start + c.dur + 0.5;
      c.v.style.visibility = t >= c.start && t < c.start + c.dur + 0.45 ? 'visible' : 'hidden';
      if (!on) { if (!c.v.paused) c.v.pause(); return; }
      const w = Math.max(0, Math.min(want, (c.v.duration || c.dur) - 0.05));
      if (seeking || audio.paused) { if (Math.abs(c.v.currentTime - w) > 0.03) c.v.currentTime = w; if (!c.v.paused) c.v.pause(); }
      else { if (Math.abs(c.v.currentTime - w) > 0.2) c.v.currentTime = w; if (c.v.paused && want < (c.v.duration || c.dur)) c.v.play().catch(() => {}); }
    });
    paintBar(t);
  };

  /* ---------- controles ---------- */
  const track = root.querySelector('.tr-track'), fill = track.querySelector('i'), time = root.querySelector('.tr-time');
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function paintBar(t) { fill.style.width = (t / DUR * 100) + '%'; track.setAttribute('aria-valuenow', Math.round(t / DUR * 100)); time.textContent = fmt(t) + ' / ' + fmt(DUR); }
  const state = () => {
    root.classList.toggle('playing', !audio.paused && !audio.ended);
    root.classList.toggle('muted', audio.muted);
    root.classList.toggle('started', audio.currentTime > 0.05 && !audio.ended);
  };
  let raf = 0, userPaused = false;
  const loop = () => { render(audio.currentTime); raf = audio.paused ? 0 : requestAnimationFrame(loop); };
  const play = () => { warm(); if (audio.ended || audio.currentTime >= DUR - 0.05) audio.currentTime = 0; const p = audio.play(); if (p && p.catch) p.catch(() => {}); };
  audio.muted = true;
  audio.addEventListener('play', () => { state(); if (!raf) raf = requestAnimationFrame(loop); });
  ['pause', 'volumechange', 'ended'].forEach(ev => audio.addEventListener(ev, () => { state(); render(audio.currentTime); }));
  audio.addEventListener('ended', () => document.dispatchEvent(new CustomEvent('tgd:done')));
  const toggle = () => { if (audio.paused) { userPaused = false; play(); } else { userPaused = true; audio.pause(); } };
  root.querySelector('.tr-big').addEventListener('click', () => { userPaused = false; audio.muted = false; play(); });
  stage.addEventListener('click', e => { if (!e.target.closest('a')) toggle(); });
  root.querySelector('.tr-toggle').addEventListener('click', toggle);
  root.querySelector('.tr-snd').addEventListener('click', () => { audio.muted = !audio.muted; if (!audio.muted && audio.paused) { userPaused = false; play(); } });
  const seekTo = s => { audio.currentTime = Math.max(0, Math.min(DUR, s)); seeking = true; render(audio.currentTime); seeking = false; state(); };
  track.addEventListener('click', e => { const r = track.getBoundingClientRect(); seekTo((e.clientX - r.left) / r.width * DUR); });
  track.addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); seekTo(audio.currentTime + (e.key === 'ArrowRight' ? 3 : -3)); });
  // con «reducir movimiento» el tráiler espera a que se pulse play y enseña los servicios como imagen fija
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (REDUCE && !window.TL_EXPORT) { seeking = true; render(12.4); seeking = false; }
  // los clips y la música (≈1 MB) solo se descargan cuando el tráiler está cerca de la pantalla
  const warm = () => { if (root.dataset.warm) return; root.dataset.warm = '1'; audio.preload = 'auto'; audio.load(); clipsEl.forEach(({ v }) => { v.preload = 'auto'; v.load(); }); };
  if (window.TL_EXPORT || !('IntersectionObserver' in window)) warm();
  else new IntersectionObserver(([e], io) => { if (e.isIntersecting) { warm(); io.disconnect(); } }, { rootMargin: '900px 0px' }).observe(root);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !userPaused && !audio.ended && !window.TL_EXPORT && !REDUCE) play();
    else if (!e.isIntersecting && !audio.paused) audio.pause();
  }, { threshold: 0.5 }).observe(root);
  if (window.TGD) TGD.on(() => { texts(); render(audio.currentTime); });
  window.TGD_TRAILER = { play: () => { userPaused = false; play(); } };

  /* ---------- grabación fotograma a fotograma (Playwright) ---------- */
  window.TL_RENDER = async (t) => {
    seeking = true; render(t);
    await Promise.all(clipsEl.filter(c => c.v.seeking).map(c => new Promise(r => c.v.addEventListener('seeked', r, { once: true }))));
    seeking = false;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  };
  window.TL_DUR = DUR;
  render(0); state();
})();
