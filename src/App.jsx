// src/App.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Footer from "./components/Footer/Footer";
import HomePage from "./Pages/HomePage";
import ProductsPage from "./Pages/ProductsPage";
import GameDetailsPage from './Pages/GameDetailsPage';
import LoginPage from './Pages/LoginPage';
import RegisterPage from "./Pages/RegisterPage";
import CheckoutPage from './Pages/CheckoutPage';
import ScrollToTop from './components/ScrollToTop';
import GAMES from './utils/gameData';

function App() {
  // ⭐ Wishlist global
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const handleToggleWishlist = (gameId) => {
    const id = String(gameId);
    setWishlist(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  // ⭐ Carrito global
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const handleToggleCart = () => setIsCartOpen(prev => !prev);

  // Agregar al carrito (solo 1 por juego)
  const handleAddToCart = (gameId) => {
    const idAsString = String(gameId);
    const gameToAdd = GAMES.find(g => String(g.id) === idAsString);

    if (gameToAdd) {
      setCartItems(prev => {
        const exists = prev.find(item => item.id === idAsString);
        if (exists) return prev;
        return [
          ...prev,
          {
            id: idAsString,
            name: gameToAdd.name,
            price: Number(gameToAdd.price),
            quantity: 1
          }
        ];
      });
      setIsCartOpen(true);
    }
  };

  const handleRemoveFromCart = (gameId) => {
    setCartItems(prev => prev.filter(item => item.id !== String(gameId)));
  };

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  }, [cartItems]);

  // Guardar carrito en localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Router>
      <ScrollToTop />
      <div style={{ position: "relative", minHeight: "100vh", zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/productos"
            element={
              <ProductsPage
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                isCartOpen={isCartOpen}
                toggleCart={handleToggleCart}
              />
            }
          />
          <Route
            path="/game/:gameId"
            element={
              <GameDetailsPage
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                isCartOpen={isCartOpen}
                toggleCart={handleToggleCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                currentUser={null} // o tu usuario actual
                setCartItems={setCartItems} // 🔹 clave para vaciar carrito
              />
            }
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
