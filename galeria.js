// Portfólio: um cartão por trabalho; ao clicar, abre a galeria com todas as fotos e vídeos.
// Os trabalhos ficam em /config.js (ZOE.portfolio). Usado pelo site principal e por /teste.
(() => {
  const grid = document.querySelector("#port-grid");
  if (!grid) return;
  const e = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);
  const poster = (src) => src.replace(/\.(mp4|webm|mov)$/i, ".jpg");
  const conta = (n, um, varios) => n ? `${n} ${n === 1 ? um : varios}` : "";

  if (!ZOE.portfolio.length) {
    grid.innerHTML = `<p class="empty">Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no <a href="https://instagram.com/${e(ZOE.instagram)}" target="_blank" rel="noopener">@${e(ZOE.instagram)}</a>.</p>`;
    return;
  }

  grid.innerHTML = ZOE.portfolio.map((p, i) => {
    const midias = p.midias || [p.capa];
    const v = midias.filter(isVideo).length, f = midias.length - v;
    const resumo = [conta(f, "foto", "fotos"), conta(v, "vídeo", "vídeos")].filter(Boolean).join(" e ");
    return `<figure class="pc rv"><button class="pc-open" type="button" data-i="${i}" aria-label="Abrir ${e(p.titulo)}: ${resumo}">
      <div class="media"><img src="${e(p.capa)}" alt="" loading="lazy"></div>
      <figcaption><strong>${e(p.titulo)}</strong><span>${e(p.tipo || "")}${resumo ? ` · ${resumo}` : ""}</span></figcaption>
    </button></figure>`;
  }).join("");

  const dlg = document.createElement("dialog");
  dlg.className = "galeria";
  document.body.append(dlg);
  dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); }); // clique fora fecha
  dlg.addEventListener("close", () => dlg.querySelectorAll("video").forEach((vd) => vd.pause()));

  grid.addEventListener("click", (ev) => {
    const b = ev.target.closest(".pc-open");
    if (!b) return;
    const p = ZOE.portfolio[b.dataset.i];
    dlg.innerHTML = `<div class="gal-head"><div><strong>${e(p.titulo)}</strong><span>${e(p.tipo || "")}</span></div><button type="button" class="gal-close" aria-label="Fechar galeria">Fechar ✕</button></div>
      <div class="gal-list">${(p.midias || [p.capa]).map((src) => isVideo(src)
        ? `<video src="${e(src)}" poster="${e(poster(src))}" controls playsinline preload="none"></video>`
        : `<img src="${e(src)}" alt="${e(p.titulo)}" loading="lazy">`).join("")}</div>`;
    dlg.querySelector(".gal-close").onclick = () => dlg.close();
    dlg.showModal();
    dlg.querySelector(".gal-list").scrollTop = 0;
  });
})();
