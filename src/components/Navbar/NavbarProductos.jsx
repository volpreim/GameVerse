// src/components/Navbar/NavbarProductos.jsx (CÓDIGO CORREGIDO)

import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSearch, FaUser } from 'react-icons/fa';
import './NavbarProductos.css';

// 🛑 RECIBIR PROPS: Recibe la cantidad de ítems y la función para abrir/cerrar
const NavbarProductos = ({ searchTerm, handleSearchChange, cartAmount, toggleCart }) => {
    return (
        <nav className="header-nav header-nav--search-layout">

            {/* 1. LOGO / NOMBRE TIENDA */}
            <Link to="/" className="header-nav__brand">
                <img src="public/img/RPG (1).svg" alt="Logo tienda" />
                Tienda de juegos
            </Link>

            {/* 2. BARRA DE BÚSQUEDA (Sin cambios) */}
            <div className="header-nav__search-container">
                <input
                    type="text"
                    placeholder="Buscar juegos..."
                    className="search-input"
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
            </div>

            {/* 3. ÍCONOS DERECHA */}
            <div className="header-nav__icons">

                {/* PERFIL USUARIO (Sin cambios) */}
                <div className="user-profile">
                    <a href="/perfil">
                        <FaUser size={20} style={{ marginRight: "8px" }} />
                        <span>GianlucaJohn</span>
                    </a>
                </div>

                {/* 🚀 CARRITO (CAMBIO CRÍTICO: Usamos BUTTON y onClick) */}
                <button 
                    className="cart-link-carrito" 
                    aria-label="Abrir Carrito" 
                    onClick={toggleCart} // 🛑 Llama a la función global para abrir el sidebar
                >
                    <FaShoppingCart size={24} />
                    Carrito: {cartAmount} {/* Muestra la cantidad */}
                </button>

            </div>
        </nav>
    );
};

export default NavbarProductos;