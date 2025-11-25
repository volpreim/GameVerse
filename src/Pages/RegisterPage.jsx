// src/pages/RegisterPage.jsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import Squares from '../components/Squares';
import './AuthPage.css'; // Usaremos el mismo CSS

const RegisterPage = ({ onRegisterSubmit }) => {
    const navigate = useNavigate();

    const [form, setForm] = useState({ name: '', email: '', username: '', password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        let newErrors = {};
        if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Las contraseñas no coinciden.";
        }
        if (form.password.length < 6) {
            newErrors.password = "Mínimo 6 caracteres.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        
        // 🚀 LÓGICA DE BASE DE DATOS FUTURA
        onRegisterSubmit(form);
        alert("Registro exitoso. ¡Inicia sesión!");
        navigate('/login');
    };

    return (
        <div className="auth-wrapper">
            <div className="bg-squares-container"><Squares /></div> {/* Fondo */}

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-container">
                <button className="back-btn" onClick={() => navigate(-1)}><FaArrowLeft /> Volver</button>

                <div className="auth-box">
                    <h1 className="auth-title">Crear Cuenta</h1>
                    <p className="auth-subtitle">Únete a nuestra comunidad gamer.</p>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        
                        {['name', 'email', 'username'].map(field => (
                            <div className="input-group" key={field}>
                                <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                <input type={field === 'email' ? 'email' : 'text'} name={field} id={field} value={form[field]} onChange={handleChange} required placeholder={`Ingresa tu ${field}`} />
                            </div>
                        ))}

                        {/* Contraseña */}
                        <div className="input-group">
                            <label htmlFor="password">Contraseña</label>
                            <div className="password-wrapper">
                                <input type={showPassword ? "text" : "password"} name="password" id="password" placeholder="Mínimo 6 caracteres" value={form.password} onChange={handleChange} required />
                                <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</span>
                            </div>
                            {errors.password && <span className="error-msg error-centered">{errors.password}</span>}
                        </div>
                        
                        {/* 🛑 CONFIRMAR CONTRASEÑA */}
                        <div className="input-group">
                            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                            <input type="password" name="confirmPassword" id="confirmPassword" placeholder="Repite la contraseña" value={form.confirmPassword} onChange={handleChange} required />
                            {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
                        </div>

                        <motion.button whileTap={{ scale: 0.95 }} type="submit" className="auth-btn">Registrarme</motion.button>
                    </form>

                    <p className="link-text">
                        ¿Ya tienes una cuenta? <Link to="/login" className="auth-link">Iniciar sesión</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default RegisterPage;