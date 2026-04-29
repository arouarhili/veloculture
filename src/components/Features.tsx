import React from 'react'
import styles from './Features.module.css'

const FEATURES = [
  {
    id: 1,
    num: '01',
    emoji: '❤️',
    title: 'Authenticité 100% locale',
    description: "Plongez dans l'âme de Redeyef — ses ruelles, ses visages, ses saveurs. Loin des foules, proche de l'essentiel.",
  },
  {
    id: 2,
    num: '02',
    emoji: '🧑‍🦯',
    title: 'Guides passionnés & locaux',
    description: 'Nos guides sont nés ici. Chaque anecdote, chaque détour, chaque secret — ils les vivent depuis toujours.',
  },
  {
    id: 3,
    num: '03',
    emoji: '🗺️',
    title: 'Pour tous, sans exception',
    description: 'Débutant du dimanche ou cycliste aguerri ? Nous avons le circuit qui vous fera vibrer. Promis.',
  },
  {
    id: 4,
    num: '04',
    emoji: '📅',
    title: 'Réservez en 60 secondes',
    description: 'Pas de formulaires interminables. Choisissez, cliquez, confirmez — votre aventure commence maintenant.',
  },
]

const Features: React.FC = () => (
  <section className={styles.section} id="pourquoi">

    {/* 🚴 Rider qui traverse la section */}
    <div className={styles.riderBar}>
      <span className={styles.rider}>🚴</span>
    </div>

    {/* Emojis de fond qui flottent */}
    <span className={`${styles.bgEmoji} ${styles.bg1}`}>🌿</span>
    <span className={`${styles.bgEmoji} ${styles.bg2}`}>🌸</span>
    <span className={`${styles.bgEmoji} ${styles.bg3}`}>☀️</span>
    <span className={`${styles.bgEmoji} ${styles.bg4}`}>🍃</span>

    <div className="container">

      <div className={styles.header}>
        <span className={styles.label}>Pourquoi nous choisir</span>
        <h2 className={styles.title}>
          L'aventure autrement,<br />
          avec cœur &amp; passion
        </h2>
        <p className={styles.subtitle}>
          VéloCulture, c'est bien plus qu'une balade — c'est une rencontre avec l'âme de Redeyef.
        </p>
      </div>

      <div className={styles.grid}>
        {FEATURES.map((f, i) => (
          <article
            key={f.id}
            className={styles.card}
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            <div className={styles.num}>{f.num}</div>
            <div className={styles.mainEmoji}>{f.emoji}</div>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.description}</p>
          </article>
        ))}
      </div>

      <div className={styles.cta}>
        <p className={styles.ctaText}>Prêt à vivre l'expérience ?</p>
        <button className={styles.ctaBtn}>
          <span className={styles.ctaBtnIcon}>🚴</span>
          Découvrir nos circuits
        </button>
      </div>

    </div>
  </section>
)

export default Features