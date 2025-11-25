import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

import NavbarProductos from '../components/Navbar/NavbarProductos';
import FilterSidebar from '../components/FilterSidebar/FilterSidebar';
import ProductControls from '../components/ProductGrid/ProductControls';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import CartSidebar from '../components/Cart/CartSidebar';
import GAMES from '../utils/gameData';
import './ProductsPage.css';

const ProductsPage = ({
  wishlist,
  onToggleWishlist,
  cartItems,
  onAddToCart,
  onRemoveFromCart,
  isCartOpen,
  toggleCart
}) => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('none');

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleGenreSelect = (genre) => setSelectedGenre(genre === selectedGenre ? 'none' : genre);

  const cartAmount = useMemo(() => cartItems.length, [cartItems]);

  // Filtrado de juegos
  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchText = game.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Ignora filtro de género si es Lista de deseos
      const matchGenre =
        selectedGenre === 'none' || selectedGenre === 'Lista de deseos'
          ? true
          : game.genre === selectedGenre;

      const matchWishlist =
        selectedGenre === 'Lista de deseos' ? wishlist.includes(String(game.id)) : true;

      return matchText && matchGenre && matchWishlist;
    });
  }, [searchTerm, selectedGenre, wishlist]);

  return (
    <motion.div
      className="products-page-container"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.9 }}
    >
      <header style={{ position: 'relative', zIndex: 2 }}>
        <NavbarProductos
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
          cartAmount={cartAmount}
          toggleCart={toggleCart}
        />
      </header>

      <div className="product-layout-container">
        <div className="filter-sidebar-container">
          <FilterSidebar selectedGenre={selectedGenre} onGenreSelect={handleGenreSelect} />
        </div>

        <div className="product-grid-container">
          <ProductControls viewMode={viewMode} setViewMode={setViewMode} />
          <ProductGrid
            viewMode={viewMode}
            games={filteredGames}
            wishlist={wishlist}
            onToggleWishlist={onToggleWishlist}
            onAddToCart={onAddToCart}
            cartItems={cartItems}
          />
          <CartSidebar
            isCartOpen={isCartOpen}
            cartItems={cartItems}
            toggleCart={toggleCart}
            removeFromCart={onRemoveFromCart}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductsPage;
