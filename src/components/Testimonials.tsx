import React, { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data'
import styles from './Testimonials.module.css'

const AVATARS_BG = ['#2ec060', '#1a6ef7', '#f4a22d', '#e63946', '#a855f7']

const Stars: React.FC<{ count: number; visible: boolean; delay: number }> = ({ count, visible, delay }) => (
  <div className={styles.stars}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={`${styles.star} ${visible ? styles.starVisible : ''}`}
        style={{ animationDelay: `${delay + i * 0.08}s` }}
      >
        {i < count ? '★' : '☆'}
      </span>
    ))}
  </div>
)

const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible]   = useState(false)
  const [hovered, setHovered]   = useState<number | null>(null)
  const [active, setActive]     = useState(0)   // for mobile dot nav

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      id="temoignages"
    >
      {/* blobs */}
      <div className={styles.blob1} aria-hidden />
      <div className={styles.blob2} aria-hidden />

      {/* floating quotes */}
      <div className={styles.floatQuotes} aria-hidden>
        {['❝','❞','❝'].map((q, i) => (
          <span key={i} className={styles.floatQ} style={{
            left:             `${15 + i * 35}%`,
            animationDelay:   `${i * 1.2}s`,
            animationDuration:`${5 + i}s`,
          }}>{q}</span>
        ))}
      </div>

      <div className={styles.inner}>
        {/* header */}
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} />
            Avis clients
          </span>
          <h2 className={styles.title}>
            Ils ont vécu l'expérience<br />
            <span className={styles.titleAccent}>VéloCulture</span> ✨
          </h2>
          <p className={styles.subtitle}>
            Des vraies personnes, des vraies émotions — voici ce qu'ils en pensent.
          </p>
        </div>

        {/* cards */}
        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => {
            const isHov = hovered === t.id
            return (
              <article
                key={t.id}
                className={`${styles.card} ${isHov ? styles.cardHovered : ''} ${active === i ? styles.cardActive : ''}`}
                style={{ animationDelay: `${0.15 + i * 0.13}s` }}
                onMouseEnter={() => { setHovered(t.id); setActive(i) }}
                onMouseLeave={() => setHovered(null)}
              >
                {/* glow */}
                <div className={`${styles.glow} ${isHov ? styles.glowActive : ''}`} />

                {/* quote mark */}
                <span className={styles.quoteIcon} aria-hidden>❝</span>

                {/* stars */}
                <Stars count={t.rating} visible={visible} delay={0.3 + i * 0.13} />

                {/* text */}
                <p className={styles.text}>{t.text}</p>

                {/* author */}
                <div className={styles.author}>
                  <div
                    className={`${styles.avatar} ${isHov ? styles.avatarHovered : ''}`}
                    style={{ background: AVATARS_BG[i % AVATARS_BG.length] }}
                  >
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.authorInfo}>
                    <strong className={styles.name}>{t.name}</strong>
                    <span className={styles.circuit}>
                      🚴 {t.circuit}
                    </span>
                  </div>
                </div>

                {/* bottom accent */}
                <div className={`${styles.bottomLine} ${isHov ? styles.bottomLineActive : ''}`} />
              </article>
            )
          })}
        </div>

        {/* dot nav */}
        <div className={styles.dots}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dotBtn} ${active === i ? styles.dotBtnActive : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Témoignage ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials