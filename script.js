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

// --- Abertura: título sobe e a colagem se monta
requestAnimationFrame(() => requestAnimationFrame(() => { $(".hero").classList.add("go"); $("#stage").classList.add("go"); }));

// --- Faixas: repete o conteúdo até cobrir a tela duas vezes, para o loop não ter buraco
document.querySelectorAll("[data-mq]").forEach((row) => {
  const track = row.querySelector(".mq-track");
  for (let i = 0; i < 6 && row.scrollWidth < innerWidth * 2; i++) row.append(track.cloneNode(true));
});

// --- Revelar ao rolar (escalonado de 70 em 70 ms)
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
function reveal() {
  document.querySelectorAll(".rv, .rv-l").forEach((el, i) => { el.style.setProperty("--d", (i % 4) * 70 + "ms"); io.observe(el); });
}

// --- Parallax do manifesto
const plate = $(".motion .plate");
let ticking = false;
addEventListener("scroll", () => {
  if (ticking || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ticking = true;
  requestAnimationFrame(() => {
    plate.style.transform = `translateY(${(plate.parentElement.getBoundingClientRect().top / innerHeight) * -46}px)`;
    ticking = false;
  });
}, { passive: true });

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
  : `<div class="board-empty rv"><p class="papel-big"><span>Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no&nbsp;<a href="${ig}" target="_blank" rel="noopener">@${ZOE.instagram}</a>.</span></p><img src="/assets/pincel-amarelo.webp" alt="" aria-hidden="true"></div>`;
pg.querySelectorAll("video").forEach((v) => { v.addEventListener("mouseenter", () => v.play()); v.addEventListener("mouseleave", () => v.pause()); });

// --- Depoimentos
$("#depo-list").innerHTML = ZOE.depoimentos.length
  ? ZOE.depoimentos.map((d) => `<figure class="depo-item rv"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}${d.marca ? `, ${esc(d.marca)}` : ""}</figcaption></figure>`).join("")
  : `<p class="empty rv">Os depoimentos chegam junto com as primeiras marcas. Quer ser uma delas? <a href="#contato">Fale com a gente</a>.</p>`;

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
$("#foot-canais").innerHTML = canais.map(([, t, h]) => `<a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(t)}</a>`).join("");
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
