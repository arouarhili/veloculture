import { motion } from "framer-motion";
import styles from "./Hero.module.css";

export default function Hero() {

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className={styles.hero}>

      {/* ☀️ Sun */}
      <div className={styles.sun}>☀️</div>

      {/* ☁️ Clouds */}
      <div className={styles.cloud1}>☁️</div>
      <div className={styles.cloud2}>☁️</div>

      {/* 🚴 Bike animation */}
      <motion.div
        className={styles.bike}
        animate={{ x: [0, 300, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      >
        🚴‍♂️
      </motion.div>

      {/* Title */}
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🌿 Prêt pour l'aventure ?
        <br />
        <span>Redeyef à vélo 💚</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className={styles.subtitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        🌸 Pédalez, explorez, souriez… vivez une expérience unique ✨
      </motion.p>

      {/* Buttons */}
      <motion.div
        className={styles.buttons}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <button className={styles.primary} onClick={() => scrollTo('circuits')}>
          🚴 Explorer
        </button>
        <button className={styles.secondary} onClick={() => scrollTo('location')}>
          📍 Louer
        </button>
      </motion.div>

    </section>
  );
}