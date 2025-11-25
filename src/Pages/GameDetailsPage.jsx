// src/Pages/GameDetailsPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import NavbarProductos from '../components/Navbar/NavbarProductos';
import ScreenshotsCarousel from '../components/ScreenshotsCarousel';
import CartSidebar from '../components/Cart/CartSidebar';
import GAMES from '../utils/gameData';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import './GameDetailsPage.css';
import { TbBackground } from 'react-icons/tb';
import { useParams, Link } from 'react-router-dom';

const GameDetailsPage = ({
  wishlist,
  onToggleWishlist,
  cartItems,
  onAddToCart,
  onRemoveFromCart
}) => {
  const { gameId } = useParams();
  const game = GAMES.find(g => String(g.id) === gameId);

  const [mainImage, setMainImage] = useState(game ? game.detailImage || game.img : '');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const toggleCart = () => setIsCartOpen(prev => !prev);

  useEffect(() => {
    if (game) setMainImage(game.detailImage || game.img);
    window.scrollTo(0, 0);
  }, [gameId, game]);

  if (!game) return <h2 style={{ textAlign:"center", marginTop:50 }}>Juego no encontrado</h2>;

  const isLiked = wishlist.includes(String(game.id));

  // Función para añadir 1 solo por juego
  const handleAdd = () => {
    const exists = cartItems.find(item => item.id === String(game.id));
    if (!exists) {
      onAddToCart(game.id); // solo pasar el ID
      setIsCartOpen(true);  // abrir carrito al añadir
    }
  };

  return (
    <motion.div
      className="game-details-page"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.9 }}
    >
      <NavbarProductos 
        cartAmount={cartItems.length} 
        toggleCart={toggleCart}
      />

      <CartSidebar
        isCartOpen={isCartOpen}
        cartItems={cartItems}
        toggleCart={toggleCart}
        removeFromCart={onRemoveFromCart}
      />

      <div className="details-wrapper">
        <Link to="/productos" className="back-link">← Regresar</Link>

        <div className="title-like-row">
          <h1 className="game-title">{game.name}</h1>
          <motion.button className="wishlist-btn" whileTap={{ scale:0.8 }} onClick={() => onToggleWishlist(game.id)}>
            {isLiked ? <FaHeart size={28} /> : <FaRegHeart size={28} />}
          </motion.button>
        </div>

        <div className="main-content-row">
          <div className="image-column">
            <motion.img key={mainImage} src={mainImage} alt={game.name} className="game-main-image" />
            <div className="game-screenshots-carousel">
              <h3>Capturas de pantalla</h3>
              <ScreenshotsCarousel game={game} onThumbnailClick={setMainImage} />
            </div>
          </div>

          <div className="details-column">
            <div className="about-box">
              <h2>Acerca de</h2>
              <p>{game.description}</p>
              <hr/>
              <p><strong>Lanzamiento:</strong> {game.release}</p>
              <p><strong>Plataformas:</strong> {game.platforms}</p>
              <p><strong>Género:</strong> {game.genre}</p>
            </div>

            <div className="price-action-box">
              <h3>${Number(game.price).toFixed(2)}</h3>
              <button className="add-to-cart-btn" onClick={handleAdd}>
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GameDetailsPage;
