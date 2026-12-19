(() => {
  const WHATSAPP = '5565996042318';
  const PADRAO = 'Olá! Vim pelo site da Dra. Nathalia e quero marcar minha primeira consulta.';
  const FRASES = [
    ['Me olho no espelho e pareço cansada.', 'A impressão de cansaço raramente vem de um ponto só. Na consulta, a Dra. analisa o rosto inteiro, com fotos de frente e de perfil, para entender de onde ela vem. Só depois disso existe plano.'],
    ['Sinto que o tempo passou no meu rosto.', 'O tempo muda o rosto em camadas, não num ponto só. Por isso o Face Frame começa pelo que sustenta e só depois vai para o detalhe, em etapas, no ritmo que o seu rosto pede.'],
    ['Meu rosto perdeu o contorno.', 'Contorno é estrutura. A Dra. olha proporção, perfil e equilíbrio do rosto inteiro antes de indicar qualquer coisa, para que você continue se reconhecendo no espelho.'],
    ['Quero mudar, mas tenho medo de ficar artificial.', 'Esse é o medo mais comum, e é legítimo. O aspecto artificial vem de excesso e de indicação errada. No Face Frame, o plano é só o que o seu rosto precisa, e você decide tudo com calma.'],
    ['Não sei explicar. Só não me reconheço.', 'Você não precisa chegar sabendo o que quer. A primeira consulta existe para isso: você conta o que sente, a Dra. escuta e mostra o que vê. O plano vem depois.']
  ];
  let escolhida = null;
  const link = (txt) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(txt);
  const msg = (el) => {
    const fixo = el.getAttribute('data-wa');
    if (fixo) return fixo;
    if (escolhida !== null) return 'Olá! Vim pelo site da Dra. Nathalia. O que me trouxe: “' + FRASES[escolhida][0] + '” Quero marcar minha primeira consulta.';
    return PADRAO;
  };
  const atualiza = () => document.querySelectorAll('[data-wa]').forEach(a => { a.href = link(msg(a)); a.target = '_blank'; a.rel = 'noopener'; });
  atualiza();

  // frases (queixa)
  const resp = document.getElementById('resposta'), respTxt = document.getElementById('resposta-txt');
  document.querySelectorAll('.frase').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.q;
    document.querySelectorAll('.frase').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    escolhida = i; respTxt.textContent = FRASES[i][1]; resp.hidden = false; atualiza();
    const r = resp.getBoundingClientRect(); if (r.bottom > innerHeight - 90) resp.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));

  // topo e barra
  const topo = document.getElementById('topo'), barra = document.getElementById('barra');
  const rolar = () => { const y = scrollY; topo.classList.toggle('solido', y > 40); barra.classList.toggle('visivel', barra.hasAttribute('data-sempre') || y > innerHeight * .8); linhaMetodo(); };
  addEventListener('scroll', rolar, { passive: true });

  // linha do método
  const passos = document.getElementById('passos'), linha = document.getElementById('passos-linha');
  function linhaMetodo() {
    if (!passos || !passos.offsetParent) return;
    const r = passos.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    linha.style.height = (p * 100) + '%';
  }
  rolar();

  // molduras: o traço se desenha em volta
  const medir = () => document.querySelectorAll('.moldura__linha').forEach(s => { const r = s.getBoundingClientRect(); const rc = s.querySelector('rect'); rc.setAttribute('width', Math.max(0, r.width - 1)); rc.setAttribute('height', Math.max(0, r.height - 1)); s.style.setProperty('--p', Math.ceil(2 * (r.width + r.height))); });
  medir(); addEventListener('resize', medir);

  // revelar e molduras
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; requestAnimationFrame(() => el.classList.add(e.target.matches('[data-moldura]') ? 'ativa' : 'on')); io.unobserve(el); } }), { threshold: .15 });
  document.querySelectorAll('.rev,[data-moldura]').forEach(el => io.observe(el));

  // galeria
  const trilho = document.getElementById('trilho'), obras = trilho ? [...trilho.children] : [], prog = document.getElementById('progresso');
  const setas = [...document.querySelectorAll('[data-seta]')];
  const passo = () => (obras[1] ? obras[1].offsetLeft - obras[0].offsetLeft : trilho.clientWidth);
  const estado = () => {
    if (!trilho) return;
    const max = trilho.scrollWidth - trilho.clientWidth, x = trilho.scrollLeft;
    const vis = trilho.clientWidth / trilho.scrollWidth;
    if (prog) { prog.style.width = (vis * 100) + '%'; prog.style.left = (max > 0 ? (x / max) * (100 - vis * 100) : 0) + '%'; }
    setas.forEach(b => { b.disabled = +b.dataset.seta < 0 ? x < 4 : x > max - 4; });
  };
  if (trilho) trilho.addEventListener('scroll', estado, { passive: true }); addEventListener('resize', estado); estado();
  setas.forEach(b => b.addEventListener('click', () => trilho.scrollBy({ left: +b.dataset.seta * passo(), behavior: 'smooth' })));
  const ver = document.getElementById('ver');
  document.querySelectorAll('.obra, .caso').forEach(o => o.querySelector('.moldura__midia').addEventListener('click', () => {
    ver.querySelector('img').src = o.querySelector('img').src;
    ver.showModal();
  }));
  ver.addEventListener('click', e => { if (e.target === ver || e.target.hasAttribute('data-fechar')) ver.close(); });

  // vídeos: só carregam no toque
  document.querySelectorAll('[data-video]').forEach(b => b.addEventListener('click', () => {
    const v = document.createElement('video');
    v.src = b.dataset.video; v.controls = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
    document.querySelectorAll('video').forEach(o => { if (!o.paused) { o.pause(); } });
    b.parentElement.replaceChildren(v);
  }));

  // vídeo da mentoria: roda sem som quando aparece; o botão liga o som
  const autos = [...document.querySelectorAll('video[data-auto]')];
  const ioV = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
  autos.forEach(v => ioV.observe(v));
  document.querySelectorAll('[data-som]').forEach(b => b.addEventListener('click', () => {
    const v = b.parentElement.querySelector('video');
    if (v.muted) { autos.forEach(o => { if (o !== v) { o.muted = true; o.closest('.moldura__midia').querySelector('[data-som]').classList.remove('ligado'); } }); v.muted = false; v.currentTime = 0; v.play().catch(() => {}); b.classList.add('ligado'); b.querySelector('.filme__txt').textContent = 'Som ligado'; }
    else { v.muted = true; b.classList.remove('ligado'); b.querySelector('.filme__txt').textContent = 'Ouvir com som'; }
  }));

  // vitrine: vários casos, antes → a linha passa → depois → próximo
  const vit = [...document.querySelectorAll('#vitrine .vit')], fase = document.getElementById('vitrine-fase');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (vit.length) {
    let k = 0;
    const ciclo = () => {
      const v = vit[k];
      vit.forEach(x => { if (x !== v) x.classList.remove('on'); });
      v.classList.remove('depois'); v.classList.add('on'); fase.textContent = 'Antes';
      setTimeout(() => { v.classList.add('depois'); setTimeout(() => { fase.textContent = 'Depois'; }, 700); }, calmo ? 2500 : 1900);
      setTimeout(() => { k = (k + 1) % vit.length; ciclo(); }, calmo ? 6500 : 5600);
    };
    setTimeout(ciclo, 1300);
  }

  // abas do próprio site: Para pacientes / Para profissionais
  const PRO = ['profissionais', 'programa', 'depoimentos', 'para-quem', 'quem-ensina', 'duvidas-pro'];
  const pilula = document.querySelector('.abas__pilula');
  const moverPilula = () => { const a = document.querySelector('.abas a[aria-selected="true"]'); if (a && pilula) { pilula.style.left = a.offsetLeft + 'px'; pilula.style.width = a.offsetWidth + 'px'; } };
  function abrir(aba, alvo, suave) {
    document.body.dataset.aba = aba;
    document.querySelectorAll('main.aba').forEach(m => { m.hidden = m.dataset.aba !== aba; });
    document.querySelectorAll('[data-de]').forEach(el => { el.hidden = el.dataset.de !== aba; });
    document.querySelectorAll('.abas a').forEach(a => a.setAttribute('aria-selected', a.dataset.ir === aba ? 'true' : 'false'));
    moverPilula(); medir(); estado();
    document.querySelectorAll('main:not([hidden]) .rev:not(.on), main:not([hidden]) [data-moldura]:not(.ativa)').forEach(el => io.observe(el));
    const el = alvo && document.getElementById(alvo);
    if (el && !['inicio', 'profissionais'].includes(alvo)) requestAnimationFrame(() => el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' }));
    else scrollTo({ top: 0, behavior: 'auto' });
    rolar();
  }
  document.querySelectorAll('[data-ir]').forEach(a => a.addEventListener('click', e => {
    const alvo = (a.getAttribute('href') || '').replace('#', '');
    const aba = a.dataset.ir;
    if (aba === document.body.dataset.aba && !['inicio', 'profissionais'].includes(alvo)) return;
    e.preventDefault();
    history.pushState(null, '', '#' + (alvo || (aba === 'profissionais' ? 'profissionais' : 'inicio')));
    abrir(aba, alvo, aba === document.body.dataset.aba);
  }));
  const peloHash = () => { const h = location.hash.slice(1); const aba = PRO.includes(h) ? 'profissionais' : 'pacientes'; if (aba !== document.body.dataset.aba || h) abrir(aba, h, false); };
  addEventListener('popstate', peloHash);
  if (location.hash) peloHash();
  requestAnimationFrame(moverPilula); addEventListener('resize', moverPilula);
  if (document.fonts) document.fonts.ready.then(moverPilula);
})();
