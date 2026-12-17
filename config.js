// ============================================================
// EDITE AQUI: contatos, portfólio, depoimentos e foto
// ============================================================
const ZOE = {
  instagram: "zoe.criative",
  whatsapp: "5598991118330", // só números com DDI e DDD
  email: "zoe.criativeagency@gmail.com",
  fotoVictoria: "/assets/victoria.webp",        // ex.: "/assets/victoria.png" (de preferência recortada, sem fundo)
  fotoHero: "",            // foto recortada (PNG sem fundo) para a abertura; vazio = símbolo da Zoé

  // Um item por trabalho: capa + todas as fotos/vídeos (vídeo .mp4 usa a .jpg de mesmo nome como capa; "drive:ID" mostra um vídeo do Drive compartilhado por link)
  // categoria: "eventos" (Cobertura de eventos) ou "conteudo" (Produção de conteúdo)
  portfolio: [
    {
      categoria: "eventos",
      titulo: "Revelação da gravidez", tipo: "Fotografia",
      capa: "/assets/portfolio/gravidez-1.webp",
      midias: ["/assets/portfolio/gravidez-1.webp", "/assets/portfolio/gravidez-2.webp", "/assets/portfolio/gravidez-3.webp", "/assets/portfolio/gravidez-4.webp", "/assets/portfolio/gravidez-5.webp", "/assets/portfolio/gravidez-6.webp", "/assets/portfolio/gravidez-7.webp", "/assets/portfolio/gravidez-8.webp", "https://drive.google.com/thumbnail?id=1D_A76mr_lI7nPwRk_kphgQBTzgQeosYN&sz=w1600"],
    },
    {
      categoria: "eventos",
      titulo: "Casamento", tipo: "Storymaker e produção de conteúdo",
      capa: "/assets/portfolio/casamento-1.webp",
      midias: ["/assets/portfolio/casamento-1.webp", "/assets/portfolio/casamento-2.webp", "/assets/portfolio/casamento-3.webp", "/assets/portfolio/casamento-4.webp", "/assets/portfolio/casamento-5.webp", "/assets/portfolio/casamento-6.webp", "/assets/portfolio/casamento-7.webp", "/assets/portfolio/casamento-8.webp", "/assets/portfolio/casamento-9.webp", "/assets/portfolio/casamento-video-1.mp4", "/assets/portfolio/casamento-video-2.mp4"],
    },
    {
      categoria: "eventos",
      titulo: "Chá revelação", tipo: "Fotografia",
      capa: "/assets/portfolio/cha-revelacao-1.webp",
      midias: ["/assets/portfolio/cha-revelacao-1.webp", "/assets/portfolio/cha-revelacao-2.webp", "/assets/portfolio/cha-revelacao-3.webp", "/assets/portfolio/cha-revelacao-4.webp", "/assets/portfolio/cha-revelacao-5.webp", "https://drive.google.com/thumbnail?id=1V14TDFM2Ax10W_GlVOLWMCvS7YKWUuw_&sz=w1600", "https://drive.google.com/thumbnail?id=1iKSJvQ7pYiPe6FrADtlppHHe3mxrbt_g&sz=w1600"],
    },
    {
      categoria: "eventos",
      titulo: "Chá de bênçãos", tipo: "Storymaker e fotografia",
      capa: "/assets/portfolio/cha-bencaos-1.webp",
      midias: ["/assets/portfolio/cha-bencaos-1.webp", "/assets/portfolio/cha-bencaos-2.webp", "/assets/portfolio/cha-bencaos-3.webp", "/assets/portfolio/cha-bencaos-4.webp", "/assets/portfolio/cha-bencaos-5.webp", "/assets/portfolio/cha-bencaos-6.webp", "/assets/portfolio/cha-bencaos-7.webp", "/assets/portfolio/cha-bencaos-8.webp"],
    },
    {
      categoria: "eventos",
      titulo: "Para cerimonial", tipo: "Fotografia",
      capa: "/assets/portfolio/cerimonial-3.webp",
      midias: ["/assets/portfolio/cerimonial-3.webp", "/assets/portfolio/cerimonial-4.webp", "/assets/portfolio/cerimonial-2.webp", "/assets/portfolio/cerimonial-1.webp"],
    },
    {
      categoria: "conteudo",
      titulo: "Clínica de estética", tipo: "Posts de captação e vídeo",
      capa: "/assets/portfolio/estetica-1.webp",
      midias: ["/assets/portfolio/estetica-1.webp", "/assets/portfolio/estetica-2.webp", "/assets/portfolio/estetica-3.webp", "/assets/portfolio/estetica-4.webp", "/assets/portfolio/estetica-5.webp", "drive:1R5Z-O0pbkJqD6-TxpnO7Uo-ZuorM3i76"],
    },
    {
      categoria: "conteudo",
      titulo: "Esportes", tipo: "Vídeos",
      capa: "https://drive.google.com/thumbnail?id=1ke5cv9AMiTzOsij_o6HWSAVXzOXxD-Oj&sz=w800",
      midias: ["drive:1ke5cv9AMiTzOsij_o6HWSAVXzOXxD-Oj", "drive:1Z4w-wbj5lqHFH83aoxavuGt2fE-b2idm", "drive:12oTgFxamV_niRHlxdKXp4lx8QmhvvIFN", "drive:1tH4l4HwoT4RC-yiF9i5_JqpfKjfcmdhn", "drive:1GZ2XfsaBkXtHb9W-bO63Hd9ZYh0N6H6w", "drive:1V9yJEnnWBsWcP-49rjzv2hbovqJ0rLXP"],
    },
  ],

  // { texto, nome, marca }
  depoimentos: [
    { texto: "Superou minhas expectativas, além de super prestativa soube traduzir muito bem o que eu queria para o meu casamento", nome: "Ariadna" },
    { texto: "Desde que descobrimos nossa gravidez chamamos a zoé para registrar esse momento único e cada detalhe e fase desse momento tem sido registrado por ela desde então.", nome: "Morgana e Davi" },
    { texto: "É muito bom poder encontrar profissionais que saibam captar a essência da marca. E no seguimento de esportes não é qualquer um que consegue isso. Só tenho a agradecer, principalmente pela leveza e atenção em cada detalhe.", nome: "Diego Brasil BJJ" },
  ],
};

// Supabase: chave pública (publishable). A tabela só aceita inserção, ninguém consegue ler por aqui.
const SUPABASE_URL = "https://fgmhrekiowkfrqvhxorw.supabase.co";
const SUPABASE_KEY = "sb_publishable_W66Rv7VP7eEUKoYoSNlPiw_9-8TZZZk";

// ============================================================
