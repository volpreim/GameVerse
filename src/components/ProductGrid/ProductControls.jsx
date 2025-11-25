// src/components/ProductGrid/ProductControls.jsx

import React from 'react';
import './ProductControls.css';
import { FaTh, FaList } from 'react-icons/fa'; 
// Importar FaSearch para el botón (si no lo tienes)

// 🛑 Aceptamos las props de control de vista
const ProductControls = ({ viewMode, setViewMode }) => { 
  return (
    <div className="product-controls-container">
      
      {/* Título y Descripción (Mantenido) */}
      <div className="controls-header">
        <h2 className="controls-title">Tendencias e interés</h2>
        <p className="controls-description">
          Basado en el número de jugadores y las valoraciones
        </p>
      </div>
      
      {/* Controles de Filtro y Visualización */}
      <div className="controls-bottom">
        
        {/* Botones de Filtro (Mantenido) */}
        <div className="filter-buttons">
          <button className="control-btn filter-btn">Filtrar por: ninguno</button>
          <button className="control-btn filter-btn">Filtro transparente</button>
        </div>
        
        {/* Opciones de Visualización */}
        <div className="view-options">
          <span className="view-options-text">Opciones de visualización:</span>
          
          {/* 🚀 BOTÓN DE CUADRÍCULA (Columna) */}
          <button 
            className={`control-btn view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Vista de cuadrícula"
          >
            <FaTh size={20} /> 
          </button>
          
          {/* 🚀 BOTÓN DE FILA (Lista) */}
          <button 
            className={`control-btn view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="Vista de lista"
          >
            <FaList size={20} /> 
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default ProductControls;