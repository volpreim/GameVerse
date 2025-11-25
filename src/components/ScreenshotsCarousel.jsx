// src/components/ScreenshotsCarousel/ScreenshotsCarousel.jsx

import React from 'react';
import './ScreenshotsCarousel.css';

const ScreenshotsCarousel = ({ game, onThumbnailClick }) => { 
    // Aseguramos que 'screenshots' sea un array o un array vacío si no existe
    const screenshots = game.screenshots || [];
    
    if (screenshots.length === 0) {
        return <p className="no-screenshots">No hay capturas disponibles.</p>;
    }
    
    return (
        <div className="screenshots-carousel">
            <div className="screenshots-track">
                {screenshots.map((src, index) => (
                    <img 
                        key={index}
                        src={src}
                        alt={`Captura ${index + 1}`}
                        className="screenshot-thumbnail"
                        onClick={() => onThumbnailClick(src)} // 🚀 NOTIFICAR A LA PÁGINA PADRE SOBRE EL CLIC
                    />
                ))}
            </div>
        </div>
    );
};

export default ScreenshotsCarousel;