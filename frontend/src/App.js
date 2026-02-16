import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import InfoSection from './components/InfoSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Checkout from './components/Checkout';
import { Toaster } from './components/ui/toaster';
import './App.css';

const Home = ({ addToCart }) => {
  return (
    <>
      <Hero />
      <Categories addToCart={addToCart} />
      <InfoSection />
      <FAQ />
    </>
  );
};

const Layout = ({ children, cartItems, removeFromCart, cartTotal }) => {
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';
  
  return (
    <div className="min-h-screen bg-[#0f0f23]">
      <Header cartItems={cartItems} removeFromCart={removeFromCart} cartTotal={cartTotal} />
      {children}
      {!isCheckout && <Footer />}
      <Toaster />
    </div>
  );
};

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('lawmc_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setCartItems(parsed);
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }
  }, []);

  useEffect(() => {
    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    setCartTotal(total);
    
    // Save to localStorage
    localStorage.setItem('lawmc_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (productId) => {
    const index = cartItems.findIndex(item => item.id === productId);
    if (index > -1) {
      const newCart = [...cartItems];
      newCart.splice(index, 1);
      setCartItems(newCart);
    }
  };

  return (
    <BrowserRouter>
      <Layout cartItems={cartItems} removeFromCart={removeFromCart} cartTotal={cartTotal}>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} cartTotal={cartTotal} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
