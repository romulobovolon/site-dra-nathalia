(() => {
  const WHATSAPP = '5565996042318';
  const PADRAO = 'Olá! Vim pelo site da Dra. Nathalia e quero marcar minha primeira consulta.';
  const FRASES = [
    ['Me olho no espelho e pareço cansada.', 'A impressão de cansaço raramente vem de um ponto só. Na consulta, a Dra. analisa o rosto inteiro, com fotos de frente e de perfil, para entender de onde ela vem. Só depois disso existe plano.'],
    ['Sinto que o tempo passou no meu rosto.', 'O tempo muda o rosto em camadas, não num ponto só. Por isso o Face Frame começa pelo que sustenta e só depois vai para o detalhe, em etapas, no ritmo que o seu rosto pede.'],
    ['Meu rosto perdeu o contorno.', 'Contorno é estrutura. A Dra. olha proporção, perfil e equilíbrio do rosto inteiro antes de indicar qualquer coisa, para que você continue se reconhecendo no espelho.'],
    ['Quero mudar, mas tenho medo de ficar artificial.', 'Esse é o medo mais comum, e é legítimo. O aspecto artificial vem de excesso e de indicação errada. No Face Frame, nem tudo o que dá para fazer precisa ser feito, e você decide tudo com calma.'],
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
  const rolar = () => { const y = scrollY; topo.classList.toggle('solido', y > 40); barra.classList.toggle('visivel', y > innerHeight * .8); linhaMetodo(); };
  addEventListener('scroll', rolar, { passive: true });

  // linha do método
  const passos = document.getElementById('passos'), linha = document.getElementById('passos-linha');
  function linhaMetodo() {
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
  const trilho = document.getElementById('trilho'), obras = [...trilho.children], cont = document.getElementById('contador');
  const total = String(obras.length).padStart(2, '0');
  const atual = () => { const c = trilho.scrollLeft + trilho.clientWidth / 2; let m = 0, d = 1e9; obras.forEach((o, i) => { const x = Math.abs(o.offsetLeft + o.offsetWidth / 2 - c); if (x < d) { d = x; m = i; } }); return m; };
  trilho.addEventListener('scroll', () => { cont.textContent = String(atual() + 1).padStart(2, '0') + ' / ' + total; }, { passive: true });
  document.querySelectorAll('[data-seta]').forEach(b => b.addEventListener('click', () => {
    const i = Math.min(obras.length - 1, Math.max(0, atual() + +b.dataset.seta));
    obras[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }));
  const ver = document.getElementById('ver');
  obras.forEach((o, i) => o.querySelector('.moldura__midia').addEventListener('click', () => {
    ver.querySelector('img').src = o.querySelector('img').src;
    ver.querySelector('.etiqueta span').textContent = 'Nº ' + String(i + 1).padStart(2, '0') + ' · Antes e depois';
    ver.showModal();
  }));
  ver.addEventListener('click', e => { if (e.target === ver || e.target.hasAttribute('data-fechar')) ver.close(); });

  // vídeos: só carregam no toque
  document.querySelectorAll('[data-video]').forEach(b => b.addEventListener('click', () => {
    const v = document.createElement('video');
    v.src = b.dataset.video; v.controls = true; v.playsInline = true; v.autoplay = true;
    b.parentElement.replaceChildren(v);
  }));
})();
