import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { ChevronRight, Shield, CreditCard, Wallet } from 'lucide-react';
import Footer from './Footer';
import { toast } from '../hooks/use-toast';

const Checkout = ({ cartItems, cartTotal }) => {
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('pix');
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    nickname: '',
    isBedrockPlayer: false
  });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyCoupon = () => {
    // Simulação de cupom
    if (couponCode.toLowerCase() === 'lawmc10') {
      setDiscount(cartTotal * 0.1);
      toast({
        title: "Cupom aplicado!",
        description: "10% de desconto adicionado ao seu pedido.",
        duration: 3000,
      });
    } else if (couponCode.trim() !== '') {
      toast({
        title: "Cupom inválido",
        description: "O cupom digitado não é válido.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.email || !formData.nickname) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    toast({
      title: "Pedido realizado!",
      description: `Processando pagamento via ${selectedPayment === 'pix' ? 'Pix' : selectedPayment === 'credit' ? 'Cartão de Crédito' : 'PayPal'}`,
      duration: 5000,
    });

    console.log('Processando pagamento...', {
      formData,
      paymentMethod: selectedPayment,
      items: cartItems,
      total: cartTotal - discount
    });
  };

  const finalTotal = cartTotal - discount;

  return (
    <>
      <div className="min-h-screen bg-[#0f0f23] pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-400 mb-8">
            <button onClick={() => navigate('/')} className="hover:text-purple-400 transition-colors">
              Início
            </button>
            <ChevronRight className="h-4 w-4 mx-2" />
            <span className="text-white">Checkout</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Payment & Contact */}
            <div className="lg:col-span-2 space-y-8">
              {/* Payment Methods */}
              <Card className="bg-[#1a1a2e] border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Formas de pagamento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Pix */}
                  <div 
                    onClick={() => setSelectedPayment('pix')}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'pix' 
                        ? 'bg-purple-600/20 border-2 border-purple-500' 
                        : 'bg-purple-500/10 border-2 border-transparent hover:border-purple-500/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
                        <Wallet className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Pix</h3>
                        <p className="text-sm text-gray-400">Aprovação imediata</p>
                      </div>
                    </div>
                    {selectedPayment === 'pix' && (
                      <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>

                  {/* Credit Card */}
                  <div 
                    onClick={() => setSelectedPayment('credit')}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'credit' 
                        ? 'bg-purple-600/20 border-2 border-purple-500' 
                        : 'bg-purple-500/10 border-2 border-transparent hover:border-purple-500/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Cartão de crédito</h3>
                        <p className="text-sm text-gray-400">Aprovação imediata</p>
                      </div>
                    </div>
                    {selectedPayment === 'credit' && (
                      <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>

                  {/* PayPal */}
                  <div 
                    onClick={() => setSelectedPayment('paypal')}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${
                      selectedPayment === 'paypal' 
                        ? 'bg-purple-600/20 border-2 border-purple-500' 
                        : 'bg-purple-500/10 border-2 border-transparent hover:border-purple-500/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">P</span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">PayPal</h3>
                        <p className="text-sm text-gray-400">Aprovação imediata</p>
                      </div>
                    </div>
                    {selectedPayment === 'paypal' && (
                      <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="bg-[#1a1a2e] border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Informações de contato</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nome" className="text-gray-300">Nome completo *</Label>
                      <Input
                        id="nome"
                        name="nome"
                        type="text"
                        placeholder="Digite seu nome completo"
                        value={formData.nome}
                        onChange={handleInputChange}
                        className="bg-[#0f0f23] border-purple-500/30 text-white placeholder-gray-500 focus:border-purple-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-[#0f0f23] border-purple-500/30 text-white placeholder-gray-500 focus:border-purple-500"
                        required
                      />
                    </div>

                    <div className="flex items-center space-x-2 p-4 bg-purple-500/10 rounded-lg">
                      <Checkbox
                        id="isBedrockPlayer"
                        checked={formData.isBedrockPlayer}
                        onCheckedChange={(checked) => 
                          setFormData({ ...formData, isBedrockPlayer: checked })
                        }
                        className="border-purple-500"
                      />
                      <label
                        htmlFor="isBedrockPlayer"
                        className="text-white text-sm font-medium leading-none cursor-pointer"
                      >
                        Sou jogador Bedrock
                      </label>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nickname" className="text-gray-300">Nickname *</Label>
                      <Input
                        id="nickname"
                        name="nickname"
                        type="text"
                        placeholder="Seu nickname no servidor"
                        value={formData.nickname}
                        onChange={handleInputChange}
                        className="bg-[#0f0f23] border-purple-500/30 text-white placeholder-gray-500 focus:border-purple-500"
                        required
                      />
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-[#1a1a2e] border-purple-500/30 sticky top-24">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white text-2xl">Resumo</CardTitle>
                    <div className="flex items-center space-x-1 text-green-400 text-sm">
                      <Shield className="h-4 w-4" />
                      <span>Seguro</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-400 mb-4">Seu carrinho está vazio</p>
                      <Button 
                        onClick={() => navigate('/')}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        Voltar para a loja
                      </Button>
                    </div>
                  ) : (
                    <>
                      {/* Cart Items */}
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {cartItems.map((item, index) => (
                          <div key={`${item.id}-${index}`} className="flex justify-between items-center p-3 bg-purple-500/10 rounded-lg">
                            <div className="flex-1">
                              <p className="text-white text-sm font-medium">{item.name}</p>
                              <p className="text-purple-400 text-xs">1x</p>
                            </div>
                            <span className="text-white font-semibold">R$ {item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Coupon */}
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            type="text"
                            placeholder="Cupom de desconto"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="bg-[#0f0f23] border-purple-500/30 text-white placeholder-gray-500"
                          />
                          <Button 
                            onClick={handleApplyCoupon}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                          >
                            Aplicar
                          </Button>
                        </div>
                        {discount > 0 && (
                          <p className="text-green-400 text-sm">Cupom aplicado! -R$ {discount.toFixed(2)}</p>
                        )}
                      </div>

                      {/* Totals */}
                      <div className="space-y-3 pt-4 border-t border-purple-500/20">
                        <div className="flex justify-between text-gray-300">
                          <span>Subtotal</span>
                          <span>R$ {cartTotal.toFixed(2)}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-green-400">
                            <span>Desconto</span>
                            <span>-R$ {discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-white text-xl font-bold pt-3 border-t border-purple-500/20">
                          <span>Total</span>
                          <span className="text-purple-400">R$ {finalTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Checkout Button */}
                      <Button 
                        onClick={handleSubmit}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg py-6 rounded-lg shadow-lg shadow-purple-500/50"
                      >
                        Finalizar Compra
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
