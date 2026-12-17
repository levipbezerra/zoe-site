// Portfólio: um cartão por trabalho; ao clicar, abre a galeria com todas as fotos e vídeos.
// Os trabalhos ficam em /config.js (ZOE.portfolio). Usado pelo site e pela versão anterior (/anterior).
(() => {
  const grid = document.querySelector("#port-grid");
  if (!grid) return;
  const e = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isDrive = (src) => src.startsWith("drive:"); // vídeo grande que fica no Drive (precisa estar compartilhado por link)
  const isVideo = (src) => isDrive(src) || /\.(mp4|webm|mov)$/i.test(src);
  const poster = (src) => src.replace(/\.(mp4|webm|mov)$/i, ".jpg");
  const conta = (n, um, varios) => n ? `${n} ${n === 1 ? um : varios}` : "";

  if (!ZOE.portfolio.length) {
    grid.innerHTML = `<p class="empty">Os primeiros trabalhos da Zoé entram aqui em breve. Enquanto isso, os bastidores estão no <a href="https://instagram.com/${e(ZOE.instagram)}" target="_blank" rel="noopener">@${e(ZOE.instagram)}</a>.</p>`;
    return;
  }

  const card = (p, i) => {
    const midias = p.midias || [p.capa];
    const v = midias.filter(isVideo).length, f = midias.length - v;
    const resumo = [conta(f, "foto", "fotos"), conta(v, "vídeo", "vídeos")].filter(Boolean).join(" e ");
    return `<figure class="pc rv"><button class="pc-open" type="button" data-i="${i}" aria-label="Abrir ${e(p.titulo)}: ${resumo}">
      <div class="media"><img src="${e(p.capa)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='/assets/simbolo-amarelo.svg';this.classList.add('sem-capa')"></div>
      <figcaption><strong>${e(p.titulo)}</strong><span>${e(p.tipo || "")}${resumo ? ` · ${resumo}` : ""}</span></figcaption>
    </button></figure>`;
  };
  const grupos = [["eventos", "Cobertura de eventos", "Fotografia e storymaker"], ["conteudo", "Produção de conteúdo", "Vídeos, posts e resultados"]];
  grid.innerHTML = grupos.map(([cat, titulo, sub]) => {
    const itens = ZOE.portfolio.map((p, i) => [p, i]).filter(([p]) => p.categoria === cat);
    return itens.length ? `<h3 class="port-cat"><span>${titulo}</span><small>${sub}</small></h3>${itens.map(([p, i]) => card(p, i)).join("")}` : "";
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
      <div class="gal-list">${(p.midias || [p.capa]).map((src) => isDrive(src)
        ? `<iframe src="https://drive.google.com/file/d/${e(src.slice(6))}/preview" allow="autoplay; fullscreen" loading="lazy" title="Vídeo de ${e(p.titulo)}"></iframe>`
        : isVideo(src)
        ? `<video src="${e(src)}" poster="${e(poster(src))}" controls playsinline preload="none"></video>`
        : `<img src="${e(src)}" alt="${e(p.titulo)}" loading="lazy">`).join("")}</div>`;
    dlg.querySelector(".gal-close").onclick = () => dlg.close();
    dlg.showModal();
    dlg.querySelector(".gal-list").scrollTop = 0;
  });
})();
