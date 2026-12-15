// ============================================================
// EDITE AQUI: contatos, portfólio, depoimentos e foto
// ============================================================
const ZOE = {
  instagram: "zoe.criative",
  whatsapp: "",            // só números com DDI e DDD, ex.: "5585999999999"
  email: "",               // ex.: "contato@zoe.com.br"
  fotoVictoria: "",        // ex.: "/assets/victoria.png" (de preferência recortada, sem fundo)
  fotoHero: "",            // foto recortada (PNG sem fundo) para a abertura; vazio = símbolo da Zoé

  // { titulo, tipo, imagem (ou video), link opcional }
  portfolio: [
    // { titulo: "Casamento Ana & João", tipo: "Gravação de evento", imagem: "/assets/portfolio/casamento.jpg", link: "https://instagram.com/p/..." },
  ],

  // { texto, nome, marca }
  depoimentos: [
    // { texto: "…", nome: "Nome da cliente", marca: "@marca" },
  ],
};

// Supabase: chave pública (publishable). A tabela só aceita inserção, ninguém consegue ler por aqui.
const SUPABASE_URL = "https://fgmhrekiowkfrqvhxorw.supabase.co";
const SUPABASE_KEY = "sb_publishable_W66Rv7VP7eEUKoYoSNlPiw_9-8TZZZk";

// ============================================================

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ig = `https://instagram.com/${ZOE.instagram}`;
$("#ano").textContent = new Date().getFullYear();

// --- Abertura: textos sobem, o risco amarelo se desenha e as anotações aparecem
requestAnimationFrame(() => requestAnimationFrame(() => $(".hero").classList.add("go")));

// --- Revelar ao rolar (escalonado de 70 em 70 ms)
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
function reveal() {
  document.querySelectorAll(".rv").forEach((el, i) => { el.style.setProperty("--d", (i % 4) * 70 + "ms"); io.observe(el); });
}

// --- Fotos recortadas (quando houver)
for (const [id, src, alt] of [["#hero-subject", ZOE.fotoHero, "Victória Nunes"], ["#quem-photo", ZOE.fotoVictoria, "Victória Nunes"]]) {
  if (!src) continue;
  const el = $(id);
  el.classList.add("has-photo");
  el.innerHTML = `<img src="${esc(src)}" alt="${alt}">`;
}

// --- Portfólio
const pg = $("#port-grid");
pg.innerHTML = ZOE.portfolio.length
  ? ZOE.portfolio.map((p) => {
      const media = p.video
        ? `<video src="${esc(p.video)}" muted loop playsinline preload="metadata" aria-label="${esc(p.titulo)}"></video>`
        : `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy">`;
      const inner = `<div class="media">${media}</div><figcaption><strong>${esc(p.titulo)}</strong><span>${esc(p.tipo || "")}</span></figcaption>`;
      return `<figure class="pc rv">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>` : inner}</figure>`;
    }).join("")
  : `<div class="empty-note rv"><p class="hand">Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no <a href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.</p></div>`;
pg.querySelectorAll("video").forEach((v) => { v.addEventListener("mouseenter", () => v.play()); v.addEventListener("mouseleave", () => v.pause()); });

// --- Depoimentos
$("#depo-list").innerHTML = ZOE.depoimentos.length
  ? ZOE.depoimentos.map((d) => `<figure class="depo-item rv"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}${d.marca ? `, ${esc(d.marca)}` : ""}</figcaption></figure>`).join("")
  : `<div class="empty-note rv"><p class="hand">Os depoimentos chegam junto com as primeiras marcas. Quer ser uma delas? <a href="#contato">Fale com a gente</a>.</p></div>`;

// --- Canais diretos (só aparecem os preenchidos)
const canais = [
  ["i-insta", `@${ZOE.instagram}`, ig],
  ZOE.whatsapp && ["i-whats", formatPhone(ZOE.whatsapp), `https://wa.me/${ZOE.whatsapp}?text=${encodeURIComponent("Oi, Zoé! Vim pelo site.")}`],
  ZOE.email && ["i-mail", ZOE.email, `mailto:${ZOE.email}`],
].filter(Boolean);
const canal = ([icon, t, h], comTexto) => `<li><a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} aria-label="${esc(t)}"><span class="circ"><svg class="ic"><use href="#${icon}"/></svg></span>${comTexto ? `<span class="txt">${esc(t)}</span>` : ""}</a></li>`;
$("#canais").innerHTML = canais.map((c) => canal(c, true)).join("");
$("#foot-canais").innerHTML = canais.map((c) => canal(c, false)).join("");
reveal(); // depois de montar portfólio e depoimentos

function formatPhone(n) {
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : n;
}

// --- Formulário → Supabase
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

  const btn = form.querySelector("button");
  const label = btn.querySelector("span");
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
    status.innerHTML = `Não foi possível enviar agora. Tente de novo ou fale pelo Instagram <a href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.`;
  } finally {
    btn.disabled = false; label.textContent = "Enviar mensagem";
  }
});
