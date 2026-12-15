// ============================================================
// EDITE AQUI: contatos, portfólio, depoimentos e foto
// ============================================================
const ZOE = {
  instagram: "zoe.criative",
  whatsapp: "",            // só números com DDI e DDD, ex.: "5585999999999"
  email: "",               // ex.: "contato@zoe.com.br"
  fotoVictoria: "",        // ex.: "/assets/victoria.jpg"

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

// --- Hero: a fechadura abre com a rolagem
const hero = $(".hero"), stage = $(".hero-stage"), key = $(".hero-key"), text = $(".hero-text"), hint = $(".hero-hint");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function frame() {
  const total = hero.offsetHeight - innerHeight;
  const p = reduce || total <= 0 ? 0 : Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total));
  const s = Math.pow(40, p * p * p); // cresce devagar e acelera no fim
  const w = key.offsetWidth, h = key.offsetHeight;
  // offsetLeft/Top ignoram o translate(-50%), então são o centro; a âncora fica no círculo da fechadura (35% da altura)
  const ax = key.offsetLeft, ay = key.offsetTop - h * 0.5 + h * 0.35;
  const kw = w * s, kh = h * s;
  stage.style.setProperty("--kw", kw + "px");
  stage.style.setProperty("--mx", ax - kw * 0.5 + "px");
  stage.style.setProperty("--my", ay - kh * 0.35 + "px");
  key.style.transform = `scale(${s})`;
  key.style.opacity = Math.max(0, 1 - p * 2.2);
  text.style.opacity = hint.style.opacity = Math.max(0, 1 - p * 3);
}
let ticking = false;
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
addEventListener("resize", frame);
frame();

// --- Portfólio
const pg = $("#port-grid");
pg.innerHTML = ZOE.portfolio.length
  ? ZOE.portfolio.map((p) => {
      const media = p.video
        ? `<video src="${esc(p.video)}" muted loop playsinline preload="metadata" aria-label="${esc(p.titulo)}"></video>`
        : `<img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy">`;
      const inner = `<div class="port-media">${media}</div><figcaption><strong>${esc(p.titulo)}</strong><span>${esc(p.tipo || "")}</span></figcaption>`;
      return `<figure class="port-item">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>` : inner}</figure>`;
    }).join("")
  : `<p class="empty">Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no <a href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.</p>`;
pg.querySelectorAll("video").forEach((v) => { v.addEventListener("mouseenter", () => v.play()); v.addEventListener("mouseleave", () => v.pause()); });

// --- Depoimentos
$("#depo-list").innerHTML = ZOE.depoimentos.length
  ? ZOE.depoimentos.map((d) => `<figure class="depo-item"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}${d.marca ? `, ${esc(d.marca)}` : ""}</figcaption></figure>`).join("")
  : `<p class="empty">Os depoimentos chegam junto com as primeiras marcas. Quer ser uma delas? <a href="#contato">Fale com a gente</a>.</p>`;

// --- Foto da Victória dentro da fechadura
if (ZOE.fotoVictoria) {
  const ph = $("#quem-photo");
  ph.classList.add("has-photo");
  ph.innerHTML = `<img src="${esc(ZOE.fotoVictoria)}" alt="Victória Nunes">`;
}

// --- Canais diretos (só aparecem os preenchidos)
const canais = [
  ["Instagram", `@${ZOE.instagram}`, ig],
  ZOE.whatsapp && ["WhatsApp", formatPhone(ZOE.whatsapp), `https://wa.me/${ZOE.whatsapp}?text=${encodeURIComponent("Oi, Zoé! Vim pelo site.")}`],
  ZOE.email && ["E-mail", ZOE.email, `mailto:${ZOE.email}`],
].filter(Boolean);
$("#canais").innerHTML = canais.map(([n, t, h]) => `<li><span>${n}</span><a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(t)}</a></li>`).join("");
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
  btn.disabled = true; btn.textContent = "Enviando…"; status.textContent = "";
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
    btn.disabled = false; btn.textContent = "Enviar mensagem";
  }
});
