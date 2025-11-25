// src/components/Content.jsx
import { motion } from 'framer-motion';
import './Content.css';
import Masonry from './Masonry'; 


// 🚨 DATOS DE IMAGEN: Array extendido para que la cuadrícula Masonry se vea completa y con más contenido.
const items = [
    {
        id: "1",
        img: "public/img/GTA2.jpeg",
        url: "https://example.com/one",
        height: 400,
    },
    {
        id: "2",
        img: "public/img/header.jpg",
        url: "https://example.com/two",
        height: 250,
    },
    {
        id: "3",
        img: "public/img/Silksong.webp",
        url: "https://example.com/three",
        height: 600,
    },
    {
        id: "4",
        img: "public/img/MarioKart8Boxart.jpg",
        url: "https://example.com/four",
        height: 350,
    },
    {
        id: "5",
        img: "public/img/spiderman.jpg",
        url: "https://example.com/five",
        height: 500,
    },
    // 🚀 Imágenes Adicionales para llenar el espacio
    {
        id: "6",
        img: "public/img/mono.avif",
        url: "https://example.com/six",
        height: 450,
    },
    {
        id: "7",
        img: "public/img/fortnite-springfield-battle-pass.jpg",
        url: "https://example.com/seven",
        height: 300,
    },
    {
        id: "8",
        img: "public/img/Marvel_Rivals_cover_art.jpg",
        url: "https://example.com/eight",
        height: 550,
    },
    {
        id: "9",
        img: "public/img/minecraft-149469.jpeg",
        url: "https://example.com/nine",
        height: 400,
    },
    {
        id: "10",
        img: "public/img/Left4Dead_Windows_cover.jpg",
        url: "https://example.com/ten",
        height: 700,
    },
];


const Content = () => {
    return (
        <motion.section 
            className="content-section"
            // Animación de aparición al hacer scroll
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
        >
            <h2 className="content-title">Explora Nuestra Colección</h2>
            <p className="content-description">
                Sumérgete en una variedad de juegos seleccionados cuidadosamente para ofrecerte la mejor experiencia gamer.
            </p>

            
            {/* USO DEL COMPONENTE MASONRY */}
            <div className="masonry-container">
                <Masonry
                    items={items} // ✅ Ahora con 10 elementos
                    ease="power3.out"
                    duration={0.6}
                    stagger={0.05}
                    animateFrom="bottom"
                    scaleOnHover={true}
                    hoverScale={0.95}
                    blurToFocus={true}
                    colorShiftOnHover={false}
                />
            </div>
        </motion.section>
    );
};
export default Content;