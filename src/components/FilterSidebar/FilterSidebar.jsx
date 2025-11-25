import React from 'react';
import './FilterSidebar.css';
import { FaList, FaRegStar, FaHeart, FaCrosshairs, FaChessKnight, FaPuzzlePiece, FaCar, FaBasketballBall, FaRocket, FaFighterJet } from 'react-icons/fa';

const genres = [
    { name: "Acción", icon: FaFighterJet },
    { name: "Estrategia", icon: FaChessKnight },
    { name: "Juego de rol", icon: FaList },
    { name: "Tirador", icon: FaCrosshairs },
    { name: "Aventura", icon: FaRocket },
    { name: "Rompecabezas", icon: FaPuzzlePiece },
    { name: "Carreras", icon: FaCar },
    { name: "Deportes", icon: FaBasketballBall }
];

const FilterSidebar = ({ selectedGenre, onGenreSelect }) => {
    return (
        <div className="filter-sidebar">
            <h3 className="sidebar-title">Filtros</h3>

            <nav className="filter-nav">
                <ul className="filter-list fixed-filters">
                    <li
                        onClick={() => onGenreSelect("Lista de deseos")}
                        className={`genre-item ${selectedGenre === "Lista de deseos" ? "active" : ""}`}
                    >
                        <FaHeart size={16} /> Lista de deseos
                    </li>

                    <li
                        onClick={() => onGenreSelect("Calificaciones")}
                        className={`genre-item ${selectedGenre === "Calificaciones" ? "active" : ""}`}
                    >
                        <FaRegStar size={16} /> Calificaciones
                    </li>
                </ul>
            </nav>

            <div className="filter-section">
                <h4 className="section-heading">Géneros</h4>
                <ul className="filter-list genre-list">
                    {genres.map((genre) => (
                        <li
                            key={genre.name}
                            className={`genre-item ${selectedGenre === genre.name ? "active" : ""}`}
                            onClick={() => onGenreSelect(genre.name)}
                        >
                            <genre.icon size={16} style={{ marginRight: "8px" }} />
                            {genre.name}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default FilterSidebar;
