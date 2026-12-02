(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#year').textContent = new Date().getFullYear();

  const T = k => (window.TGD ? TGD.t(k) : k);

  /* La web siempre abre en la portada: sin restaurar el scroll anterior ni saltar a un #ancla guardada */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  // Hasta que la persona toque la página, cualquier salto heredado (scroll restaurado o un campo
  // del formulario que recupera el foco al recargar) se anula y la web vuelve a la portada.
  let userActed = false;
  const root = document.documentElement;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => addEventListener(ev, () => { userActed = true; root.classList.add('smooth'); }, { once: true, passive: true, capture: true }));
  const toTop = () => {
    if (userActed) return;
    const a = document.activeElement;
    if (a && a !== document.body && a.matches('input, textarea, select, button, a')) a.blur();
    if (scrollY !== 0) scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };
  // La página aparece (fundido corto) solo cuando ya está colocada en la portada
  const reveal = () => { toTop(); root.classList.remove('boot'); };
  toTop();
  addEventListener('load', () => { toTop(); setTimeout(reveal, 250); });
  setTimeout(reveal, 1500);
  addEventListener('pageshow', toTop);
  addEventListener('focusin', () => setTimeout(toTop, 0));
  addEventListener('scroll', () => { if (!userActed) toTop(); }, { passive: true });

  /* Los enlaces internos desplazan la página sin escribir el #ancla en la dirección */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-soon')) return;
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* Menú lateral: fijo en pantallas grandes, cajón deslizante en móvil / pantalla dividida */
  const sidebar = $('#sidebar'), burger = $('.burger'), scrim = $('.sb-scrim'), closeBtn = $('.sb-close');
  const drawerMode = matchMedia('(max-width: 1000px)');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
    if (open) closeBtn.focus();
  };
  burger.addEventListener('click', () => setMenu(true));
  closeBtn.addEventListener('click', () => { setMenu(false); burger.focus(); });
  scrim.addEventListener('click', () => setMenu(false));
  $$('a[href^="#"]', sidebar).forEach(a => a.addEventListener('click', () => { if (drawerMode.matches) setMenu(false); }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
  drawerMode.addEventListener('change', () => setMenu(false));

  /* Aviso breve en la parte inferior */
  const toast = $('#toast');
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  /* Redes sociales aún sin perfil: avisan de que llegan pronto */
  $$('[data-soon]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showToast(T('social.toast')); }));

  /* Compartir la web: WhatsApp, LinkedIn, correo, copiar enlace o el menú nativo del móvil */
  const shareBtn = $('#shareBtn'), shareMenu = $('#shareMenu');
  if (shareBtn && shareMenu) {
    const item = k => $(`[data-share="${k}"]`, shareMenu);
    const shareUrl = () => shareBtn.dataset.shareUrl || (location.origin + location.pathname);
    const prepare = () => {
      const u = shareUrl(), txt = T('share.text');
      item('wa').href = 'https://wa.me/?text=' + encodeURIComponent(`${txt} ${u}`);
      item('li').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(u);
      item('fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u);
      item('x').href = `https://x.com/intent/post?text=${encodeURIComponent(txt)}&url=${encodeURIComponent(u)}`;
      item('mail').href = `mailto:?subject=${encodeURIComponent(T('share.subject'))}&body=${encodeURIComponent(`${txt}\n\n${u}`)}`;
      item('native').hidden = !navigator.share;
    };
    const setShare = open => {
      if (open) prepare();
      shareMenu.hidden = !open;
      shareBtn.setAttribute('aria-expanded', String(open));
      if (open) $('a, button', shareMenu).focus({ preventScroll: true });
    };
    shareBtn.addEventListener('click', e => { e.stopPropagation(); setShare(shareMenu.hidden); });
    document.addEventListener('click', e => { if (!shareMenu.hidden && !e.target.closest('.share')) setShare(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !shareMenu.hidden) { setShare(false); shareBtn.focus(); } });
    $$('a', shareMenu).forEach(a => a.addEventListener('click', () => setTimeout(() => setShare(false), 50)));

    // Copia el enlace y avisa con el mensaje indicado (o muestra el enlace si el navegador no deja copiar)
    const copyLink = okMsg => {
      const u = shareUrl();
      const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = u; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(ta); ta.select();
        let ok = false; try { ok = document.execCommand('copy'); } catch (err) {}
        ta.remove();
        showToast(ok ? okMsg : u);
      };
      try {
        navigator.clipboard.writeText(u).then(() => showToast(okMsg), fallback);
      } catch (err) { fallback(); }
    };
    item('copy').addEventListener('click', () => { copyLink(T('share.copied')); setShare(false); });

    // Instagram no admite enlaces de "compartir" desde la web: en móvil se usa el menú del teléfono
    // (donde aparece Instagram); en ordenador se copia el enlace y se abren los mensajes de Instagram.
    item('ig').addEventListener('click', () => {
      setShare(false);
      const mobile = matchMedia('(pointer: coarse)').matches;
      if (mobile && navigator.share) {
        navigator.share({ title: document.title, text: T('share.text'), url: shareUrl() }).catch(() => {});
      } else {
        copyLink(T('share.igCopied'));
        window.open('https://www.instagram.com/direct/inbox/', '_blank', 'noopener');
      }
    });
    item('native').addEventListener('click', () => {
      setShare(false);
      navigator.share({ title: document.title, text: T('share.text'), url: shareUrl() }).catch(() => {});
    });
  }

  /* Enlace activo del menú según la sección visible */
  const links = $$('.sb-nav a');
  const sections = $$('main > section[id]');
  const markActive = () => {
    let cur = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= innerHeight * .4) cur = s;
    const id = cur.id === 'clientes' ? 'inicio' : cur.id;
    links.forEach(l => { const on = l.hash === '#' + id; l.classList.toggle('active', on); on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', markActive, { passive: true });
  markActive();

  /* Reveal + counters */
  const countUp = el => {
    const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) return;
    const plain = el.hasAttribute('data-plain');
    const from = plain ? end - 30 : 0;
    const fmtN = v => plain ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, window.TGD && TGD.lang === 'en' ? ',' : '.');
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(from + (end - from) * (1 - Math.pow(1 - p, 3)));
      el.textContent = pre + fmtN(v) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      $$('[data-count]', e.target).forEach(countUp);
      io.unobserve(e.target);
    }), { threshold: .15 });
    $$('.reveal, #process').forEach(el => io.observe(el));
  } else $$('.reveal, #process').forEach(el => el.classList.add('visible'));

  /* Tarjetas de «Soluciones»: al ir al formulario, dejan marcado su interés */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-interest]');
    if (!a) return;
    const box = document.querySelector('input[name="interes"][value="' + a.dataset.interest + '"]');
    if (box) box.checked = true;
  });

  /* Contact form → mailto */
  $('#f-priv').addEventListener('change', e => { if (e.target.checked) $('.consent').classList.remove('error'); });
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, note = $('#formNote');
    if (!f.nombre.value.trim() || !f.email.checkValidity() || !f.email.value) {
      note.textContent = T('form.err');
      note.style.color = '#ffb3b3';
      (f.nombre.value.trim() ? f.email : f.nombre).focus();
      return;
    }
    const consent = $('.consent', f);
    if (!f.privacidad.checked) {
      note.textContent = T('form.consent');
      note.style.color = '#ffb3b3';
      consent.classList.add('error');
      f.privacidad.focus();
      return;
    }
    consent.classList.remove('error');
    const intereses = $('input[name=interes]:checked', f).map(i => i.value).join(', ') || '—';
    const body = `Nombre: ${f.nombre.value}\nOrganización: ${f.organizacion.value || '—'}\nEmail: ${f.email.value}\nTeléfono: ${f.telefono.value || '—'}\nMe interesa: ${intereses}\nMaterial de partida: ${f.material.value || '—'}\nDirigido a: ${f.audiencia.value || '—'}\nPlazo previsto: ${f.plazo.value || '—'}\nIdioma: ${window.TGD ? TGD.lang.toUpperCase() : 'ES'}\nPunto de partida (elegido con Nodo): ${(() => { try { const v = localStorage.getItem('tgd-start'); return v ? T('nodo.opt.' + v) : '—'; } catch (e) { return '—'; } })()}\nObjetivo (elegido con Nodo): ${(() => { try { const v = localStorage.getItem('tgd-goal'); return v ? T('nodo.goal.' + v) : '—'; } catch (e) { return '—'; } })()}\nDónde lo verá el equipo: ${(() => { try { const v = localStorage.getItem('tgd-where'); return v ? T('nodo.where.' + v) : '—'; } catch (e) { return '—'; } })()}\nAcepta la política de privacidad: sí\n\nQué necesitan conseguir:\n${f.mensaje.value}`;
    location.href = `mailto:info@wetechnologies.es?subject=${encodeURIComponent(T('form.subject'))}&body=${encodeURIComponent(body)}`;
    document.dispatchEvent(new CustomEvent('tgd:sent'));
    note.style.color = '';
    note.textContent = T('form.opening');
  });

  /* Hero network canvas — echo of the isotipo */
  const cv = $('#network');
  if (!cv || reduce) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, nodes = [], mouse = { x: -999, y: -999 }, raf, running = true;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, w * h / 16000));
    nodes = Array.from({ length: n }, () => ({
      x: w * (.35 + Math.random() * .65), y: Math.random() * h,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.8 + .8, mint: Math.random() < .18
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < w * .25 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 140) { p.x += dx / d * .6; p.y += dy / d * .6; }
    }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.strokeStyle = `rgba(61,200,255,${(1 - d / 130) * .28})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const p of nodes) {
      ctx.fillStyle = p.mint ? '#2EE6D6' : '#3DC8FF';
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = p.mint ? 10 : 4;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.mint ? p.r + 1.2 : p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (running) raf = requestAnimationFrame(draw);
  };
  resize(); draw();
  addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); if (running) draw(); });
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  new IntersectionObserver(([e]) => {
    running = e.isIntersecting; cancelAnimationFrame(raf); if (running) draw();
  }).observe(cv);
})();

/* Menú sin animación al redimensionar */
(() => {
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = (el, cb, threshold = 0.55) => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); cb(); } }), { threshold });
    io.observe(el);
  };

  // Al cruzar el punto en que el menú pasa a cajón, se coloca sin animación
  const mq = matchMedia('(max-width: 1000px)');
  mq.addEventListener('change', () => {
    document.body.classList.add('no-anim');
    setTimeout(() => document.body.classList.remove('no-anim'), 600);
  });
})();

/* Logos de clientes: cada cinta se duplica (copia oculta a lectores de pantalla) para que el desplazamiento no tenga cortes */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.lg-row').forEach(ul => {
    [...ul.children].forEach(li => {
      const c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true'); c.removeAttribute('role'); c.removeAttribute('aria-label');
      c.querySelectorAll('img').forEach(i => { i.alt = ''; });
      ul.appendChild(c);
    });
    ul.classList.add('loop');
  });
})();
