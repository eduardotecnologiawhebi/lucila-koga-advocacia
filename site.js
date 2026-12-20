// Inserir apenas canais profissionais aprovados. Usar DDI e DDD no WhatsApp.
const contato = { whatsapp: "", email: "", endereco: "" };
const header = document.querySelector("header");
const toggle = document.querySelector(".toggle");
const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const secoes = links.map(link => document.querySelector(link.hash));

function menu(aberto) {
  header.classList.toggle("expanded", aberto);
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}
toggle.addEventListener("click", () => menu(!header.classList.contains("expanded")));
document.addEventListener("click", event => {
  if (!header.contains(event.target) || event.target.closest("a")) menu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("expanded")) {
    menu(false);
    toggle.focus();
  }
});
header.addEventListener("focusout", event => {
  if (!header.contains(event.relatedTarget)) menu(false);
});
const desktop = matchMedia("(min-width:901px)");
desktop.addEventListener("change", () => menu(false));
function posicao() {
  header.classList.toggle("opaque", scrollY > 28);
  let index = 0;
  secoes.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= header.offsetHeight + 60) index = i;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) index = links.length - 1;
  links.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", posicao, { passive: true });
window.addEventListener("resize", posicao);
posicao();

const canais = document.querySelector("#canais");
function canal(texto, url) {
  const item = document.createElement(url ? "a" : "p");
  item.textContent = texto;
  if (url) item.href = url;
  canais.append(item);
}
if (contato.whatsapp) canal("WhatsApp", "https://wa.me/" + contato.whatsapp.replace(/\D/g, ""));
if (contato.email) canal(contato.email, "mailto:" + contato.email);
if (contato.endereco) canal(contato.endereco);
if (canais.children.length) {
  canais.hidden = false;
  document.querySelector("#previa").hidden = true;
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const entrada = new IntersectionObserver((items, observer) => {
    for (const item of items) {
      if (item.isIntersecting) {
        item.target.classList.add("appear");
        observer.unobserve(item.target);
      }
    }
  }, {threshold:0.08});
  document.querySelectorAll(".profile > *, .timeline li, .areas, .stationery").forEach(node => entrada.observe(node));
}
