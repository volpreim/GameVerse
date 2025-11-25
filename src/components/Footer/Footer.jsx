// src/components/Footer.jsx

import React from 'react';
import { FaInstagram, FaTwitter } from 'react-icons/fa';
import { AiOutlineUser } from "react-icons/ai"; // Importa iconos sociales
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content-container">
        
        {/* Columna 1: Información de Contacto */}
        <div className="footer-section contact-info">
          <h3>Integrantes</h3>
          <p>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} /> 
            Jhoan_Peña_Sarmiento<br/>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} />
            Rodrigo_Marquez_Aguilar<br/>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} />
            Dean_Pinto_Inostroza<br/>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} />
            Johan_Castillo<br/>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} />
            Jose_Silva<br/>
            <AiOutlineUser size={20} style={{ marginRight: '8px' }} />
            James_Principe
          </p>
          <p>&copy; {new Date().getFullYear()} Proyecto. Todos los derechos reservados.</p>
        </div>

        {/* Columna 2: Navegación Rápida */}
        <div className="footer-section navigation">
          <h3>Enlaces</h3>
          <ul>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#acerca">Nosotros</a></li>
            <li><a href="#terminos">Términos y Condiciones</a></li>
            <li><a href="#privacidad">Política de Privacidad</a></li>
          </ul>
        </div>

        {/* Columna 3: Redes Sociales */}
        <div className="footer-section social-links">
          <h3>Síguenos</h3>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter size={24} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;