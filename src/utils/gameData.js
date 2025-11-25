// src/utils/gameData.js

const GAMES = [
    {
        id: 1,
        name: "Spider-Man: Miles Morales",
        genre: "Aventura",
        price: 59.99,
        img: "/img/Miles_Morales.webp",
        description: "Vive el ascenso de Miles Morales mientras domina nuevos poderes para convertirse en su propio Spider-Man. Una historia emocionante con acción fluida y un mundo abierto nevado de Nueva York.",
        release: "12 de noviembre, 2020",
        platforms: "PS4, PS5, PC",
        screenshots: [
        "/img/Miles_Morales.webp",
        "/Img-cap/spiderman-rino.webp",
        "/Img-cap/spider-man-miles-morales.jpg",
        "/Img-cap/spiderman-winter.png", 
    ]
    },
    {
        id: 2,
        name: "Fornite",
        genre: "Tirador",
        price: 34.99,
        img: "/img/fortnite-springfield-battle-pass.jpg",
        description: "El fenómeno Battle Royale más popular del mundo. Únete a millones de jugadores en una lucha constante por la supervivencia, con eventos temáticos y actualizaciones constantes.",
        release: "25 de julio, 2017",
        platforms: "Multiplataforma",
        screenshots: [
        "/img/fortnite-springfield-battle-pass.jpg",
        "/Img-cap/fortnite-sidekicks.jpg",
        "/Img-cap/fortnitepsring.jpg",
        "/Img-cap/fortnite-simpsons.jpg", 
        "/Img-cap/fortnite-simpsons-play.jpg", 
    ]
    },
    {
        id: 3,
        name: "Mario Kart 8: Deluxe",
        genre: "Carreras",
        price: 59.99,
        img: "/img/MarioKart.avif",
        description: "El juego definitivo de carreras de karts, con personajes de Nintendo y emocionantes modos de batalla. Ideal para jugar con amigos y familia.",
        release: "28 de abril, 2017",
        platforms: "Nintendo Switch",
        screenshots: [
        "/img/MarioKart.avif",
        "/Img-cap/MarioKart_8.avif",
        "/Img-cap/Mario-Kart-8-DLC.avif", 
        "/Img-cap/Mario-Kart-8-Deluxe-Caparazon-Verde.jpg", 
    ]
    },
    {
        id: 4,
        name: "God of War Ragnarök",
        genre: "Aventura",
        price: 29.99,
        img: "/img/steel-magnolia-15owu.jpg",
        description: "Sumérgete en la continuación de la épica saga de Kratos y Atreus mientras enfrentan dioses y monstruos de la mitología nórdica. Explora reinos devastados, descubre secretos antiguos y lucha por cambiar el destino en un mundo en guerra.",
        release: "9 de noviembre, 2022",
        platforms: "PS4, PS5",
        screenshots: [
        "/img/steel-magnolia-15owu.jpg",
        "/Img-cap/steel-magnolia-1nh8h.jpg",
        "/Img-cap/god-of-war-ragnarok.jpeg",
        "/Img-cap/FckhOrRagAIjHHG-scaled.webp", 
    ]
    },
    {
        id: 5,
        name: "Dragon Ball: Sparking! ZERO",
        genre: "Juego de rol",
        price: 29.99,
        img: "/img/Goku.avif",
        description: "Vive intensas batallas de Dragon Ball con tus personajes favoritos. Combina combos, ataques especiales y transformaciones para derrotar a tus enemigos en épicos enfrentamientos.",
        release: "11 de octubre, 2024", 
        platforms: "PS5, Xbox Series X|S, PC (Steam), Nintendo Switch, Nintendo Switch 2",
        screenshots: [
        "/img/Goku.avif",
        "/Img-cap/dbsz_Battle_Original.jpg",
        "/Img-cap/Dragon-Ball-Sparking-Zero-Gameplay-Showcase.jpg",
        "/Img-cap/dragon-ballsparking-zero-fight.webp",
        "/Img-cap/maxresdefault.jpg",
    ]
    },
    {
        id: 6,
        name: "Red Dead Redemption 2",
        genre: "Acción",
        price: 29.99,
        img: "/img/banner600.jpg",
        description: "El aclamado western de mundo abierto de Rockstar Games. Vive la vida de Arthur Morgan, un forajido en el ocaso del Salvaje Oeste, con una narrativa profunda y detallada.",
        release: "26 de octubre, 2018",
        platforms: "PC, PS4, Xbox One",
        screenshots: [
        "/img/banner600.jpg",
        "/Img-cap/mZjPUKs99v2woErVN6GYBJ.jpg",
        "/Img-cap/red-dead-redemption-2-analisis-1540415933893.webp",
        "/Img-cap/2024103113115643_1.jpg",
        "/Img-cap/5fa44972652cd.jpeg",
    ]
    },
    {
        id: 7,
        name: "Elden Ring",
        genre: "Juego de rol",
        price: 39.99,
        img: "/img/Se-rumorea-que-Elden-Ring-realizara-proximamente-una-nueva-prueba.jpg",
        description: "Un juego de rol de acción épica de fantasía oscura desarrollado por FromSoftware. Explora un vasto mundo abierto con desafiantes combates y mitología creada por George R. R. Martin.",
        release: "25 de febrero, 2022",
        platforms: "PC, PS5, Xbox Series X/S",
        screenshots: [
        "/img/Se-rumorea-que-Elden-Ring-realizara-proximamente-una-nueva-prueba.jpg",
        "/Img-cap/elden-ring-2048px-0003.webp",
        "/Img-cap/eldenring_3734783b.jpg",
        "/Img-cap/elden-ring-bosses-in-order-main-mandatory-8042-1647011924713.webp",
    ]
    },
    {
        id: 8,
        name: "Final Fantasy XVI",
        genre: "Juego de rol",
        price: 49.99,
        img: "/img/final-fantasy-xvi-para-pc-tera-chegada-triunfal-com-dlcs-inclusas.webp",
        description: "La decimosexta entrega principal de la saga Final Fantasy. Una aventura más oscura y madura, centrada en el combate en tiempo real y en la política de un mundo en guerra.",
        release: "22 de junio, 2023",
        platforms: "PS5",
        screenshots: [
        "/img/final-fantasy-xvi-para-pc-tera-chegada-triunfal-com-dlcs-inclusas.webp",
        "/Img-cap/final-fantasy-xvi_m5dh.1920.webp",
        "/Img-cap/final-fantasy-16-combat-image.jpeg.webp",
    ]
    },
    {
        id: 9,
        name: "Gran Turismo 7",
        genre: "Carreras",
        price: 45.99,
        img: "/img/gran-turismo-7-principal.jpg",
        description: "El simulador de carreras que combina la historia de la serie con más de 420 coches y un realismo gráfico impresionante. Un festín para los amantes del motor.",
        release: "4 de marzo, 2022",
        platforms: "PS4, PS5",
        screenshots: [
        "/img/gran-turismo-7-principal.jpg",
        "/Img-cap/Gran-Turismo-7-on-PS5-Pro-will-include-ray-tracing-during-races-at-60fps.jpg",
        "/Img-cap/i1iWlz3Qzyp3Fz.jpg",
        "/Img-cap/images (1).jpeg",
        "/Img-cap/Mission_01-scaled.jpg",
    ]
    },
    {
        id: 10,
        name: "League of Legends",
        genre: "Estrategia",
        price: 0.00,
        img: "/img/league-of-legends-servidores1-780x470.jpg",
        description: "El MOBA competitivo más grande del mundo. Dos equipos de cinco campeones luchan por destruir el nexo enemigo en intensas partidas de estrategia y acción en tiempo real.",
        release: "27 de octubre, 2009",
        platforms: "PC, Mac",
        screenshots: [
        "/img/league-of-legends-servidores1-780x470.jpg",
        "/Img-cap/league-of-legends.avif",
        "/Img-cap/a-beginner-s-guide-to-league-of-legends-teemo-1215x717-dc27844d5953.jpg",
        "/Img-cap/b5e59be88d4945fd882c04f340adcf532fe3231b245cf3d47ed783395e5a23e4_600.webp",
    ]
    },
    {   
        id: 11, 
        name: "Valorant", 
        genre: "Tirador", 
        price: 0.00, 
        img: "/img/images.png", 
        description: "Tirador táctico 5v5 basado en personajes, combinando disparos precisos con habilidades únicas.", 
        release: "2 de junio, 2020", 
        platforms: "PC", 
        screenshots: [
        "/img/images.png",
        "/Img-cap/ps-f2p-val-console-launch-16x9.jpg",
        "/Img-cap/Cul-Reveal_ReactorA_VALORANT.webp",
        "/Img-cap/Valorant-review-2.jpg",
    ]
    },
    {   
        id: 12, 
        name: "The Witcher 3", 
        genre: "Juego de rol", 
        price: 24.99, 
        img: "/img/H2x1_NSwitchDS_TheWitcher3WildHunt_enGB_image1280w.jpg", 
        description: "Una aventura masiva de mundo abierto y fantasía oscura, aclamada por su narrativa y jugabilidad.", 
        release: "19 de mayo, 2015", 
        platforms: "PC, PS4, Xbox, Switch", 
        screenshots: [
        "/img/H2x1_NSwitchDS_TheWitcher3WildHunt_enGB_image1280w.jpg",
        "/Img-cap/98000000.webp",
        "/Img-cap/133845-games-review-the-witcher-3-wild-hunt-review-image17-zu8rhnwwao.avif",
        "/Img-cap/1.webp",
        "/Img-cap/witcher-3-skellige.webp",
    ]
    },
    {   
        id: 13, 
        name: "FIFA 25", 
        genre: "Deportes", 
        price: 69.99, 
        img: "/img/20240718062655_EA-Sports-FC-25-has-been-unveiled.avif", 
        description: "La última entrega del simulador de fútbol más realista, con licencias oficiales y modos Ultimate Team.", 
        release: "2024", 
        platforms: "PC, PS5, Xbox Series X/S", 
        screenshots: [
        "/img/20240718062655_EA-Sports-FC-25-has-been-unveiled.avif",
        "/Img-cap/ea-sports-fc-25-screenshot-01-en-9july24.webp",
        "/Img-cap/maxresdefault.webp",
        "/Img-cap/maxresdefault (1).webp",
        "/Img-cap/images (2).jpeg",
    ]
    },
    {
        id: 14, 
        name: "silksong", 
        genre: "Aventura", 
        price: 69.99, 
        img: "/img/asdasdasdweeeee.avif", 
        description: "Encarna a Hornet, la cazadora letal, mientras exploras el misterioso reino de Pharloom, enfrentas enemigos colosales y desvelas secretos antiguos en una aventura metroidvania.",
        release: "4 de septiembre, 2025",  
        platforms: "PC (Steam, GOG), macOS, Linux, PS4, PS5, Xbox One, Xbox Series X|S, Nintendo Switch, Nintendo Switch 2",        
        screenshots: [
        "/img/asdasdasdweeeee.avif",
        "/Img-cap/ss_26950369fe4b03c2268620eb9815c8a246aa0b06.1920x1080.jpg",
        "/Img-cap/hollow-knight-silksong-20259913283828_4.jpg",
        "/Img-cap/hollow-knight-silksong-_2_.webp",
        "/Img-cap/17193022726704.jpg",
        "/Img-cap/Captura-de-tela-2025-08-21-020116-1-1.webp",
    ]
    },
    { 
        id: 15, 
        name: "Cyberpunk 2077: Phantom Liberty", 
        genre: "Juego de rol", 
        price: 29.99, 
        img: "/img/CP77_Phantom_Liberty_KV_16x9_RGB_no_PhL-0a5aaaf8.jpg", 
        description: "La expansión de Cyberpunk 2077 que añade una nueva área de juego, historia de espionaje y contenido.", 
        release: "26 de septiembre, 2023", 
        platforms: "PC, PS5, Xbox Series X/S", 
        screenshots: [
        "/img/CP77_Phantom_Liberty_KV_16x9_RGB_no_PhL-0a5aaaf8.jpg",
        "/Img-cap/la-version-2-0-y-phantom-liberty-seran-las-dos-ultimas-actualizaciones-grandes-de-cyberpunk-2077-cover65157291f24f3.jpg",
        "/Img-cap/1686959316_20236161657751_1_jpg.webp",        
    ]
    },
    { 
        id: 16, 
        name: "Black Myth Wukong", 
        genre: "Aventura", 
        price: 29.99, 
        img: "/img/default.webp", 
        description: "Embárcate en una aventura épica inspirada en el clásico ‘Viaje al Oeste’. Juega como Sun Wukong, el Rey Mono, domina artes marciales, hechizos y transformaciones mientras descubres secretos antiguos en un universo mitológico vibrante.",
        release: "20 de agosto, 2024",  
        platforms: "PC (Windows), PS5, Xbox Series X|S",     
        screenshots: [
        "/img/default.webp",
        "/Img-cap/Black_Myth_Wukong_Sy.width-1000.bgcolor-000.format-webp.webp",
        "/Img-cap/black-myth-wukong-ps5-performance.webp",
        "/Img-cap/maxresdefault (1).jpg",
    ]
    },
    { 
        id: 17, 
        name: "Portal 2", 
        genre: "Rompecabezas", 
        price: 19.99, 
        img: "/img/75484f73fedd25cb830c5d93fbb3fca643a5ec0b09df2815291ead880bc7d6b1.avif", 
        description: "Resuelve ingeniosos rompecabezas usando el Portal Gun. Avanza por cámaras de pruebas llenas de desafíos de física, teletransportes y mecanismos sorprendentes.", 
        release: "19 de abril, 2011",  
        platforms: "PC, PS3, Xbox 360",     
        screenshots: [
        "/img/75484f73fedd25cb830c5d93fbb3fca643a5ec0b09df2815291ead880bc7d6b1.avif",
        "/Img-cap/images(5).jpeg",
        "/Img-cap/old_testchamber.webp",
        "/Img-cap/images (5).jpeg",      
    ]
    },
    { 
        id: 18, 
        name: "The Witness", 
        genre: "Rompecabezas", 
        price: 29.99, 
        img: "/img/capsule_616x353.jpg", 
        description: "Explora una isla misteriosa llena de puzzles visuales. Cada desafío desarrolla tu lógica y observación mientras descubres secretos del entorno.", 
        release: "26 de enero, 2016",  
        platforms: "PC, PS4, Xbox One, iOS",     
        screenshots: [
        "/img/capsule_616x353.jpg",
        "/Img-cap/sadweewad.jpeg",
        "/Img-cap/E6RJA6DyGZy4wNbE8j57ND.jpg",
    ]
},
];

export default GAMES;