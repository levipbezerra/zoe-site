// ============================================================
// EDITE AQUI: contatos, portfólio, depoimentos e foto
// ============================================================
const ZOE = {
  instagram: "zoe.criative",
  whatsapp: "5598991118330", // só números com DDI e DDD
  email: "zoe.criativeagency@gmail.com",
  fotoVictoria: "",        // ex.: "/assets/victoria.png" (de preferência recortada, sem fundo)
  fotoHero: "",            // foto recortada (PNG sem fundo) para a abertura; vazio = símbolo da Zoé

  // Um item por trabalho: capa + todas as fotos/vídeos (vídeo .mp4 usa a .jpg de mesmo nome como capa)
  portfolio: [
    {
      titulo: "Revelação da gravidez", tipo: "Fotografia",
      capa: "/assets/portfolio/gravidez-1.webp",
      midias: ["/assets/portfolio/gravidez-1.webp", "/assets/portfolio/gravidez-2.webp", "/assets/portfolio/gravidez-3.webp", "/assets/portfolio/gravidez-4.webp", "/assets/portfolio/gravidez-5.webp"],
    },
    {
      titulo: "Casamento", tipo: "Storymaker e produção de conteúdo",
      capa: "/assets/portfolio/casamento-1.webp",
      midias: ["/assets/portfolio/casamento-1.webp", "/assets/portfolio/casamento-2.webp", "/assets/portfolio/casamento-3.webp", "/assets/portfolio/casamento-video-1.mp4", "/assets/portfolio/casamento-video-2.mp4"],
    },
    {
      titulo: "Chá revelação", tipo: "Fotografia",
      capa: "/assets/portfolio/cha-revelacao-1.webp",
      midias: ["/assets/portfolio/cha-revelacao-1.webp", "/assets/portfolio/cha-revelacao-2.webp", "/assets/portfolio/cha-revelacao-3.webp", "/assets/portfolio/cha-revelacao-4.webp"],
    },
    {
      titulo: "Chá de bênçãos", tipo: "Storymaker e fotografia",
      capa: "/assets/portfolio/cha-bencaos-1.webp",
      midias: ["/assets/portfolio/cha-bencaos-1.webp", "/assets/portfolio/cha-bencaos-2.webp", "/assets/portfolio/cha-bencaos-3.webp"],
    },
    {
      titulo: "Para cerimonial", tipo: "Fotografia",
      capa: "/assets/portfolio/cerimonial-3.webp",
      midias: ["/assets/portfolio/cerimonial-3.webp", "/assets/portfolio/cerimonial-2.webp", "/assets/portfolio/cerimonial-1.webp"],
    },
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
