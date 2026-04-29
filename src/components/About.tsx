import React, { useEffect, useRef, useState } from 'react'
import styles from './About.module.css'

// ── Animated counter hook ─────────────────────────────────────
function useCounter(target: number, duration: number, started: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])
  return count
}

// ── Intersection observer hook ────────────────────────────────
function useInView(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ── Stats data ────────────────────────────────────────────────
const STATS = [
  { icon: '🚴', value: 1240, suffix: '+', label: 'km parcourus' },
  { icon: '😊', value: 320,  suffix: '+', label: 'clients heureux' },
  { icon: '🌟', value: 12,   suffix: '',  label: 'circuits guidés' },
  { icon: '📅', value: 3,    suffix: ' ans', label: "d'expérience" },
]

// ── Single stat with counter ──────────────────────────────────
const StatItem: React.FC<{ icon: string; value: number; suffix: string; label: string; started: boolean; delay: number }> =
  ({ icon, value, suffix, label, started, delay }) => {
    const count = useCounter(value, 1400, started)
    return (
      <div className={styles.statItem} style={{ animationDelay: `${delay}s` }}>
        <span className={styles.statIcon}>{icon}</span>
        <strong className={styles.statValue}>{count}{suffix}</strong>
        <span className={styles.statLabel}>{label}</span>
      </div>
    )
  }

// ── Main component ────────────────────────────────────────────
const About: React.FC = () => {
  const { ref, inView } = useInView(0.25)

  return (
    <section className={styles.section} id="apropos" ref={ref}>

      {/* floating bg emojis */}
      <span className={`${styles.bgEmoji} ${styles.bg1}`}>🌿</span>
      <span className={`${styles.bgEmoji} ${styles.bg2}`}>🌸</span>
      <span className={`${styles.bgEmoji} ${styles.bg3}`}>🍃</span>

      <div className="container">
        <div className={styles.inner}>

          {/* ── Left: text ── */}
          <div className={`${styles.content} ${inView ? styles.visible : ''}`}>
            <span className={styles.sectionLabel}>Notre histoire</span>
            <h2 className={styles.title}>
              À propos de VéloCulture à Redeyef
            </h2>
            <p className={styles.text}>
              VéloCulture est née du désir de faire découvrir Redeyef
              autrement. Notre mission est de connecter les voyageurs à la
              culture locale et de promouvoir le tourisme durable dans la région.
            </p>
            <p className={styles.text}>
              Redeyef, ancienne ville minière, possède une histoire unique et
              des paysages insolites : des plateaux rocheux, des sites
              historiques du mouvement social et des paysages désertiques à
              la frontière algérienne. Nous vous aidons à les découvrir à la
              vitesse d'un vélo.
            </p>

            {/* Stats counter */}
            <div className={styles.stats}>
              {STATS.map((s, i) => (
                <StatItem
                  key={s.label}
                  icon={s.icon}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  started={inView}
                  delay={0.3 + i * 0.1}
                />
              ))}
            </div>

            <a href="#contact" className={styles.btnLink}>
              En savoir plus →
            </a>
          </div>

          {/* ── Right: images ── */}
          <div className={`${styles.images} ${inView ? styles.visible : ''}`}>
            <img
              src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=700&q=80"
              alt="Paysage de Redeyef"
              className={styles.imgMain}
            />
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&q=80"
              alt="Route aventure"
              className={styles.imgAlt}
            />
            {/* floating badge on images */}
            <div className={styles.floatingBadge}>
              <span className={styles.badgeIcon}>🏆</span>
              <div>
                <strong>Meilleure expérience</strong>
                <p>Tourisme local 2024</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About