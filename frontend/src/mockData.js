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
  {
    id: 1,
    name: 'VIP Bronze',
    price: 15.90,
    category: 'survival',
    description: 'Tenha acesso a vantagens exclusivas no modo Survival',
    features: ['Kit inicial', 'Proteção extra', 'Comandos especiais']
  },
  {
    id: 2,
    name: 'VIP Prata',
    price: 29.90,
    category: 'survival',
    description: 'Mais benefícios para sua jornada no Survival',
    features: ['Todos do Bronze', 'Kit Premium', 'Mais proteções']
  },
  {
    id: 3,
    name: 'VIP Ouro',
    price: 49.90,
    category: 'survival',
    description: 'O melhor VIP para dominar o Survival',
    features: ['Todos do Prata', 'Kit VIP', 'Comandos exclusivos']
  },
  {
    id: 4,
    name: 'Desbanimento',
    price: 19.90,
    category: 'punicoes',
    description: 'Remova seu banimento do servidor',
    features: ['Remoção imediata', 'Suporte incluso']
  },
  {
    id: 5,
    name: 'Gemas 1000',
    price: 9.90,
    category: 'eventos',
    description: '1000 Gemas para usar na loja do servidor',
    features: ['Entrega instantânea', 'Use em qualquer modo']
  },
  {
    id: 6,
    name: 'Tag Personalizada',
    price: 12.90,
    category: 'cosmeticos',
    description: 'Crie sua tag personalizada única',
    features: ['Cores customizadas', 'Destaque-se no chat']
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
    answer: 'Nosso suporte está disponível através do Discord no canal #tickets ou pelo email suporte@bawmc.net'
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
