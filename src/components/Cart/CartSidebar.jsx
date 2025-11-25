// src/components/Cart/CartSidebar.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // <-- Importar useNavigate
import './CartSidebar.css';

const CartSidebar = ({ isCartOpen, cartItems, toggleCart, removeFromCart }) => {
  const navigate = useNavigate(); // <-- Hook para navegación

  const sidebarVariants = {
    hidden: { x: '100%' },
    visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
  };

  const total = cartItems.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return sum + price * quantity;
  }, 0);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleCheckout = () => {
    toggleCart(); // Cierra el sidebar
    navigate('/checkout'); // Redirige a la página de checkout
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay oscuro */}
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />

          {/* Sidebar */}
          <motion.div
            className="cart-sidebar"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="cart-header">
              <h2>Shopping Cart ({cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0)})</h2>
              <button onClick={toggleCart} className="close-btn">×</button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p className="empty-cart">No items in the cart.</p>
              ) : (
                cartItems.map(item => (
                  <div className="cart-item" key={item.id}>
                    <span>{item.name}</span> 
                    <span>${Number(item.price).toFixed(2)}</span>
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      className="remove-btn"
                      aria-label={`Remove ${item.name}`}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <span>Total: ${total.toFixed(2)}</span>
                <button 
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
