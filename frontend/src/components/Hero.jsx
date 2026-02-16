import React from 'react';
import { Button } from './ui/button';
import { ShoppingBag } from 'lucide-react';

const Hero = () => {
  const scrollToCategories = () => {
    const element = document.getElementById('categories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://i.imgur.com/cMqRoxJ.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f23]/90 via-[#0f0f23]/85 to-[#0f0f23]"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo/Title */}
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
              Loja oficial do <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">LawMC</span>!
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Adquira VIPs, Gemas, Unbans e muito mais!
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              onClick={scrollToCategories}
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg shadow-purple-500/50 transition-all hover:scale-105"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Acessar produtos
            </Button>
          </div>

          {/* Server IP */}
          <div className="pt-12">
            <div className="inline-block bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-lg px-6 py-3">
              <p className="text-purple-300 text-sm mb-1">Conecte-se ao servidor:</p>
              <p className="text-white text-xl font-mono font-bold">lawmc.net</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0f23] to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
