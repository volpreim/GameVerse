import React from 'react';
import { Link } from 'react-router-dom';
import './GamerCard.css';
import { FaHeart } from 'react-icons/fa';

const GamerCard = ({ game, onAddToCart, onToggleLike, wishlist = [], cartItems = [], viewMode }) => {
  const isInWishlist = wishlist.includes(String(game.id));
  const cartItem = cartItems.find(item => String(item.id) === String(game.id));
  const quantity = cartItem ? cartItem.quantity : 0;
  const isInCart = quantity > 0;

  const detailPath = `/game/${game.id}`;

  const handleActionClick = (e, actionFunction) => {
    e.preventDefault();
    e.stopPropagation();
    actionFunction();
  };

  return (
    <Link to={detailPath} className={`gamer-card gamer-card--${viewMode}`}>
      <div className="card-image" style={{ backgroundImage: `url(${game.img})` }}></div>

      <div className="card-top-action-bar">
        <button
          type="button"
          className={`action-add-to-cart-btn ${isInCart ? 'disabled' : ''}`}
          onClick={(e) => !isInCart && handleActionClick(e, () => onAddToCart(game.id))}
          disabled={isInCart}
        >
          {isInCart ? `En el carrito` : 'Añadir al carrito'}
        </button>

        <div className="card-price-container">
          <span className="currency-symbol">$</span>
          <span className="card-price">{Number(game.price).toFixed(2)}</span>
        </div>
      </div>

      <div className="card-bottom-info">
        <h4 className="card-title">{game.name}</h4>

        <button
          type="button"
          onClick={(e) => handleActionClick(e, () => onToggleLike(game.id))}
          className={`like-button-with-text ${isInWishlist ? 'liked' : ''}`}
          aria-label="Guardar en la lista de deseos"
        >
          <FaHeart size={19} className="like-icon" />
          <span className="like-text">{isInWishlist ? 'Favoritos' : 'Lista de Deseos'}</span>
        </button>
      </div>
    </Link>
  );
};

export default GamerCard;
