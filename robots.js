/* Technologidd · Robots acompañantes
   Nodo (mascota/guía) + Docu, Lupa, Chispa y Check (cadena de montaje del proceso) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = matchMedia('(max-width: 1000px)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const T = k => (window.TGD ? TGD.t(k) : k);

  /* ---------- Fábrica de robots (SVG) ---------- */
  const SKINS = {
    dark:  { top: '#2A8AA0', bot: '#0D4253', stroke: '#2EE6D6B3', visor: '#02121A', joint: '#1B6276', ant: '#BFE3E6' },
    light: { top: '#FFFFFF', bot: '#CBE4E8', stroke: '#8FB9BF',   visor: '#062330', joint: '#DDEEF0', ant: '#8FB9BF' }
  };
  const ACC = {
    doc: () => `<g transform="rotate(10 168 176)"><rect x="151" y="154" width="33" height="42" rx="4" fill="#fff" stroke="#9CC3C8"/><rect x="156" y="162" width="16" height="3" rx="1.5" fill="#062330" opacity=".55"/><rect x="156" y="169" width="23" height="3" rx="1.5" fill="#062330" opacity=".3"/><rect x="156" y="176" width="20" height="3" rx="1.5" fill="#062330" opacity=".3"/><rect x="156" y="183" width="14" height="3" rx="1.5" fill="#062330" opacity=".3"/></g>`,
    lens: a => `<line x1="161" y1="184" x2="171" y2="171" stroke="#8FB9BF" stroke-width="5" stroke-linecap="round"/><circle cx="179" cy="161" r="13" fill="${a}" fill-opacity=".18" stroke="${a}" stroke-width="4"/><path d="M173 156q4-4 9-2" stroke="#fff" stroke-width="2" fill="none" opacity=".75" stroke-linecap="round"/>`,
    wand: a => `<line x1="161" y1="186" x2="180" y2="158" stroke="#8FB9BF" stroke-width="4" stroke-linecap="round"/><path class="r-star" d="M182 140l3.5 8 8.5 1-6.5 5.5 2 8.5-7.5-4.5-7.5 4.5 2-8.5-6.5-5.5 8.5-1z" fill="${a}"/>`,
    check: () => `<g transform="rotate(-8 166 178)"><rect x="150" y="155" width="33" height="43" rx="4" fill="#fff" stroke="#9CC3C8"/><rect x="159" y="151" width="15" height="7" rx="2" fill="#8FB9BF"/><path d="M157 178l6 6 12-14" stroke="#00A79D" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
  };
  let uid = 0;
  function robotSVG({ skin = 'dark', accent = '#2EE6D6', acc = '' }) {
    const s = SKINS[skin] || SKINS.dark, n = ++uid, A = accent;
    return `<svg class="r-svg" viewBox="0 0 200 240" aria-hidden="true" focusable="false">
<defs><linearGradient id="rg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.top}"/><stop offset="1" stop-color="${s.bot}"/></linearGradient>
<radialGradient id="rj${n}"><stop offset="0" stop-color="${A}" stop-opacity=".9"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient></defs>
<ellipse class="r-shadow" cx="100" cy="232" rx="44" ry="6" fill="#000" opacity=".28"/>
<g class="r-float">
<ellipse class="r-jet" cx="100" cy="210" rx="22" ry="14" fill="url(#rj${n})"/>
<path class="r-jet" d="M90 198Q100 224 110 198Z" fill="${A}" opacity=".85"/>
<g class="r-arm r-arm-l"><rect x="30" y="136" width="18" height="46" rx="9" fill="url(#rg${n})" stroke="${s.stroke}" stroke-width="2"/><circle cx="39" cy="184" r="9" fill="${A}"/></g>
<g class="r-arm r-arm-r"><rect x="152" y="136" width="18" height="46" rx="9" fill="url(#rg${n})" stroke="${s.stroke}" stroke-width="2"/>${ACC[acc] ? ACC[acc](A) : ''}<circle cx="161" cy="184" r="9" fill="${A}"/></g>
<circle cx="50" cy="144" r="6" fill="${s.joint}"/><circle cx="150" cy="144" r="6" fill="${s.joint}"/>
<rect x="56" y="128" width="88" height="72" rx="28" fill="url(#rg${n})" stroke="${s.stroke}" stroke-width="2"/>
<rect x="76" y="146" width="48" height="34" rx="12" fill="${s.visor}"/>
<circle class="r-core" cx="100" cy="163" r="8" fill="${A}"/>
<g class="r-head">
<path d="M86 36L100 14L117 27" fill="none" stroke="${s.ant}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="86" cy="36" r="5" fill="${A}"/><circle class="r-ant" cx="100" cy="14" r="6.5" fill="${A}"/><circle cx="117" cy="27" r="4" fill="${A}"/>
<circle cx="39" cy="86" r="9" fill="${A}" opacity=".85"/><circle cx="161" cy="86" r="9" fill="${A}" opacity=".85"/>
<rect x="40" y="38" width="120" height="94" rx="40" fill="url(#rg${n})" stroke="${s.stroke}" stroke-width="2"/>
<rect x="53" y="55" width="94" height="60" rx="26" fill="${s.visor}"/>
<rect x="62" y="60" width="38" height="7" rx="3.5" fill="#fff" opacity=".1"/>
<g class="r-pupils">
<g class="r-eyes-open"><rect class="r-eye" x="73" y="72" width="15" height="24" rx="7.5" fill="${A}"/><rect class="r-eye" x="112" y="72" width="15" height="24" rx="7.5" fill="${A}"/></g>
<g class="r-eyes-happy" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round"><path d="M72 88Q80.5 74 89 88"/><path d="M111 88Q119.5 74 128 88"/></g>
<path d="M92 104Q100 109 108 104" fill="none" stroke="${A}" stroke-width="3" stroke-linecap="round" opacity=".75"/>
</g>
<ellipse cx="64" cy="104" rx="6" ry="3" fill="#FF8FB3" opacity=".35"/><ellipse cx="136" cy="104" rx="6" ry="3" fill="#FF8FB3" opacity=".35"/>
</g></g></svg>`;
  }

  const bots = [];
  $$('.robot').forEach(el => {
    el.innerHTML = robotSVG({ skin: el.dataset.skin, accent: el.dataset.accent, acc: el.dataset.acc });
    bots.push({ el, pupils: $('.r-pupils', el), head: $('.r-head', el), target: null });
  });
  const botOf = el => bots.find(b => b.el === el);

  // Activa una animación temporal (wave, happy, spin…)
  function mood(el, cls, ms = 1800) {
    if (!el || !cls) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_t' + cls]);
    el['_t' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }

  /* ---------- Los ojos siguen al cursor ---------- */
  let pointer = { x: innerWidth * .5, y: innerHeight * .3 }, lastMove = 0, focusEl = null, queuedLook = false;
  function look() {
    queuedLook = false;
    for (const b of bots) {
      const r = b.el.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
      const t = b.target ? b.target() : focusEl ? center(focusEl) : pointer;
      const dx = t.x - (r.left + r.width / 2), dy = t.y - (r.top + r.height * .35);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      b.pupils.style.transform = `translate(${(dx / d * 7 * k).toFixed(2)}px,${(dy / d * 5 * k).toFixed(2)}px)`;
      b.head.style.transform = `rotate(${(dx / d * 5 * k).toFixed(2)}deg)`;
    }
  }
  const queueLook = () => { if (!queuedLook) { queuedLook = true; requestAnimationFrame(look); } };
  addEventListener('pointermove', e => { pointer = { x: e.clientX, y: e.clientY }; lastMove = performance.now(); queueLook(); }, { passive: true });
  addEventListener('focusin', e => { if (e.target.matches('input, textarea, select')) { focusEl = e.target; queueLook(); } });
  addEventListener('focusout', () => { focusEl = null; queueLook(); });
  // Si nadie mueve el ratón (móvil), miran a su alrededor
  setInterval(() => {
    if (performance.now() - lastMove > 4000 && !focusEl) {
      pointer = { x: Math.random() * innerWidth, y: Math.random() * innerHeight * .8 };
      queueLook();
    }
  }, 2600);

  /* ---------- Nodo en la portada ---------- */
  const hero = $('#inicio'), heroWrap = $('#heroBot'), heroRobot = $('#heroBot .robot'), heroBubble = $('.hero-bot-bubble');
  const greet = () => T('bot.greet');
  let gi = 0;
  function heroSay(html, ms = 4500) {
    heroBubble.innerHTML = html;
    heroBubble.classList.add('show');
    clearTimeout(heroSay.t);
    heroSay.t = setTimeout(() => heroBubble.classList.remove('show'), ms);
  }
  if (heroRobot) {
    setTimeout(() => { mood(heroRobot, 'wave', 2600); heroStart(); }, 900);
    $('.hero-bot-btn').addEventListener('click', () => {
      const g = greet();
      gi = gi % (g.length - 1) + 1;
      mood(heroRobot, 'spin', 900); mood(heroRobot, 'happy', 1600);
      heroSay(g[gi]);
    });
  }
  // Nodo hace 3 preguntas (cómo empiezas, qué debe conseguir tu equipo, dónde lo verá) y propone un formato.
  // Las respuestas se guardan y personalizan el vídeo, el tour y el mensaje del formulario.
  const START_KEY = 'tgd-start';
  const QUIZ = [
    { key: 'tgd-start', id: 'start', q: 'nodo.ask', label: 'nodo.opt.', opts: ['content', 'guion', 'cero'] },
    { key: 'tgd-goal', id: 'goal', q: 'nodo.q.goal', label: 'nodo.goal.', opts: ['norma', 'proc', 'habit'] },
    { key: 'tgd-where', id: 'where', q: 'nodo.q.where', label: 'nodo.where.', opts: ['ours', 'yours', 'unsure'] }
  ];
  const getP = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const setP = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const getStart = () => getP(START_KEY);
  const profile = () => ({ start: getP('tgd-start'), goal: getP('tgd-goal'), where: getP('tgd-where') });
  function recommendation() {
    const pr = profile();
    return T('nodo.rec.' + (pr.goal || 'norma')) + ' ' + T('nodo.recs.' + (pr.start || 'content')) + ' ' + T('nodo.recw.' + (pr.where || 'unsure'));
  }
  window.TGD_NODO = { recommendation, profile };
  let askStep = 0;
  function heroAsk(step = 0) {
    askStep = step;
    clearTimeout(heroSay.t);
    const q = QUIZ[step];
    const opts = q.opts.map(v => '<button type="button" data-q="' + q.id + '" data-v="' + v + '"' + (getP(q.key) === v ? ' class="on"' : '') + '>' + T(q.label + v) + '</button>').join('');
    heroBubble.innerHTML = (step === 0 ? '<span class="hb-hi">' + greet()[0] + '</span>' : '')
      + '<span class="hb-step" aria-hidden="true">' + QUIZ.map((x, i) => '<i class="' + (i < step ? 'done' : i === step ? 'now' : '') + '"></i>').join('') + '</span>'
      + '<span class="hb-q">' + T(q.q) + '</span><span class="hb-opts">' + opts + '</span>';
    heroBubble.classList.remove('sum');
    heroBubble.classList.add('show', 'ask');
  }
  function heroStart() {
    const v = +(getP('tgd-visits') || 0) + 1; setP('tgd-visits', String(v));
    const pr = profile();
    if (v > 1 && pr.start && pr.goal && pr.where) { mood(heroRobot, 'happy', 2000); return heroSummary(true); }
    const first = QUIZ.findIndex(q => !getP(q.key));
    heroAsk(v > 1 && first > 0 ? first : 0);
  }
  const hello = () => { const hr = new Date().getHours(); return T(hr >= 6 && hr < 14 ? 'nodo.hi.m' : hr >= 6 && hr < 21 ? 'nodo.hi.t' : 'nodo.hi.n'); };
  function heroSummary(back) {
    if (back !== undefined) heroSummary.back = back;
    clearTimeout(heroSay.t);
    heroBubble.innerHTML = (heroSummary.back ? '<span class="hb-ready">' + hello() + ' ' + T('nodo.back.m') + '</span><span class="hb-hi">' + hello() + '</span><span class="hb-q hb-rec-t">' + T('nodo.back') + '</span>' : '<span class="hb-ready">' + T('nodo.ready') + '</span><span class="hb-q hb-rec-t">' + T('nodo.rec.title') + '</span>')
      + '<span class="hb-rec">' + recommendation() + '</span>'
      + '<span class="hb-acts"><button type="button" class="hb-go">' + T('tour.start') + '</button><button type="button" class="hb-prop">' + T('nodo.toform') + '</button></span>'
      + '<button type="button" class="hb-redo">' + T('nodo.redo') + '</button>';
    heroBubble.classList.add('show', 'ask', 'sum');
  }
  if (heroBubble) {
    heroBubble.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.q) {
        const q = QUIZ.find(x => x.id === btn.dataset.q);
        setP(q.key, btn.dataset.v);
        if (q.id === 'start') document.dispatchEvent(new CustomEvent('tgd:start', { detail: { v: btn.dataset.v } }));
        document.dispatchEvent(new CustomEvent('tgd:profile', { detail: profile() }));
        mood(heroRobot, 'happy', 1200);
        if (askStep < QUIZ.length - 1) heroAsk(askStep + 1);
        else { mood(heroRobot, 'spin', 900); heroSummary(false); }
      } else if (btn.classList.contains('hb-go')) {
        heroBubble.classList.remove('show', 'ask', 'sum');
        document.dispatchEvent(new CustomEvent('tgd:tour'));
      } else if (btn.classList.contains('hb-prop')) {
        heroBubble.classList.remove('show', 'ask', 'sum');
        document.dispatchEvent(new CustomEvent('tgd:prefill'));
        document.getElementById('contacto').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      } else if (btn.classList.contains('hb-redo')) { heroSummary.back = false; heroAsk(0); }
    });
    if (window.TGD) TGD.on(() => { if (heroBubble.classList.contains('sum')) heroSummary(); else if (heroBubble.querySelector('[data-q]')) heroAsk(askStep); });
  }

  function heroScroll() {
    if (!heroWrap) return;
    const p = clamp(scrollY / (hero.offsetHeight * .8));
    heroWrap.style.transform = mobile.matches ? `translateY(${p * 60}px) scale(${1 - p * .3})` : `translateY(calc(-50% + ${p * 140}px)) scale(${1 - p * .3})`;
    // Se desvanece antes de que asome el Nodo del vídeo, para que no se vean dos a la vez
    heroWrap.style.opacity = Math.max(0, 1 - p * 2);
  }

  /* ---------- Nodo guía flotante ---------- */
  const guide = $('#guide'), gBot = $('#guide .robot'), gBubble = $('.guide-bubble'), gText = $('.guide-text');
  const facts = () => T('bot.facts');
  const sectionSay = s => { const v = getStartGuide(); const k = 'say.' + s.id + '.' + v; const t = v ? T(k) : k; return t !== k ? t : T('say.' + s.id); };
  const getStartGuide = () => { try { return localStorage.getItem('tgd-start'); } catch (e) { return null; } };
  let fi = -1, typing, hideT, closed = false, currentSec = null;
  const caret = document.createElement('span'); caret.className = 'caret';
  try { closed = localStorage.getItem('tgd-nodo-closed') === '1'; } catch (e) {}
  const store = v => { try { localStorage.setItem('tgd-nodo-closed', v); } catch (e) {} };

  const tour = { on: false, i: 0 };
  let onSecChange = null;
  function say(text, m) {
    if (m) mood(gBot, m, m === 'spin' ? 900 : 2200);
    if (closed || !text) return;
    gBubble.classList.remove('hidden');
    clearInterval(typing); clearTimeout(hideT);
    if (reduce) gText.textContent = text;
    else {
      let i = 0;
      gText.textContent = ''; gText.append(caret);
      typing = setInterval(() => {
        i += 1;
        gText.textContent = text.slice(0, i); gText.append(caret);
        if (i >= text.length) clearInterval(typing);
      }, 16);
    }
    // fuera del tour, el globo se recoge solo para no tapar contenido (antes, encima del tráiler);
    // el robot sigue visible y al tocarlo vuelve a hablar
    if (!tour.on) hideT = setTimeout(() => gBubble.classList.add('hidden'), currentSec && currentSec.id === 'trabajo' ? 3500 : 7000);
  }

  const saySections = $$('main > section[data-say]');
  const allSections = $$('main > section');
  // Los otros Nodos de la página: el de la portada, el que saluda al empezar el vídeo y el del formulario.
  // Mientras alguno se ve en pantalla, el Nodo flotante se esconde para que nunca salgan dos a la vez.
  const otherNodos = [$('#heroBot .robot'), $('.s-intro .robot'), $('.contact-bot .robot')].filter(Boolean);
  const visibleOnScreen = el => {
    const r = el.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= innerHeight || r.width === 0) return false;
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < .05) return false;
    }
    return true;
  };
  const otherNodoVisible = () => otherNodos.some(visibleOnScreen);

  function guideScroll() {
    if (!guide) return;
    if (tour.on) { guide.classList.add('show'); return; }
    const heroGone = hero.getBoundingClientRect().bottom < innerHeight * .35;
    let cur = null;
    for (const s of saySections) if (s.getBoundingClientRect().top <= innerHeight * .45) cur = s;
    const awayOnMobile = mobile.matches && cur && cur.id === 'metodo';
    guide.classList.toggle('show', heroGone && !otherNodoVisible() && !awayOnMobile);
    if (heroGone && cur && cur !== currentSec) {
      currentSec = cur;
      say(sectionSay(cur), 'wave');
      if (onSecChange) onSecChange();
    }
  }
  if (guide) {
    $('.guide-close').addEventListener('click', () => { closed = true; store('1'); gBubble.classList.add('hidden'); });
    $('.guide-bot').addEventListener('click', () => {
      if (closed || gBubble.classList.contains('hidden')) {
        closed = false; store('0');
        say(currentSec ? sectionSay(currentSec) : facts()[0], 'wave');
      } else {
        const f = facts();
        fi = (fi + 1) % f.length;
        say(f[fi], 'spin'); mood(gBot, 'happy', 1600);
      }
    });
    if (window.TGD) TGD.on(() => { if (guide.classList.contains('show') && currentSec) say(sectionSay(currentSec), 'happy'); });
    // El vídeo cambia de escena sin que la página se mueva: se revisa también cada poco
    setInterval(() => { if (!document.hidden) guideScroll(); }, 400);
  }


  const tk = (base) => { const v = getP('tgd-start'), k = base + '.' + v; const t = v ? T(k) : k; return t !== k ? t : T(base); };
  // Rellena el formulario con lo que el visitante ha contado a Nodo
  function prefillForm() {
    const msg = document.getElementById('f-msg');
    const pr = profile();
    if (msg && !msg.value.trim()) msg.value = tk('tour.prefill') + (pr.goal ? '\n\n' + T('nodo.rec.form') + ' ' + recommendation() : '');
    const tick = v => { const b = document.querySelector('input[name="interes"][value="' + v + '"]'); if (b) b.checked = true; };
    tick({ norma: 'Cursos e itinerarios', proc: 'Protocolos y procedimientos', habit: 'Píldoras y microlearning' }[pr.goal] || 'Recursos interactivos');
    if (pr.where === 'ours') tick('Campus o plataforma');
    const mat = document.getElementById('f-mat'), mv = { content: 'Manual o documentación', guion: 'Guion', cero: 'Todavía nada' }[pr.start];
    if (mat && mv && !mat.value) mat.value = mv;
    const n = document.getElementById('f-nombre'); if (n) setTimeout(() => n.focus({ preventScroll: true }), reduce ? 0 : 700);
  }
  document.addEventListener('tgd:prefill', prefillForm);

  /* ---------- Tour guiado por Nodo ---------- */
  const startPick = () => { try { return localStorage.getItem('tgd-start'); } catch (e) { return null; } };
  const STOPS = [
    { sel: '.sol-grid', text: () => T('tour.0') },
    { sel: '#trailer', text: () => T('tour.1'), act: 'tour.a1', run: () => { if (window.TGD_TRAILER) window.TGD_TRAILER.play(); } },
    { sel: '#plataforma', text: () => { const w = getP('tgd-where'), k = 'tour.2.' + w, t = w ? T(k) : k; return t !== k ? t : T('tour.2'); } },
    { sel: '#clientes', text: () => T('tour.4') },
    { sel: '#contactForm', text: () => T('tour.5'), act: 'tour.a5', run: () => {
      prefillForm();
      const n = document.getElementById('f-nombre'); if (n) n.focus({ preventScroll: true });
    } }
  ];
  const actions = guide && $('.guide-actions');
  const defaultActions = actions ? actions.innerHTML : '';
  let tourFocus = null;
  function paintTour() {
    const s = STOPS[tour.i], last = tour.i === STOPS.length - 1;
    actions.innerHTML = (s.act ? '<button type="button" class="tour-act" data-t="act">' + T(s.act) + '</button>' : '')
      + '<button type="button" class="tour-next" data-t="next">' + T(last ? 'tour.end' : 'tour.next') + ' <small>' + (tour.i + 1) + '/' + STOPS.length + '</small></button>'
      + '<button type="button" class="tour-exit" data-t="exit">' + T('tour.exit') + '</button>';
  }
  function goStop(i) {
    tour.i = i;
    const s = STOPS[i], el = $(s.sel);
    if (tourFocus) tourFocus.classList.remove('tour-focus');
    tourFocus = el;
    if (el) { el.classList.add('tour-focus'); el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: mobile.matches ? 'start' : 'center' }); }
    guide.classList.add('show');
    paintTour();
    say(s.text(), i % 2 ? 'happy' : 'wave');
  }
  function startTour() {
    if (!guide) return;
    closed = false; store('0');
    tour.on = true;
    document.body.classList.add('touring');
    goStop(0);
  }
  function endTour(done) {
    tour.on = false;
    document.body.classList.remove('touring');
    if (tourFocus) tourFocus.classList.remove('tour-focus');
    tourFocus = null;
    actions.innerHTML = defaultActions; actions.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = T(e.dataset.i18n); });
    bindDefault();
    if (done) say(T('tour.done'), 'spin');
    try { localStorage.setItem('tgd-tour', '1'); } catch (e) {}
  }
  function bindDefault() {
    const nx = $('#guideNext');
    if (nx) nx.addEventListener('click', () => {
      const n = allSections[allSections.indexOf(currentSec) + 1];
      if (n) n.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
    const st = $('#guideTour');
    if (st) st.addEventListener('click', startTour);
  }
  if (guide) {
    actions.addEventListener('click', e => {
      const b = e.target.closest('button[data-t]');
      if (!b || !tour.on) return;
      const s = STOPS[tour.i];
      if (b.dataset.t === 'act') { s.run(); mood(gBot, 'happy', 1500); }
      else if (b.dataset.t === 'next') { if (tour.i < STOPS.length - 1) goStop(tour.i + 1); else endTour(true); }
      else endTour(false);
    });
    $('#guideTour') && $('#guideTour').addEventListener('click', startTour);
    document.addEventListener('tgd:tour', startTour);
    addEventListener('keydown', e => { if (e.key === 'Escape' && tour.on) endTour(false); });
    if (window.TGD) TGD.on(() => { if (tour.on) { paintTour(); say(STOPS[tour.i].text()); } });
  }

  if (guide) bindDefault();

  /* ---------- Nodo más listo: «Pregúntame», botones según la sección y reacciones ---------- */
  // Las respuestas salen de las preguntas frecuentes de la página (ya traducidas), ordenadas según lo que contestó el visitante
  const faqTxt = (n, p) => { const el = document.querySelector('[data-i18n="fq.' + n + p + '"]'); return el ? el.textContent.trim() : ''; };
  const faqPick = () => {
    const pr = profile(), o = [];
    o.push(pr.start === 'cero' ? '0' : '1');
    if (pr.goal === 'habit' || pr.goal === 'proc') o.push('7');
    if (pr.where === 'yours' || pr.where === 'unsure') o.push('10');
    o.push('6', '8', '3', '9', '5', '12', '11', '1', '0', '7');
    return [...new Set(o)].filter(n => faqTxt(n, 'q')).slice(0, 4);
  };
  let askOpen = false, tries = 0, triesOk = 0;
  const btn = (a, label, extra) => '<button type="button" data-a="' + a + '"' + (extra || '') + '>' + label + '</button>';
  function ctxChip() {
    if (!currentSec) return '';
    if (currentSec.id === 'contacto' && profile().goal) return btn('fill', T('nodo.fill'));
    return '';
  }
  function paintDefault() {
    if (!actions || tour.on) return;
    askOpen = false;
    actions.innerHTML = defaultActions + ctxChip(); actions.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = T(e.dataset.i18n); });
    bindDefault();
  }
  function paintAsk() {
    askOpen = true;
    const pr = profile();
    say(T(pr.start || pr.goal ? 'nodo.ask.introp' : 'nodo.ask.intro'), 'wave');
    clearTimeout(hideT);
    actions.innerHTML = faqPick().map(n => btn('q', faqTxt(n, 'q'), ' class="ask-chip" data-n="' + n + '"')).join('') + btn('back', T('nodo.ask.back'), ' class="tour-exit"');
  }
  if (guide) {
    onSecChange = () => { if (!askOpen) paintDefault(); };
    actions.addEventListener('click', e => {
      const b = e.target.closest('button[data-a]');
      if (!b || tour.on) return;
      const a = b.dataset.a;
      if (a === 'ask') paintAsk();
      else if (a === 'back') { paintDefault(); if (currentSec) say(sectionSay(currentSec), 'happy'); }
      else if (a === 'q') {
        const n = b.dataset.n;
        say(faqTxt(n, 'a'), 'happy'); clearTimeout(hideT);
        actions.innerHTML = btn('faq', T('nodo.ask.faq'), ' data-n="' + n + '"') + btn('ask', T('nodo.ask.more')) + btn('back', T('nodo.ask.back'), ' class="tour-exit"');
      } else if (a === 'faq') {
        const s = document.querySelector('[data-i18n="fq.' + b.dataset.n + 'q"]'), d = s && s.closest('details');
        if (d) { d.open = true; d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }
        paintDefault();
      } else if (a === 'fill') {
        document.dispatchEvent(new CustomEvent('tgd:prefill'));
        say(T('nodo.filled'), 'happy'); paintDefault();
      } else if (a === 'try') {
        const t = document.getElementById('exTry');
        if (t) { t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); const o = t.querySelector('.ext-opt'); if (o) setTimeout(() => o.focus({ preventScroll: true }), 500); }
      }
    });
    if (window.TGD) TGD.on(() => { if (!tour.on) { if (askOpen) paintAsk(); else paintDefault(); } });
  }
  // Reacciona al resultado del «Pruébalo tú»
  document.addEventListener('tgd:try', e => {
    tries++; if (e.detail && e.detail.ok) triesOk++;
    if (tries % 3 === 0 && !tour.on) {
      const k = triesOk === 3 ? 'all' : triesOk === 2 ? 'most' : 'some';
      say(T('nodo.try.' + k), triesOk >= 2 ? 'spin' : 'happy');
      triesOk = 0; paintDefault();
    }
  });

  // Reacciones a la demo y al formulario (eventos de main.js)
  document.addEventListener('tgd:done', () => { if (!tour.on) say(profile().goal ? T('nodo.done.p') + ' ' + recommendation() : T('bot.done'), 'spin'); });
  document.addEventListener('tgd:choice', e => { if (!tour.on) say(T(e.detail.id === 'q1' ? 'bot.c1' : 'bot.c2'), 'happy'); });

  /* ---------- Robot del contacto ---------- */
  const cBot = $('.contact-bot .robot'), cSay = $('.contact-say');
  if (cBot) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { mood(cBot, 'wave', 2600); cSay.classList.add('show'); }
    }, { threshold: .6 }).observe(cBot);
    document.addEventListener('tgd:sent', () => {
      mood(cBot, 'spin', 900); mood(cBot, 'happy', 3000);
      cSay.textContent = T('bot.sent');
    });
  }

  /* ---------- Cadena de montaje del proceso ---------- */
  const line = $('#metodo');
  const STEPS = () => T('steps');
  let lineScroll = () => {};
  if (line) {
    const stations = $$('.station', line), states = $$('.pkg-state', line), pkg = $('#pkg');
    const labels = $$('.line-labels span', line), stepBox = $('.line-step', line);
    const tEl = $('#lineTitle'), dEl = $('#lineText'), cEl = $('#lineCount');
    const bar = $('.line-progress i', line), belt = $('.belt i', line);
    const fillSays = () => stations.forEach((st, i) => { $('.station-say', st).textContent = STEPS()[i].s; });
    stations.forEach(st => { const b = botOf($('.robot', st)); if (b) b.target = () => center(pkg); });
    fillSays();
    let lastSeg = -1, lastState = 0;
    const writeStep = seg => {
      const st = STEPS()[seg];
      tEl.textContent = st.t; dEl.textContent = st.d; cEl.textContent = `0${seg + 1} / 04`;
    };
    writeStep(0);
    if (window.TGD) TGD.on(() => { fillSays(); writeStep(Math.max(0, lastSeg)); });
    lineScroll = () => {
      const r = line.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const s = clamp(-r.top / (r.height - innerHeight));
      const k = Math.min(s * 4, 3.999), seg = Math.floor(k), local = k - seg;
      const arrive = seg === 0 ? .3 : .45;
      const m = ease(clamp(local / arrive)), arrived = local >= arrive;
      const pos = seg === 0 ? -.7 + .7 * m : seg - 1 + m;
      pkg.style.left = `${12.5 + pos * 25}%`;

      const state = arrived ? seg : Math.max(0, seg - 1);
      if (state !== lastState) {
        states.forEach((e, i) => e.classList.toggle('on', i === state));
        pkg.classList.remove('pop'); void pkg.offsetWidth; pkg.classList.add('pop');
        lastState = state;
      }
      stations.forEach((st, i) => {
        const bot = $('.robot', st);
        st.classList.toggle('active', i === seg);
        st.classList.toggle('working', i === seg && arrived);
        bot.classList.toggle('work', i === seg && arrived);
        bot.classList.toggle('sleep', i > seg);
        bot.classList.toggle('done', i < seg);
      });
      labels.forEach((l, i) => l.classList.toggle('on', i <= seg));
      if (seg !== lastSeg) {
        lastSeg = seg;
        writeStep(seg);
        stepBox.classList.remove('swap'); void stepBox.offsetWidth; stepBox.classList.add('swap');
      }
      bar.style.width = `${s * 100}%`;
      belt.style.backgroundPositionX = `${scrollY * .5}px`;
    };
  }

  /* ---------- Bucle de scroll ---------- */
  let queuedScroll = false;
  const onScroll = () => {
    if (queuedScroll) return;
    queuedScroll = true;
    requestAnimationFrame(() => { queuedScroll = false; heroScroll(); guideScroll(); lineScroll(); look(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
