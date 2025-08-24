import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [poemaActual, setPoemaActual] = useState(""); 
  const [mensaje, setMensaje] = useState(false);
  const [mensajeActual, setMensajeActual] = useState(""); 
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  // 📜 Poemas
  const poemas = [
    "Eres la luz que alumbra mis días,\nla melodía que endulza mis noches,\nmi razón de amar, mi razón de soñar 💕",
    "Si el universo hablara de amor,\ntu nombre brillaría en cada estrella ✨\ny mi corazón sería tu eterno hogar 💖",
    "Tú eres el verso que nunca termina,\nla rima perfecta en mi canción 🌹\nmi paz, mi anhelo y mi bendición 🌸",
    "Si la vida es un viaje sin destino,\ntú eres el puerto al que siempre quiero volver ⛵\nmi refugio, mi todo, mi amor eterno 💞",
    "No hay palabra que alcance a explicarte,\nni poema que logre abarcarte 💫\nsolo sé que te amo con el alma entera ❤️",
  ];

  // 💌 Mensajes
  const mensajes = [
    "Cada día contigo es un regalo, y no dejo de agradecer al destino por tenerte 💞",
    "Eres mi razón de sonreír, mi alegría y mi paz 💖",
    "Contigo los días grises se vuelven de colores 🌈",
    "Mi lugar favorito siempre será a tu lado ✨",
    "Eres mi sueño hecho realidad, te amo con todo mi corazón 💕",
    "Gracias por existir y hacer mi mundo más bonito 🌹",
    "Eres lo mejor que me ha pasado en esta vida 💫",
    "Tu amor me hace invencible y feliz 🌟",
    "Si pudiera elegir de nuevo, siempre serías tú 💍",
    "Eres mi poesía en un mundo lleno de prosa 📖",
  ];

  // Corazones flotando
  const corazones = useMemo(
    () =>
      Array.from({ length: 20 }).map(() => ({
        startY: rand(100, 160),
        startX: rand(0, 100),
        duration: rand(6, 12),
        delay: rand(0, 4),
        sizeClass: Math.random() < 0.5 ? "text-2xl" : "text-3xl md:text-4xl",
      })),
    []
  );

  // Flores
  const flores = useMemo(
    () =>
      Array.from({ length: 36 }).map(() => ({
        left: `${rand(0.5, 14).toFixed(2)}vw`,
        startY: rand(105, 170),
        sway: rand(6, 40),
        duration: rand(10, 22),
        delay: rand(0, 6),
        char: ["🌸", "🌹", "🌼", "🌷", "🌺"][Math.floor(rand(0, 5))],
        sizeClass: Math.random() < 0.45 ? "text-2xl" : "text-3xl md:text-4xl",
      })),
    []
  );

  // Galería con imágenes en public/images/
  const imagenes = [
    "/images/1.jpg",
    "/images/2.jpg",
    "/images/3.jpg",
    "/images/4.jpg",
  ];

  // Música
  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/eres.mp3");
      audioRef.current.loop = true;
    }
    if (musicPlaying) audioRef.current.pause();
    else audioRef.current.play().catch(() => {});
    setMusicPlaying(!musicPlaying);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Mostrar poema aleatorio
  const mostrarPoema = () => {
    const randomPoema = poemas[Math.floor(Math.random() * poemas.length)];
    setPoemaActual(randomPoema);
    setOpen(true);
  };

  // Mostrar mensaje aleatorio
  const mostrarMensaje = () => {
    const randomMsg = mensajes[Math.floor(Math.random() * mensajes.length)];
    setMensajeActual(randomMsg);
    setMensaje(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start relative overflow-hidden bg-gradient-to-br from-pink-300 via-rose-200 to-red-300 animate-gradient-x px-4 pb-32">
      
      {/* Corazones */}
      {corazones.map((c, i) => (
        <motion.div
          key={`cor-${i}`}
          className={`absolute text-red-500 ${c.sizeClass} pointer-events-none`}
          initial={{ y: `${c.startY}vh`, x: `${c.startX}vw`, opacity: 0.95 }}
          animate={{ y: -40 }}
          transition={{ duration: c.duration, repeat: Infinity, delay: c.delay, ease: "linear" }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Flores */}
      {flores.map((f, i) => (
        <motion.div
          key={`fl-${i}`}
          className={`absolute ${f.sizeClass} pointer-events-none`}
          style={{ left: f.left }}
          initial={{ y: `${f.startY}vh`, x: 0, opacity: 0.95 }}
          animate={{ y: -20, x: [0, f.sway, -f.sway * 0.6, 0] }}
          transition={{ duration: f.duration, repeat: Infinity, delay: f.delay, ease: "linear" }}
        >
          {f.char}
        </motion.div>
      ))}

      {/* Conejito */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-8xl select-none"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        🐇💖
      </motion.div>

      {/* Contenido */}
      <div className="w-full max-w-4xl mt-12 text-center z-10">
        <motion.h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white drop-shadow-lg" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.9 }}>
          Para ti, mi conejita hermosa 💕
        </motion.h1>

        <motion.p className="mt-6 text-base sm:text-lg md:text-2xl text-white font-light max-w-2xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1.6 }}>
          Eres mi razón de ser mejor, mi alegría y mi paz cuando me miras con tus ojitos 🌸
          <br />
          Gracias por existir y hacerme sentir esto tan hermoso por ti 💖
        </motion.p>

        {/* Botones */}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <motion.button onClick={mostrarPoema} className="bg-white/90 hover:bg-white text-pink-600 font-semibold px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl transition-all" whileTap={{ scale: 0.96 }}>💌 Sorpresa</motion.button>
          <motion.button onClick={toggleMusic} className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl transition-all" whileTap={{ scale: 0.96 }}>
            {musicPlaying ? "⏸️ Pausar música" : "🎶 Reproducir 'Eres'"}
          </motion.button>
          <motion.button onClick={mostrarMensaje} className="bg-rose-400 hover:bg-rose-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg hover:shadow-2xl transition-all" whileTap={{ scale: 0.96 }}>
            🌟 Mensajito
          </motion.button>
        </div>
      </div>

      {/* Galería */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl px-4 z-10">
        {imagenes.map((src, i) => (
          <motion.div key={`img-${i}`} className="overflow-hidden rounded-2xl shadow-lg" whileHover={{ scale: 1.03 }}>
            <img src={src} alt={`Romántica ${i}`} className="w-full h-48 object-cover" />
          </motion.div>
        ))}
      </div>

      {/* Modales */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full text-center whitespace-pre-line" initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.75, opacity: 0 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
              <h2 className="text-2xl font-bold text-pink-600 mb-4">💖 Un poema para ti 💖</h2>
              <p className="text-gray-700 mb-6">{poemaActual}</p>
              <button onClick={() => setOpen(false)} className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl">Cerrar ✨</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mensaje && (
          <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full text-center" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ type: "spring", stiffness: 180, damping: 16 }}>
              <h2 className="text-xl font-bold text-rose-500 mb-4">🌟 Un mensajito 🌟</h2>
              <p className="text-gray-700 mb-6">{mensajeActual}</p>
              <button onClick={() => setMensaje(false)} className="bg-rose-400 hover:bg-rose-500 text-white px-4 py-2 rounded-xl">Cerrar 💕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
