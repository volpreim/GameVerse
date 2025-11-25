// src/components/Header.jsx
import React from 'react';
import './Header.css';
import Stack from './Stack';
// ✅ CORRECCIÓN: Importación de Link con 'L' mayúscula y llaves
import { Link } from 'react-router-dom'; 

const stackImages = [
    { id: 1, img: "public/img/fornite.png" },
    { id: 2, img: "public/img/Minecraft.jpg" },
    { id: 3, img: "public/img/GTA.avif" },
    { id: 4, img: "public/img/Cuphea.png" },
    { id: 5, img: "public/img/spiderman.jpg" }
];


const Header = () => {
    return (
        <section className="hero-section">
            
            {/* BLOQUE IZQUIERDO: Contenido */}
            <div className="hero-content">
                <h1 className="hero-title">Bienvenido a la Zona Gamer</h1>
                <p className="hero-message">Descubre nuestros juegos únicos y nuestra pasión por la calidad.</p>
                {/* 🚀 USO CORRECTO: <Link> y clase en minúsculas */}
                <Link to="/productos" className="hero-button">Compra ahora</Link> 
            </div>
            
            {/* BLOQUE DERECHO: Visuales */}
            <div className="hero-visuals">
                <Stack
                    randomRotation={true}
                    sensitivity={180}
                    sendToBackOnClick={false}
                    cardDimensions={{ width: 450, height: 450 }}
                    cardsData={stackImages}
                />
            </div>
        </section>
    );
};

export default Header;