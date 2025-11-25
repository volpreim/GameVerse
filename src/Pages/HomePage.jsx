// src/pages/HomePage.jsx (CÓDIGO CORREGIDO)

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar/Navbar';
import Header from '../components/Header/Header';
import Squares from '../components/Squares';
import Content from '../components/Content/Content';

const backgroundStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100vh",
  zIndex: -1,
};

const HomePage = () => {
    return (

        
        <motion.div 

            // Estilos
            style={{ position: 'relative', minHeight: '100vh', zIndex: -1 }}
        >
            {/* 🛑 ELIMINAR: <Navbar /> y <Footer /> */}
            
                <div style={backgroundStyle}>
                    <Squares />
                </div>
                <Navbar />
                <Header />
                <Content />
            
        </motion.div>
    );
};

export default HomePage;