import React, { useEffect, useRef, useState } from 'react'
import styles from './Footer.module.css'

const NAV_LINKS = [
  { label: 'Circuits',        href: '#circuits'    },
  { label: 'Location de vélos', href: '#location'  },
  { label: 'À propos',        href: '#pourquoi'    },
  { label: 'Témoignages',     href: '#temoignages' },
  { label: 'Contact',         href: '#contact'     },
]

const FLOATING = [
  { emoji: '🌿', style: { top: '12%',  left: '3%',  animationDuration: '6s',  animationDelay: '0s'   } },
  { emoji: '✨', style: { top: '8%',   left: '90%', animationDuration: '8s',  animationDelay: '1s'   } },
  { emoji: '🚲', style: { top: '65%',  left: '5%',  animationDuration: '7s',  animationDelay: '2s'   } },
  { emoji: '🌸', style: { top: '70%',  left: '88%', animationDuration: '5s',  animationDelay: '0.5s' } },
  { emoji: '💚', style: { top: '38%',  left: '94%', animationDuration: '9s',  animationDelay: '3s'   } },
  { emoji: '🍃', style: { top: '45%',  left: '1%',  animationDuration: '7s',  animationDelay: '1.5s' } },
]

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (footerRef.current) obs.observe(footerRef.current)
    return () => obs.disconnect()
  }, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      className={`${styles.footer} ${visible ? styles.visible : ''}`}
      id="contact"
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

      {/* top road line */}
      <div className={styles.topLine}>
        <div className={`${styles.topLineFill} ${visible ? styles.topLineFillVisible : ''}`} />
      </div>

      <div className={styles.inner}>
        <div className={styles.grid}>

          {/* brand */}
          <div className={`${styles.brand} ${visible ? styles.brandVisible : ''}`}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>🚲</span>
              <span className={styles.logoText}>VéloCulture</span>
            </div>
            <p className={styles.tagline}>
              Découvrez Redeyef à vélo pour une expérience locale authentique et mémorable. 🌿
            </p>
            <div className={styles.socials}>
              {[
                { label: 'f',  emoji: '📘', name: 'Facebook'  },
                { label: 'in', emoji: '💼', name: 'LinkedIn'  },
                { label: 'ig', emoji: '📸', name: 'Instagram' },
              ].map(s => (
                <a
                  key={s.label}
                  href="#"
                  className={styles.social}
                  aria-label={s.name}
                  title={s.name}
                >
                  {s.emoji}
                </a>
              ))}
            </div>
          </div>

          {/* navigation */}
          <div
            className={`${styles.col} ${visible ? styles.colVisible : ''}`}
            style={{ transitionDelay: '0.15s' }}
          >
            <h4 className={styles.colTitle}>🗺️ Navigation</h4>
            <ul className={styles.links}>
              {NAV_LINKS.map((l, i) => (
                <li key={l.label} style={{ animationDelay: `${0.2 + i * 0.07}s` }}>
                  <a
                    href={l.href}
                    className={styles.link}
                    onClick={e => { e.preventDefault(); scrollTo(l.href) }}
                  >
                    <span className={styles.linkArrow}>→</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div
            className={`${styles.col} ${visible ? styles.colVisible : ''}`}
            style={{ transitionDelay: '0.28s' }}
          >
            <h4 className={styles.colTitle}>📬 Contact</h4>
            <ul className={styles.links}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <span>Redeyef, Gafsa, Tunisie</span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+21600000000" className={styles.link}>+216 XX XXX XXX</a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>✉️</span>
                <a href="mailto:contact@veloculture.tn" className={styles.link}>
                  contact@veloculture.tn
                </a>
              </li>
            </ul>

            {/* mini CTA */}
            <button
              className={styles.miniCta}
              onClick={() => document.getElementById('circuits')?.scrollIntoView({ behavior: 'smooth' })}
            >
              🚴 Réserver maintenant
            </button>
          </div>

        </div>

        {/* bottom bar */}
        <div className={`${styles.bottom} ${visible ? styles.bottomVisible : ''}`}>
          <p className={styles.copy}>© 2025 VéloCulture. Tous droits réservés. 💚</p>
          <p className={styles.madeWith}>Fait avec ❤️ pour Redeyef</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer