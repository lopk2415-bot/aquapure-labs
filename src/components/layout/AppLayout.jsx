import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function AppLayout() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('poolktfy_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('poolktfy_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product_id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product_id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        product_id: product.id,
        product_name: product.name,
        price: product.price,
        image: product.images?.[0] || '',
        quantity,
      }];
    });
  };

  const updateCart = (productId, quantity) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.product_id !== productId));
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.product_id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.product_id !== productId));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartItems={cartItems}
        onUpdateCart={updateCart}
        onRemoveFromCart={removeFromCart}
      />
      <main className="flex-1">
        <Outlet context={{ cartItems, addToCart, updateCart, removeFromCart }} />
      </main>
      <Footer />
    </div>
  );
}
