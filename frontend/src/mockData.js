export const categories = [
  {
    id: 1,
    name: '⛏️ Survival',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/2d584490-5943-4cee-b90c-14c23d374212.png',
    slug: 'survival'
  },
  {
    id: 2,
    name: '🧨 Semi-Anarquia',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/246105c7-7b3d-407e-ac1a-79e027e09b4c.png',
    slug: 'semi-anarquia'
  },
  {
    id: 3,
    name: '🗡️ Practice',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/a5a63bd1-22f5-4bd9-8032-68ce88b2ebed.png',
    slug: 'practice'
  },
  {
    id: 4,
    name: '👕 Cosméticos',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/b5542cf5-26ce-4f42-898d-7e091f8a4616.png',
    slug: 'cosmeticos'
  },
  {
    id: 5,
    name: '🎉 Eventos',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/1fec4400-d9a5-4904-be58-5dc84bcac955.png',
    slug: 'eventos'
  },
  {
    id: 6,
    name: '🚫 Punições',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/03fe3332-3fd4-4fd5-a7f3-819b9332515b.png',
    slug: 'punicoes'
  },
  {
    id: 7,
    name: '🔒 Segurança',
    description: 'Veja os itens disponíveis desta categoria.',
    image: 'https://cdn.centralcart.io/stores/8622/categories/e2634021-680c-4a1f-bb1a-7add71d866f1.png',
    slug: 'seguranca'
  }
];

export const products = [
  // ===== SURVIVAL =====
  {
    id: 1,
    name: 'COPA Mensal Survival',
    price: 79.90,
    category: 'survival',
    description: 'Copa mensal com benefícios exclusivos no Survival',
    image: 'https://cdn.centralcart.io/stores/8622/packages/ed23a194-c13e-43cb-9f53-385bca15d13a.png',
    features: ['Acesso VIP', 'Itens exclusivos', 'Benefícios mensais'],
    destaque: true
  },
  {
    id: 2,
    name: 'LITE Mensal Survival',
    price: 9.90,
    category: 'survival',
    description: 'VIP básico com recursos essenciais',
    image: 'https://cdn.centralcart.io/stores/8622/packages/28d1962b-9b63-47ad-b9ae-bc50a8fae19e.png',
    features: ['Kit inicial', 'Comandos básicos', 'Chat colorido']
  },
  {
    id: 3,
    name: 'LITE Eterno Survival',
    price: 29.90,
    category: 'survival',
    description: 'VIP LITE permanente no Survival',
    image: 'https://cdn.centralcart.io/stores/8622/packages/5484a72d-7bcc-4e75-a0ef-4fce49988606.png',
    features: ['Benefícios eternos', 'Kit inicial', 'Comandos básicos']
  },
  {
    id: 4,
    name: 'VIP Mensal Survival',
    price: 19.90,
    category: 'survival',
    description: 'VIP intermediário com mais vantagens',
    image: 'https://cdn.centralcart.io/stores/8622/packages/569b34cb-a457-4093-8011-439082926b85.png',
    features: ['Kit VIP', 'Proteções extras', 'Comandos intermediários']
  },
  {
    id: 5,
    name: 'VIP Eterno Survival',
    price: 49.90,
    category: 'survival',
    description: 'VIP permanente no Survival',
    image: 'https://cdn.centralcart.io/stores/8622/packages/be5eac79-08e3-4044-964a-70db02f0d984.png',
    features: ['Benefícios eternos', 'Kit VIP', 'Todas as vantagens']
  },
  {
    id: 6,
    name: 'PLUS Mensal Survival',
    price: 39.90,
    category: 'survival',
    description: 'VIP avançado com recursos premium',
    image: 'https://cdn.centralcart.io/stores/8622/packages/1dc2e73a-b74e-4d46-a877-c2328444ba73.png',
    features: ['Kit PLUS', 'Proteções avançadas', 'Comandos premium']
  },
  {
    id: 7,
    name: 'PLUS 3 Meses Survival',
    price: 89.90,
    category: 'survival',
    description: 'VIP PLUS por 3 meses com desconto',
    image: 'https://cdn.centralcart.io/stores/8622/packages/43dd5d05-c62c-43a3-85de-1e9ce4f6326b.png',
    features: ['3 meses de acesso', 'Kit PLUS', 'Economia garantida']
  },
  {
    id: 8,
    name: 'ELITE Mensal Survival',
    price: 59.90,
    category: 'survival',
    description: 'VIP top com máximo de recursos',
    image: 'https://cdn.centralcart.io/stores/8622/packages/21b4a31b-09fc-4515-85b7-4600cfd1b781.png',
    features: ['Kit ELITE', 'Máximas proteções', 'Todos os comandos']
  },
  {
    id: 9,
    name: 'ELITE 3 Meses Survival',
    price: 149.90,
    category: 'survival',
    description: 'VIP ELITE por 3 meses',
    image: 'https://cdn.centralcart.io/stores/8622/packages/5fc265f0-bd39-4c08-b3c2-9076bcae95f5.png',
    features: ['3 meses de ELITE', 'Máximo benefício', 'Melhor custo-benefício']
  },
  
  // ===== SEMI-ANARQUIA =====
  {
    id: 10,
    name: 'COPA Mensal Anarquia',
    price: 79.90,
    category: 'semi-anarquia',
    description: 'Copa mensal no modo Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/08ced7d0-926a-4eba-8454-3f45406b419d.png',
    features: ['Acesso VIP', 'Itens exclusivos', 'Benefícios mensais'],
    destaque: true
  },
  {
    id: 11,
    name: 'LITE Mensal Anarquia',
    price: 9.90,
    category: 'semi-anarquia',
    description: 'VIP básico para Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/b39409ec-5810-42e3-9f2e-4f37901b8580.png',
    features: ['Kit inicial', 'Comandos básicos', 'Vantagens iniciais']
  },
  {
    id: 12,
    name: 'LITE Eterno Anarquia',
    price: 29.90,
    category: 'semi-anarquia',
    description: 'VIP LITE permanente no Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/070b984c-ba81-43b2-8934-02e2e1e48f4b.png',
    features: ['Benefícios eternos', 'Kit inicial', 'Acesso permanente']
  },
  {
    id: 13,
    name: 'VIP Mensal Anarquia',
    price: 19.90,
    category: 'semi-anarquia',
    description: 'VIP intermediário para Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/5e8e1a6a-4009-47b5-8339-5c5843ad0dad.png',
    features: ['Kit VIP', 'Mais recursos', 'Comandos intermediários']
  },
  {
    id: 14,
    name: 'VIP Eterno Anarquia',
    price: 49.90,
    category: 'semi-anarquia',
    description: 'VIP permanente no Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/c1443eea-3b38-4a1b-97d3-14dbdcf50600.png',
    features: ['Benefícios eternos', 'Kit completo', 'Acesso vitalício']
  },
  {
    id: 15,
    name: 'PLUS Mensal Anarquia',
    price: 39.90,
    category: 'semi-anarquia',
    description: 'VIP avançado para Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/7e7c7d24-167f-4eac-9f95-1214d3b0162f.png',
    features: ['Kit PLUS', 'Recursos avançados', 'Comandos premium']
  },
  {
    id: 16,
    name: 'PLUS 3 Meses Anarquia',
    price: 89.90,
    category: 'semi-anarquia',
    description: 'VIP PLUS por 3 meses',
    image: 'https://cdn.centralcart.io/stores/8622/packages/9bfe3ed3-f6ba-47c8-b2b1-07a267ff8d88.png',
    features: ['3 meses de acesso', 'Kit PLUS', 'Desconto especial']
  },
  {
    id: 17,
    name: 'ELITE Mensal Anarquia',
    price: 59.90,
    category: 'semi-anarquia',
    description: 'VIP top para Semi-Anarquia',
    image: 'https://cdn.centralcart.io/stores/8622/packages/777612eb-1094-4514-9ed4-bc56fbbe8d7d.png',
    features: ['Kit ELITE', 'Máximos recursos', 'Todos os comandos']
  },
  {
    id: 18,
    name: 'ELITE 3 Meses Anarquia',
    price: 149.90,
    category: 'semi-anarquia',
    description: 'VIP ELITE por 3 meses',
    image: 'https://cdn.centralcart.io/stores/8622/packages/fe10919a-4183-4e00-9642-802c7f67c7e3.png',
    features: ['3 meses de ELITE', 'Máximo benefício', 'Melhor oferta']
  },
  
  // ===== PRACTICE =====
  {
    id: 19,
    name: 'VIP Mensal Practice',
    price: 9.90,
    category: 'practice',
    description: 'VIP mensal para o modo Practice',
    image: 'https://cdn.centralcart.io/stores/8622/packages/433981a0-dc2d-410c-acfa-e9fd8ea9ff34.png',
    features: ['Kit PvP', 'Comandos Practice', 'Vantagens mensais'],
    destaque: true
  },
  {
    id: 20,
    name: 'VIP 3 Meses Practice',
    price: 24.90,
    category: 'practice',
    description: 'VIP por 3 meses no Practice',
    image: 'https://cdn.centralcart.io/stores/8622/packages/84f5462d-e8c6-4f8c-bd80-fbfd65786a55.png',
    features: ['3 meses de acesso', 'Kit PvP', 'Economia de 25%']
  },

  // ===== COSMÉTICOS =====
  {
    id: 21,
    name: 'Esconder Nick',
    price: 19.90,
    category: 'cosmeticos',
    description: 'Esconda seu nickname no servidor',
    image: 'https://cdn.centralcart.io/stores/8622/packages/8d616381-19b2-4cb4-8448-d54c9ef1c206.png',
    features: ['Nick invisível', 'Privacidade total', 'Ativação imediata']
  },
  {
    id: 22,
    name: 'Clan Tags Amarela, Verde e Azul',
    price: 16.90,
    category: 'cosmeticos',
    description: 'Tags coloridas para seu clan',
    image: 'https://cdn.centralcart.io/stores/8622/packages/6ede06b0-e91c-4d8a-b7c7-4dce2df47c38.png',
    features: ['3 cores disponíveis', 'Tag personalizada', 'Destaque no chat']
  },
  {
    id: 23,
    name: 'Clan Tags Branca, Rosa e Roxa',
    price: 16.90,
    category: 'cosmeticos',
    description: 'Tags coloridas premium para seu clan',
    image: 'https://cdn.centralcart.io/stores/8622/packages/5d50b3b1-d5d8-4e28-bbb6-62269f748bb2.png',
    features: ['3 cores premium', 'Tag personalizada', 'Estilo único']
  },

  // ===== EVENTOS =====
  {
    id: 24,
    name: 'Evento',
    price: 24.90,
    category: 'eventos',
    description: 'Participação em evento especial',
    image: 'https://cdn.centralcart.io/stores/8622/packages/d5386024-c28a-4d7c-9661-585b599754e7.png',
    features: ['Acesso ao evento', 'Recompensas exclusivas', 'Experiência única'],
    esgotado: true
  },
  {
    id: 25,
    name: 'Copa',
    price: 119.90,
    category: 'eventos',
    description: 'Participação na Copa do servidor',
    image: 'https://cdn.centralcart.io/stores/8622/packages/a74135be-5aa7-4cd1-911e-b3cfc1c216c2.png',
    features: ['Acesso à Copa', 'Prêmios especiais', 'Competição épica'],
    esgotado: true
  },

  // ===== PUNIÇÕES =====
  {
    id: 26,
    name: 'Unban',
    price: 39.90,
    category: 'punicoes',
    description: 'Remova seu banimento do servidor',
    image: 'https://cdn.centralcart.io/stores/8622/packages/8d201c19-d461-496d-bc88-1a489475d917.png',
    features: ['Remoção de ban', 'Processamento imediato', 'Volta ao servidor']
  },
  {
    id: 27,
    name: 'Unmute',
    price: 19.90,
    category: 'punicoes',
    description: 'Remova seu silenciamento do chat',
    image: 'https://cdn.centralcart.io/stores/8622/packages/52ab9271-fe76-434b-9a0e-c48c2f1e4821.png',
    features: ['Remoção de mute', 'Volte a conversar', 'Ativação rápida']
  },
  {
    id: 28,
    name: 'Unban no Discord',
    price: 9.90,
    category: 'punicoes',
    description: 'Remova seu ban do Discord do servidor',
    image: 'https://cdn.centralcart.io/stores/8622/packages/9c7441aa-198e-46d4-b426-1433ab1c635e.png',
    features: ['Desbloqueio Discord', 'Volte à comunidade', 'Processamento rápido']
  },

  // ===== SEGURANÇA =====
  {
    id: 29,
    name: 'Migração de Conta',
    price: 29.90,
    category: 'seguranca',
    description: 'Migre sua conta com segurança',
    image: 'https://cdn.centralcart.io/stores/8622/packages/e46562d6-5b6d-438d-86f4-5d83fccf9380.png',
    features: ['Transferência segura', 'Dados preservados', 'Suporte incluso']
  },
  {
    id: 30,
    name: 'Troca de Senha',
    price: 12.90,
    category: 'seguranca',
    description: 'Altere sua senha com assistência',
    image: 'https://cdn.centralcart.io/stores/8622/packages/f09f6c8c-99a7-466b-b0e6-f944162db363.png',
    features: ['Recuperação de conta', 'Nova senha segura', 'Suporte dedicado']
  }
];

export const faqs = [
  {
    id: 1,
    question: 'Como posso fazer um pedido?',
    answer: 'Para fazer um pedido, basta selecionar os produtos desejados e seguir para o checkout. Aceitamos diversas formas de pagamento.'
  },
  {
    id: 2,
    question: 'Qual o prazo de entrega?',
    answer: 'A entrega é feita de forma imediata após a confirmação do pagamento.'
  },
  {
    id: 3,
    question: 'Como funciona o suporte?',
    answer: 'Nosso suporte está disponível através do Discord no canal #tickets ou pelo email suporte@lawmc.net'
  },
  {
    id: 4,
    question: 'Quais métodos de pagamento vocês aceitam?',
    answer: 'Aceitamos Mercado Pago (Boleto e Cartão de Crédito), Pix e PayPal.'
  },
  {
    id: 5,
    question: 'O que são produtos eternos?',
    answer: 'Produtos Eternos duram enquanto o servidor estiver online. São reiniciados apenas em Resets do modo de jogo, quando o mundo e todos os itens são zerados.'
  }
];
