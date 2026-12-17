# Zoé · site

Site estático (HTML/CSS/JS, sem build). Publicado no Vercel.

**Para editar contatos, portfólio, depoimentos e fotos (`fotoHero` na abertura e `fotoVictoria` em "Quem está por trás"; de preferência PNG recortado, sem fundo):** abra `config.js` e mexa só no bloco `ZOE` (vale para o site e para a versão anterior em `/anterior`).
Imagens novas vão em `assets/` (ex.: `assets/portfolio/`).

**Mensagens do formulário** caem na tabela `zoe_contatos` do Supabase (projeto "levipbezerra's Project").
Para ler: Supabase → Table Editor → `zoe_contatos`.

Fontes: Archivo (no lugar da Agrandir Narrow, que é paga), Sniglet, Caveat (anotações à mão) e Mrs Saint Delafield (assinatura), servidas de `assets/fonts/`.
Se tiver a licença da Agrandir Narrow em webfont, coloque os `.woff2` em `assets/fonts/` e adicione o `@font-face` com o nome "Agrandir Narrow" no topo do `styles.css`; o site passa a usá-la sozinho.
