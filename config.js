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
