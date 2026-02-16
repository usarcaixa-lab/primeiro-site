import React, { useState } from 'react';
import { categories, products } from '../mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { ShoppingCart, Check } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Categories = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryProducts, setCategoryProducts] = useState([]);

  const handleCategoryClick = (category) => {
    const filtered = products.filter(p => p.category === category.slug);
    setCategoryProducts(filtered);
    setSelectedCategory(category);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast({
      title: "Produto adicionado!",
      description: `${product.name} foi adicionado ao carrinho.`,
      duration: 3000,
    });
  };

  return (
    <section id="categories" className="py-20 bg-[#0f0f23]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nossas <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Categorias</span>
          </h2>
          <p className="text-gray-400 text-lg">Escolha a categoria e confira os produtos disponíveis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/20 border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden group"
              onClick={() => handleCategoryClick(category)}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/7c3aed/ffffff?text=' + encodeURIComponent(category.name);
                  }}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-white text-xl">{category.name}</CardTitle>
                <CardDescription className="text-gray-400">{category.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Ver produtos
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Products Dialog */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="bg-[#0f0f23] border-purple-500/30 max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">{selectedCategory?.name}</DialogTitle>
            <DialogDescription className="text-gray-400">
              Produtos disponíveis nesta categoria
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {categoryProducts.length > 0 ? (
              categoryProducts.map((product) => (
                <Card key={product.id} className={`bg-purple-500/10 border-purple-500/30 ${product.esgotado ? 'opacity-60' : ''}`}>
                  {product.destaque && (
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold py-1 px-3 rounded-tl-lg w-fit">
                      DESTAQUE
                    </div>
                  )}
                  {product.esgotado && (
                    <div className="bg-red-500 text-white text-xs font-bold py-1 px-3 rounded-tl-lg w-fit">
                      ESTOQUE ESGOTADO
                    </div>
                  )}
                  {product.image && (
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-white">{product.name}</CardTitle>
                    <CardDescription className="text-gray-400">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-300">
                          <Check className="h-4 w-4 text-green-400 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-purple-400">R$ {product.price.toFixed(2)}</span>
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                      disabled={product.esgotado}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {product.esgotado ? 'Esgotado' : 'Adicionar'}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-2 text-center py-8 text-gray-400">
                Nenhum produto disponível nesta categoria no momento.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Categories;
