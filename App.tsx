
import React, { useState, useCallback, useMemo } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Plant, CartItem } from './types';
import LandingPage from './pages/LandingPage';
import ProductListingPage from './pages/ProductListingPage';
import CartPage from './pages/CartPage';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = useCallback((plant: Plant) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === plant.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...plant, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((id: number, delta: number) => {
    setCart(prevCart => {
      return prevCart
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }, []);

  const totalQuantity = useMemo(() => 
    cart.reduce((sum, item) => sum + item.quantity, 0),
  [cart]);

  const totalAmount = useMemo(() => 
    cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
  [cart]);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-stone-50">
        <Navbar totalQuantity={totalQuantity} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/products" 
              element={
                <ProductListingPage 
                  addToCart={addToCart} 
                  cart={cart}
                />
              } 
            />
            <Route 
              path="/cart" 
              element={
                <CartPage 
                  cart={cart} 
                  updateQuantity={updateQuantity} 
                  removeFromCart={removeFromCart}
                  totalAmount={totalAmount}
                />
              } 
            />
          </Routes>
        </main>

        <footer className="bg-emerald-900 text-emerald-50 py-8 px-4 text-center">
          <p className="text-sm opacity-80">&copy; 2024 Paradise Nursery. All rights reserved.</p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
