import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Zap, Shield, Headphones, CreditCard } from 'lucide-react';

const InfoSection = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-purple-400" />,
      title: 'Envio imediato',
      description: 'Receba pelo pacote que comprou em poucos segundos após a confirmação do pagamento.'
    },
    {
      icon: <Headphones className="h-8 w-8 text-purple-400" />,
      title: 'Suporte',
      description: 'Em caso de dúvidas, entre em contato com o nosso suporte via Discord ou pelo email suporte@bawmc.net.'
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-400" />,
      title: 'Compra segura',
      description: 'Seus dados são criptografados de ponta-a-ponta e processados pelo método de pagamento escolhido.'
    },
    {
      icon: <CreditCard className="h-8 w-8 text-purple-400" />,
      title: 'Métodos de pagamento',
      description: 'Aceitamos Mercado Pago (Boleto e Cartão de Crédito), Pix e PayPal.'
    }
  ];

  return (
    <section id="info" className="py-20 bg-gradient-to-b from-[#0f0f23] to-[#1a0a2e]">
      <div className="container mx-auto px-4">
        {/* Main Info Banner */}
        <div className="mb-16 relative overflow-hidden rounded-2xl">
          <div 
            className="relative bg-cover bg-center p-12 md:p-16"
            style={{
              backgroundImage: 'url(https://i.imgur.com/f1cclF1.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-pink-900/80"></div>
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Bem-vindo à Loja do BawMC
              </h2>
              <div className="space-y-4 text-gray-200">
                <p className="text-lg">
                  Aqui você pode adquirir <strong className="text-purple-300">VIPs</strong>, <strong className="text-purple-300">Unbans</strong>, <strong className="text-purple-300">Gemas</strong> e muito mais para melhorar sua experiência no servidor!
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-start">
                    <div className="bg-purple-500 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">Benefícios dos VIPs</h3>
                      <p className="text-sm">Quer saber tudo que cada VIP oferece? Acesse nosso Discord para mais informações.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-purple-500 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">Itens Eternos</h3>
                      <p className="text-sm">Produtos Eternos duram enquanto o servidor estiver online. São reiniciados apenas em Resets do modo de jogo, quando o mundo e todos os itens são zerados.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-purple-500 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">Dúvidas ou problemas?</h3>
                      <p className="text-sm">Abra um ticket no canal <strong>#tickets</strong> do nosso Discord: <a href="https://discord.bawmc.net" className="text-purple-300 hover:text-purple-200 underline">discord.bawmc.net</a> ou envie um email para <a href="mailto:suporte@bawmc.net" className="text-purple-300 hover:text-purple-200 underline">suporte@bawmc.net</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-purple-900/20 border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-white text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const Check = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default InfoSection;
