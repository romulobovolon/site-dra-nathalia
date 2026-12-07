document.documentElement.classList.add("js");
// ⚠️ CONFIRMAR o número do WhatsApp da clínica (55 + DDD + número)
const WHATSAPP = "5565996042318";
const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.dataset.wa);
  a.target = "_blank"; a.rel = "noopener";
  if (a.classList.contains("cta") && a.querySelector(".pulse")) a.insertAdjacentHTML("afterbegin", WA_ICON);
  if (a.classList.contains("ponte")) { a.classList.add("wa"); a.insertAdjacentHTML("afterbegin", '<span class="ic-wa">' + WA_ICON + '</span>'); a.insertAdjacentHTML("beforeend", '<i class="pulse" aria-hidden="true"></i>'); }
});

// Página atual destacada no menu
const pagina = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a, .gaveta a").forEach(a => { if (a.getAttribute("href") === pagina) a.setAttribute("aria-current", "page"); });

// Topo: fica sólido ao rolar
const topo = document.getElementById("topo");
const onScroll = () => topo.classList.toggle("solido", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Menu mobile
const burger = document.querySelector(".burger"), gaveta = document.querySelector(".gaveta");
const menu = abre => { document.body.classList.toggle("menu-aberto", abre); burger.setAttribute("aria-expanded", abre); gaveta.setAttribute("aria-hidden", !abre); topo.classList.toggle("solido", abre || scrollY > 40); };
burger.addEventListener("click", () => menu(!document.body.classList.contains("menu-aberto")));
gaveta.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu(false)));

// Entrada suave dos blocos
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".sobe").forEach(el => io.observe(el));

// Antes/depois
document.querySelectorAll(".ba input").forEach(r => r.addEventListener("input", () => r.parentElement.style.setProperty("--pos", r.value + "%")));

// Carrossel de casos: setas + bolinhas
const car = document.getElementById("carrossel");
if (car) {
  const casos = [...car.querySelectorAll(".caso")], passo = () => casos[0].offsetWidth + 12;
  document.querySelectorAll(".setas button").forEach(b => b.addEventListener("click", () => car.scrollBy({ left: passo() * +b.dataset.dir, behavior: "smooth" })));
  const pontos = document.getElementById("pontos");
  if (pontos) {
    pontos.innerHTML = casos.map(() => "<i></i>").join("");
    const marca = () => { const i = Math.min(Math.round(car.scrollLeft / passo()), casos.length - 1); [...pontos.children].forEach((p, k) => p.classList.toggle("on", k === i)); };
    car.addEventListener("scroll", marca, { passive: true }); marca();
  }
}

// Reels: toca um por vez, com som
const reels = [...document.querySelectorAll(".reel")];
reels.forEach(r => r.addEventListener("click", () => {
  const v = r.querySelector("video");
  if (v.paused) { reels.forEach(o => { if (o !== r) { o.querySelector("video").pause(); o.classList.remove("tocando"); } }); v.play(); r.classList.add("tocando"); }
  else { v.pause(); r.classList.remove("tocando"); }
}));

// Barra fixa sutil: aparece assim que a pessoa começa a rolar e some no fechamento (que já tem o mesmo botão)
const fixo = document.querySelector(".fixo"), final = document.getElementById("final");
if (fixo) {
  let noFinal = false;
  const atualizaFixo = () => fixo.classList.toggle("ve", scrollY > 80 && !noFinal);
  addEventListener("scroll", atualizaFixo, { passive: true }); atualizaFixo();
  if (final) new IntersectionObserver(([e]) => { noFinal = e.isIntersecting; atualizaFixo(); }, { threshold: .2 }).observe(final);
}

/* fechamento: chips montam a mensagem do WhatsApp */
(function(){
  const chips=[...document.querySelectorAll('.chip')], ctaFinal=document.getElementById('cta-final');
  if(!ctaFinal) return;
  const base=ctaFinal.dataset.base;
  ctaFinal.insertAdjacentHTML('afterbegin', WA_ICON);
  const atual=()=>{
    const s=chips.filter(c=>c.getAttribute('aria-pressed')==='true').map(c=>c.textContent.trim().toLowerCase());
    const msg=s.length? base+' O que mais me incomoda: '+s.join(', ')+'.' : base;
    ctaFinal.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg);
    ctaFinal.target='_blank'; ctaFinal.rel='noopener';
  };
  chips.forEach(c=>c.addEventListener('click',()=>{c.setAttribute('aria-pressed',String(c.getAttribute('aria-pressed')!=='true'));atual();}));
  atual();
})();
