import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

const Header = ({ cartItems, removeFromCart, cartTotal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f23]/95 backdrop-blur-sm border-b border-purple-500/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <a href="/" className="text-2xl font-bold text-white flex items-center">
              <span className="text-purple-400">Law</span>MC
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-gray-300 hover:text-purple-400 transition-colors">
              Início
            </a>
            <a href="#categories" className="text-gray-300 hover:text-purple-400 transition-colors">
              Produtos
            </a>
            <a href="#info" className="text-gray-300 hover:text-purple-400 transition-colors">
              Informações
            </a>
            <a href="#faq" className="text-gray-300 hover:text-purple-400 transition-colors">
              FAQ
            </a>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar produto"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Cart */}
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="relative border-purple-500/50 hover:border-purple-400 text-white">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItems.length}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-[#0f0f23] border-purple-500/20">
                <SheetHeader>
                  <SheetTitle className="text-white">Carrinho</SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-4">
                  {cartItems.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">Seu carrinho está vazio</p>
                  ) : (
                    <>
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-purple-500/10 rounded-lg">
                          <div className="flex-1">
                            <h4 className="text-white font-medium">{item.name}</h4>
                            <p className="text-purple-400 text-sm">R$ {item.price.toFixed(2)}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <div className="border-t border-purple-500/20 pt-4 mt-4">
                        <div className="flex justify-between items-center text-white mb-4">
                          <span className="text-lg font-bold">Total:</span>
                          <span className="text-2xl font-bold text-purple-400">R$ {cartTotal.toFixed(2)}</span>
                        </div>
                        <Button 
                          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                          onClick={() => window.location.href = '/checkout'}
                        >
                          Ir para a compra
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t border-purple-500/20">
            <a href="#home" className="block text-gray-300 hover:text-purple-400 transition-colors py-2">
              Início
            </a>
            <a href="#categories" className="block text-gray-300 hover:text-purple-400 transition-colors py-2">
              Produtos
            </a>
            <a href="#info" className="block text-gray-300 hover:text-purple-400 transition-colors py-2">
              Informações
            </a>
            <a href="#faq" className="block text-gray-300 hover:text-purple-400 transition-colors py-2">
              FAQ
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
