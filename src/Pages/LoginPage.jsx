// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import Squares from '../components/Squares'; 
import './AuthPage.css'; // Usaremos un CSS compartido

const LoginPage = ({ onLoginSubmit }) => {
    const navigate = useNavigate();

    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    // 💡 Lógica de validación omitida por simplicidad
    const validateForm = () => true; 

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return; 

        // 🚀 LÓGICA DE BASE DE DATOS FUTURA
        onLoginSubmit({ usernameOrEmail, password }); 
    };

    return (
        <div className="auth-wrapper">
            <div className="bg-squares-container"><Squares /></div> {/* Fondo */}

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-container">
                <button className="back-btn" onClick={() => navigate(-1)}><FaArrowLeft /> Volver</button>

                <div className="auth-box">
                    <h1 className="auth-title">Acceso al Sistema</h1>
                    <p className="auth-subtitle">Ingresa tu usuario y contraseña.</p>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        
                        <div className="input-group">
                            <label htmlFor="username">Usuario / Email</label>
                            <input
                                type="text"
                                id="username"
                                placeholder="Tu nombre de usuario o correo"
                                value={usernameOrEmail}
                                onChange={(e) => setUsernameOrEmail(e.target.value)}
                                required
                            />
                            {errors.username && <span className="error-msg">{errors.username}</span>}
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Contraseña</label>
                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    placeholder="Mínimo 6 caracteres"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                            {errors.password && <span className="error-msg">{errors.password}</span>}
                        </div>

                        <motion.button whileTap={{ scale: 0.95 }} type="submit" className="auth-btn">
                            Iniciar Sesión
                        </motion.button>
                    </form>

                    <p className="link-text">
                        ¿No tienes cuenta? <Link to="/register" className="auth-link">Regístrate aquí</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;