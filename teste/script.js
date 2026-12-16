// Versão de teste (estilo de campos de cor). Os dados editáveis ficam em /config.js

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ig = `https://instagram.com/${ZOE.instagram}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#ano").textContent = new Date().getFullYear();

// --- Camadas: cada seção gruda; a próxima entra por cima inclinada (translateX 8.61% + 15deg → nada)
const layers = [...document.querySelectorAll(".layer")];
const head = $(".head");
function fitSticky() {
  // seção mais alta que a tela gruda pelo pé, para o conteúdo inteiro passar antes da próxima cobrir
  layers.forEach((l) => (l.style.top = Math.min(0, innerHeight - l.offsetHeight) + "px"));
}
function frame() {
  let atual = layers[0];
  layers.forEach((l, i) => {
    const top = l.getBoundingClientRect().top;
    if (top <= 40) atual = l;
    if (i === 0 || reduce) return;
    const p = Math.min(1, Math.max(0, 1 - top / innerHeight)); // 0 = embaixo da tela, 1 = encostou no topo
    const k = 1 - p;
    l.style.transform = k > 0.001 ? `translateX(${8.61 * k}%) rotate(${15 * k}deg)` : "";
  });
  const cs = getComputedStyle(atual);
  head.dataset.theme = atual.dataset.theme;
  head.style.setProperty("--h-bg", cs.backgroundColor);
  head.style.setProperty("--h-tx", cs.color);
  head.style.setProperty("--h-line", cs.getPropertyValue("--line"));
  head.style.setProperty("--h-hov", cs.getPropertyValue("--hov"));
}
let ticking = false;
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
addEventListener("resize", () => { fitSticky(); frame(); });

// --- Cartões que viram: toque/clique alterna (no mouse, o hover já vira)
document.querySelectorAll(".flip").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")));

// --- Portfólio
const pg = $("#port-grid");
pg.innerHTML = ZOE.portfolio.length
  ? ZOE.portfolio.map((p) => {
      const media = p.video
        ? `<video src="${esc(p.video)}" muted loop playsinline preload="metadata" aria-label="${esc(p.titulo)}"></video>`
        : `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy">`;
      const inner = `<div class="media">${media}</div><figcaption><strong>${esc(p.titulo)}</strong><span>${esc(p.tipo || "")}</span></figcaption>`;
      return `<figure class="pc">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>` : inner}</figure>`;
    }).join("")
  : `<p class="empty">Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no <a class="lnk-u" href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.</p>`;
pg.querySelectorAll("video").forEach((v) => { v.addEventListener("mouseenter", () => v.play()); v.addEventListener("mouseleave", () => v.pause()); });

// --- Depoimentos: um por vez, com Anterior / Próximo
const dl = $("#depo-list"), prev = $("#depo-prev"), next = $("#depo-next");
const depos = ZOE.depoimentos.length
  ? ZOE.depoimentos.map((d) => `<figure class="depo-item"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}${d.marca ? `, ${esc(d.marca)}` : ""}</figcaption></figure>`)
  : [`<figure class="depo-item"><blockquote>Os depoimentos chegam junto com as primeiras marcas.</blockquote><figcaption>Quer ser uma delas? <a class="lnk-u" href="#contato">Fale com a gente</a>.</figcaption></figure>`];
dl.innerHTML = depos.join("");
let di = 0;
function showDepo() {
  dl.querySelectorAll(".depo-item").forEach((el, i) => el.classList.toggle("on", i === di));
  prev.disabled = di === 0;
  next.disabled = di === depos.length - 1;
}
prev.onclick = () => { di = Math.max(0, di - 1); showDepo(); };
next.onclick = () => { di = Math.min(depos.length - 1, di + 1); showDepo(); };
showDepo();

// --- Foto da Victória dentro da fechadura
if (ZOE.fotoVictoria) {
  const ph = $("#quem-photo");
  ph.classList.add("has-photo");
  ph.innerHTML = `<img src="${esc(ZOE.fotoVictoria)}" alt="Victória Nunes">`;
}

// --- Canais (só aparecem os preenchidos)
function formatPhone(n) {
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : n;
}
const canais = [
  ["i-insta", `@${ZOE.instagram}`, ig],
  ZOE.whatsapp && ["i-whats", formatPhone(ZOE.whatsapp), `https://wa.me/${ZOE.whatsapp}?text=${encodeURIComponent("Oi, Zoé! Vim pelo site.")}`],
  ZOE.email && ["i-mail", ZOE.email, `mailto:${ZOE.email}`],
].filter(Boolean);
$("#canais").innerHTML = canais.map(([icon, t, h]) => `<li><a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><svg class="ic"><use href="#${icon}"/></svg>${esc(t)}</a></li>`).join("");

// --- Formulário → Supabase (mesma tabela do site principal)
const form = $("#form"), status = $("#form-status");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.site) return; // robô
  delete data.site;
  let ok = true;
  form.querySelectorAll("input[required], textarea[required]").forEach((el) => {
    const bad = !el.checkValidity();
    el.setAttribute("aria-invalid", bad);
    ok &&= !bad;
  });
  if (!ok) { status.textContent = "Preencha nome, um e-mail válido e a mensagem."; form.querySelector('[aria-invalid="true"]').focus(); return; }
  for (const k in data) data[k] = data[k].trim() || null;

  const btn = form.querySelector("button"), label = btn.querySelector("span");
  btn.disabled = true; label.textContent = "Enviando…"; status.textContent = "";
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/zoe_contatos`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(data),
    });
    if (!r.ok) throw new Error(r.status);
    form.reset();
    status.textContent = "Mensagem enviada. Logo a gente te responde.";
  } catch {
    status.innerHTML = `Não foi possível enviar agora. Tente de novo ou fale pelo Instagram <a class="lnk-u" href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.`;
  } finally {
    btn.disabled = false; label.textContent = "Enviar mensagem";
  }
});

fitSticky();
frame();
addEventListener("load", () => { fitSticky(); frame(); }); // imagens podem mudar a altura das seções
