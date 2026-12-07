/* Dra. Nathalia Bovolon · v3 */
(function () {
  const doc = document.documentElement;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ⚠️ CONFIRMAR o número do WhatsApp da clínica (55 + DDD + número)
  const WHATSAPP = '5565996042318';
  const WA_ICON = '<svg class="wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const waLink = (txt) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(txt);

  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelector('.fixo')?.insertAdjacentHTML('afterbegin', WA_ICON);
  document.querySelectorAll('.btn[data-wa] > span, #cta-final > span').forEach((s) => s.insertAdjacentHTML('afterbegin', WA_ICON));

  /* ---------- abertura ---------- */
  const intro = document.querySelector('.intro');
  if (intro && !doc.classList.contains('sem-intro') && !reduz) {
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      intro.classList.add('sai');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('nb-intro', '1'); } catch (e) {}
      setTimeout(() => intro.remove(), 1100);
      revelarHero();
    }, 2100);
  } else { intro?.remove(); revelarHero(); }
  function revelarHero() {
    document.querySelectorAll('.hero .revela, .hero .sobe').forEach((el, i) => setTimeout(() => el.classList.add('in'), 120 + i * 140));
  }

  /* ---------- entradas ao rolar ---------- */
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  document.querySelectorAll('.revela, .sobe, .metodo__foto').forEach((el) => { if (!el.closest('.hero')) io.observe(el); });

  /* ---------- texto que acende palavra por palavra ---------- */
  const blocos = [...document.querySelectorAll('.palavras')];
  blocos.forEach((b) => { b.innerHTML = b.textContent.trim().split(/\s+/).map((w) => '<span class="p">' + w + '</span>').join(' '); });
  const pintaPalavras = () => blocos.forEach((b) => {
    const r = b.getBoundingClientRect(), vh = innerHeight;
    const prog = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const ps = b.querySelectorAll('.p'), n = Math.round(prog * ps.length);
    ps.forEach((p, i) => p.classList.toggle('on', i < n));
  });

  /* ---------- topo, barra fixa e parallax ---------- */
  const topo = document.getElementById('topo');
  const hero = document.querySelector('.hero');
  const fundo = document.querySelector('[data-parallax]');
  const fixo = document.querySelector('.fixo');
  const final = document.getElementById('final');
  let noFinal = false;
  if (final) new IntersectionObserver(([e]) => { noFinal = e.isIntersecting; }, { threshold: .15 }).observe(final);
  const aoRolar = () => {
    const y = scrollY, h = hero ? hero.offsetHeight : 600;
    topo.classList.toggle('solido', y > h - 90);
    if (fixo) fixo.classList.toggle('ve', y > h * .6 && !noFinal);
    if (fundo && !reduz && y < h) fundo.style.transform = 'translate3d(0,' + (y * .18) + 'px,0)';
    pintaPalavras();
  };
  addEventListener('scroll', aoRolar, { passive: true }); aoRolar();

  /* ---------- menu do celular ---------- */
  const botao = document.querySelector('.topo__menu'), menu = document.getElementById('menu');
  const fechaMenu = () => { doc.classList.remove('menu-aberto'); botao.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  botao?.addEventListener('click', () => {
    const abre = !doc.classList.contains('menu-aberto');
    if (!abre) return fechaMenu();
    doc.classList.add('menu-aberto'); botao.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  });
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', fechaMenu));

  /* ---------- carrossel de casos ---------- */
  const trilho = document.getElementById('trilho');
  document.querySelectorAll('.carrossel__seta').forEach((b) => b.addEventListener('click', () => {
    const caso = trilho.querySelector('.caso');
    trilho.scrollBy({ left: Number(b.dataset.dir) * (caso.offsetWidth + 18), behavior: reduz ? 'auto' : 'smooth' });
  }));

  /* ---------- vídeos ---------- */
  const modal = document.querySelector('.modal-video'), mv = modal?.querySelector('video');
  const fechaVideo = () => { mv.pause(); mv.removeAttribute('src'); mv.load(); modal.hidden = true; document.body.style.overflow = ''; };
  document.querySelectorAll('.video').forEach((v) => v.addEventListener('click', () => {
    mv.src = v.dataset.src; modal.hidden = false; document.body.style.overflow = 'hidden'; mv.play().catch(() => {});
  }));
  modal?.querySelector('.modal-video__fechar').addEventListener('click', fechaVideo);
  modal?.addEventListener('click', (e) => { if (e.target === modal) fechaVideo(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (modal && !modal.hidden) fechaVideo(); if (doc.classList.contains('menu-aberto')) fechaMenu(); } });

  /* ---------- fechamento: opções montam a mensagem ---------- */
  const chips = [...document.querySelectorAll('.chip')], ctaFinal = document.getElementById('cta-final');
  if (ctaFinal) {
    const base = ctaFinal.dataset.base;
    const atual = () => {
      const s = chips.filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.textContent.trim().toLowerCase());
      ctaFinal.href = waLink(s.length ? base + ' O que mais me incomoda: ' + s.join(', ') + '.' : base);
      ctaFinal.target = '_blank'; ctaFinal.rel = 'noopener';
    };
    chips.forEach((c) => c.addEventListener('click', () => { c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); atual(); }));
    atual();
  }

  /* ---------- só com mouse: cursor, botões magnéticos, prévia dos procedimentos ---------- */
  if (mouse && !reduz) {
    const cur = document.querySelector('.cursor'), rot = cur.querySelector('.cursor__rotulo');
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    (function laco() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(laco); })();
    const rotulos = [['.carrossel .caso', 'Arraste'], ['.video', 'Assistir']];
    rotulos.forEach(([sel, txt]) => document.querySelectorAll(sel).forEach((el) => {
      el.addEventListener('mouseenter', () => { cur.classList.add('grande'); rot.textContent = txt; });
      el.addEventListener('mouseleave', () => { cur.classList.remove('grande'); });
    }));

    document.querySelectorAll('.ima').forEach((b) => {
      const forca = b.classList.contains('ima--forte') ? .45 : .28;
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * forca + 'px,' + (e.clientY - r.top - r.height / 2) * forca + 'px)';
      });
      b.addEventListener('mouseleave', () => { b.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; b.style.transform = ''; setTimeout(() => (b.style.transition = ''), 600); });
    });

    const previa = document.querySelector('.procs__previa'), pimg = previa?.querySelector('img');
    if (previa) {
    let px = 0, py = 0, qx = 0, qy = 0, ativo = false;
    document.querySelectorAll('.proc').forEach((p) => {
      p.addEventListener('mouseenter', () => { pimg.src = p.dataset.img; previa.classList.add('on'); ativo = true; });
      p.addEventListener('mouseleave', () => { previa.classList.remove('on'); ativo = false; });
      p.addEventListener('mousemove', (e) => { qx = e.clientX + 170; qy = e.clientY; });
    });
    (function laco2() { if (ativo || previa.classList.contains('on')) { px += (qx - px) * .12; py += (qy - py) * .12; previa.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)' + (previa.classList.contains('on') ? '' : ' scale(.85)'); } requestAnimationFrame(laco2); })();
    }
  }
})();
