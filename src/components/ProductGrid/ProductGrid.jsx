import React from 'react';
import GamerCard from './GamerCard';
import '../../Pages/ProductsPage.css';

const ProductGrid = ({ viewMode, games, wishlist, onToggleWishlist, onAddToCart, cartItems }) => {
  const wrapperClasses = `product-cards-wrapper product-cards-wrapper--${viewMode}`;

  return (
    <div className={wrapperClasses}>
      {games.length === 0 && (
        <p style={{ color: 'gray', textAlign: 'center', gridColumn: '1 / -1' }}>
          No se encontraron juegos.
        </p>
      )}

      {games.map(game => (
        <GamerCard
          key={game.id}
          game={game}
          wishlist={wishlist}
          cartItems={cartItems}
          onAddToCart={onAddToCart}
          onToggleLike={onToggleWishlist}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
