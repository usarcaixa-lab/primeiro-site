import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { products, categories } from '../mockData';

const Header = ({ cartItems, removeFromCart, cartTotal, onProductSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      const filtered = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleProductClick = (product) => {
    setSearchQuery('');
    setShowSearchResults(false);
    
    // Navigate to home if not already there
    if (window.location.pathname !== '/') {
      navigate('/');
    }
    
    // Wait a bit for navigation then scroll and open category
    setTimeout(() => {
      const categoriesSection = document.getElementById('categories');
      if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      
      // Trigger product search callback to open the category modal
      if (onProductSearch) {
        setTimeout(() => {
          onProductSearch(product);
        }, 500);
      }
    }, 100);
  };

  const scrollToSection = (sectionId) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f23]/95 backdrop-blur-sm border-b border-purple-500/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <button onClick={() => navigate('/')} className="text-2xl font-bold text-white flex items-center hover:opacity-80 transition-opacity">
              <span className="text-purple-400">Law</span>MC
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-purple-400 transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('categories')} className="text-gray-300 hover:text-purple-400 transition-colors">
              Produtos
            </button>
            <button onClick={() => scrollToSection('info')} className="text-gray-300 hover:text-purple-400 transition-colors">
              Informações
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-300 hover:text-purple-400 transition-colors">
              FAQ
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar produto"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => searchQuery && setShowSearchResults(true)}
                onBlur={() => setTimeout(() => setShowSearchResults(false), 300)}
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
              
              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      className="p-3 hover:bg-purple-500/10 cursor-pointer border-b border-purple-500/10 last:border-b-0 transition-colors"
                      onClick={() => handleProductClick(product)}
                    >
                      <p className="text-white font-medium">{product.name}</p>
                      <p className="text-sm text-gray-400 capitalize">{product.category} • R$ {product.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
              
              {showSearchResults && searchQuery && searchResults.length === 0 && (
                <div className="absolute top-full mt-2 w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg shadow-lg p-4 z-50">
                  <p className="text-gray-400 text-center">Nenhum produto encontrado</p>
                </div>
              )}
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
                      {cartItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex items-center justify-between p-4 bg-purple-500/10 rounded-lg">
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
                        <SheetTrigger asChild>
                          <Button 
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                            onClick={() => {
                              setTimeout(() => navigate('/checkout'), 100);
                            }}
                          >
                            Ir para a compra
                          </Button>
                        </SheetTrigger>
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
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors py-2">
              Início
            </button>
            <button onClick={() => scrollToSection('categories')} className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors py-2">
              Produtos
            </button>
            <button onClick={() => scrollToSection('info')} className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors py-2">
              Informações
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left text-gray-300 hover:text-purple-400 transition-colors py-2">
              FAQ
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
