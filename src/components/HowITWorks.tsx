import { useEffect, useRef, useState } from 'react'
import { STEPS } from '../data'
import styles from './HowItWorks.module.css'

const FLOATING = [
  { emoji: '🌿', style: { top: '8%',  left: '4%',  animationDuration: '6s',  animationDelay: '0s'   } },
  { emoji: '☀️', style: { top: '5%',  left: '88%', animationDuration: '8s',  animationDelay: '1s'   } },
  { emoji: '🌸', style: { top: '75%', left: '6%',  animationDuration: '7s',  animationDelay: '2s'   } },
  { emoji: '✨', style: { top: '80%', left: '90%', animationDuration: '5s',  animationDelay: '0.5s' } },
  { emoji: '🍃', style: { top: '40%', left: '2%',  animationDuration: '9s',  animationDelay: '3s'   } },
  { emoji: '💚', style: { top: '30%', left: '93%', animationDuration: '7s',  animationDelay: '1.5s' } },
  { emoji: '🌱', style: { top: '60%', left: '50%', animationDuration: '10s', animationDelay: '4s'   } },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)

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
      id="comment"
    >
      {/* floating emojis */}
      <div className={styles.floaters} aria-hidden>
        {FLOATING.map((f, i) => (
          <span key={i} className={styles.floater} style={f.style as React.CSSProperties}>
            {f.emoji}
          </span>
        ))}
      </div>

      {/* animated bike */}
      <div className={styles.bikeWrap} aria-hidden>
        <span className={styles.bike}>🚴‍♂️</span>
      </div>

      {/* road line */}
      <div className={styles.road} aria-hidden>
        <div className={`${styles.roadFill} ${visible ? styles.roadFillVisible : ''}`} />
      </div>

      <div className={styles.inner}>
        {/* header */}
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} />
            Simple &amp; rapide
          </span>
          <h2 className={styles.title}>
            Comment ça marche ? 🗺️
          </h2>
          <p className={styles.subtitle}>
            3 étapes, une aventure inoubliable — c'est aussi simple que ça ✌️
          </p>
        </div>

        {/* steps */}
        <div className={styles.grid}>
          {STEPS.map((step, i) => {
            const isHov = hovered === step.id
            return (
              <div key={step.id} className={styles.stepWrap}>
                <div
                  className={`${styles.card} ${isHov ? styles.cardHovered : ''}`}
                  style={{ animationDelay: `${0.2 + i * 0.15}s` }}
                  onMouseEnter={() => setHovered(step.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* glow */}
                  <div className={`${styles.glow} ${isHov ? styles.glowActive : ''}`} />

                  {/* step number */}
                  <div className={`${styles.stepNumber} ${isHov ? styles.stepNumberHovered : ''}`}>
                    {step.number}
                  </div>

                  {/* icon bubble */}
                  <div className={`${styles.iconBubble} ${isHov ? styles.iconBubbleHovered : ''}`}>
                    <span className={styles.icon}>{step.icon}</span>
                  </div>

                  <h3 className={`${styles.stepTitle} ${isHov ? styles.stepTitleHovered : ''}`}>
                    {step.title}
                  </h3>
                  <p className={styles.stepDesc}>{step.description}</p>

                  {/* bottom line */}
                  <div className={`${styles.bottomLine} ${isHov ? styles.bottomLineActive : ''}`} />
                </div>

                {/* connector arrow */}
                {i < STEPS.length - 1 && (
                  <div className={`${styles.connector} ${visible ? styles.connectorVisible : ''}`}
                    style={{ transitionDelay: `${0.4 + i * 0.15}s` }}>
                    <span className={styles.connectorArrow}>→</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className={`${styles.cta} ${visible ? styles.ctaVisible : ''}`}>
          <p className={styles.ctaLabel}>Prêt à pedaler ? 🚵</p>
          <a
            href="#circuits"
            className={styles.ctaBtn}
            onClick={e => {
              e.preventDefault()
              document.getElementById('circuits')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            🌿 Commencer l'aventure
          </a>
        </div>
      </div>
    </section>
  )
}