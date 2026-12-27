/* Ferro — configuração do site. Tudo o que está aqui é público: não ponhas chaves secretas. */
window.FERRO={
  // Supabase > Project Settings > API: "Project URL" e a chave pública ("anon" ou "publishable"). NUNCA a "service_role"/"secret".
  supabase:{url:'https://nrzctlcycenvglnuzxih.supabase.co',chave:'sb_publishable_ZEeONafKnEyoseyGgl3bzw_v9_PbxBM'},
  ia:false,       // põe false se não ativares a função "ia"
  strava:false,   // põe true só depois de configurares o Strava (ver LEIA-ME.md)
  // Links de pagamento. Também se configuram dentro da app, em Apoiar o projeto, com a conta de dono.
  doar:{'3':'','5':'','10':'','20':'',livre:''},
  email:''        // email de suporte, opcional
};
