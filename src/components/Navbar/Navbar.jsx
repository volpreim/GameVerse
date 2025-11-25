// src/components/Navbar.jsx
import React from 'react';
import './Navbar.css';
import { FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';// 👈 Importa el icono de carrito

const Navbar = () => {
  return (
    <nav className="header-nav">
      <img src="public/img/RPG (1).svg" alt="Logo" className="header-nav__logo" />
      <ul className="header-nav__menu">
        <li className="header-nav__item">
          {/* 🚀 Inicio siempre debe apuntar a la ruta raíz "/" */}
          <Link to="/" className="header-nav__link">Inicio</Link> 
        </li>
        <li className="header-nav__item">
          {/* ✅ CORRECCIÓN: Usa <Link> y la ruta definida en App.jsx */}
          <Link to="/productos" className="header-nav__link">Productos</Link>
        </li>
        <li className="header-nav__item-login">
          <Link to="/login" className="header-nav__link--login"> {/* 👈 CLASE MANTENIDA */}
             Login
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;