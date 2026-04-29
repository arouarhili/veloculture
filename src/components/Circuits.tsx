import React, { useState, useEffect, useRef } from 'react'
import styles from './Circuits.module.css'

interface Circuit {
  id: number
  name: string
  tag?: string
  description: string
  distance: string
  duration: string
  level: 'Facile' | 'Moyen' | 'Difficile'
  rating: number
  price: number
  places: number
}

const CIRCUITS: Circuit[] = [
  {
    id: 1,
    name: 'Circuit Buriel',
    tag: 'Populaire',
    description: 'Découvrez les paysages célèbres historiques de Redeyef et les panoramas dépaysants de rocks exceptionnels.',
    distance: '24 km',
    duration: '2h 30',
    level: 'Moyen',
    rating: 4.9,
    price: 45,
    places: 72,
  },
  {
    id: 2,
    name: 'Circuit Bir Khantous',
    description: 'Une balade culturelle à travers les quartiers authentiques et les sites patrimoniaux du cœur de la région.',
    distance: '16 km',
    duration: '1h 30',
    level: 'Facile',
    rating: 4.9,
    price: 30,
    places: 45,
  },
]

const LEVEL_CFG = {
  Facile:    { color: '#2ec060', bg: 'rgba(46,192,96,0.12)',  dot: '🟢', tip: 'Adapté à tous'         },
  Moyen:     { color: '#f4a22d', bg: 'rgba(244,162,45,0.12)', dot: '🟡', tip: 'Niveau intermédiaire'  },
  Difficile: { color: '#e63946', bg: 'rgba(230,57,70,0.12)',  dot: '🔴', tip: 'Expérimentés seulement' },
}

const CONFETTI_COLORS = ['#2ec060','#1a6ef7','#f4a22d','#a855f7','#fff','#fbbf24']

function spawnConfetti(cx: number, cy: number) {
  for (let i = 0; i < 36; i++) {
    const el    = document.createElement('div')
    const angle = (i / 36) * Math.PI * 2
    const dist  = 35 + Math.random() * 70
    el.style.cssText = `
      position:fixed;left:${cx}px;top:${cy}px;
      width:${5+Math.random()*8}px;height:${5+Math.random()*8}px;
      background:${CONFETTI_COLORS[i % CONFETTI_COLORS.length]};
      border-radius:${Math.random()>.5?'50%':'3px'};
      pointer-events:none;z-index:99999;opacity:1;
      transition:transform ${0.7+Math.random()*0.5}s ease,opacity 0.9s ease;
      transform:translate(0,0) rotate(0deg);
    `
    document.body.appendChild(el)
    requestAnimationFrame(() => {
      el.style.transform = `translate(${Math.cos(angle)*dist+(Math.random()-0.5)*50}px,${Math.sin(angle)*dist+(Math.random()-0.5)*50}px) rotate(${Math.random()*400}deg)`
      el.style.opacity   = '0'
    })
    setTimeout(() => el.remove(), 1600)
  }
}

/* ════════════════════════════════════════════════════════════
   MODAL
════════════════════════════════════════════════════════════ */
interface ModalProps {
  circuit: Circuit
  onClose: () => void
}

const ReservationModal: React.FC<ModalProps> = ({ circuit, onClose }) => {
  const [step,    setStep]    = useState<'form'|'success'>('form')
  const [persons, setPersons] = useState(1)
  const [date,    setDate]    = useState('')
  const [leaving, setLeaving] = useState(false)
  const cfg = LEVEL_CFG[circuit.level]
  const btnRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setLeaving(true)
    setTimeout(onClose, 300)
  }

  const handleConfirm = () => {
    if (!date) return
    const rect = btnRef.current?.getBoundingClientRect()
    if (rect) spawnConfetti(rect.left + rect.width/2, rect.top + rect.height/2)
    setStep('success')
  }

  // close on Escape
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <div className={`${styles.overlay} ${leaving ? styles.overlayLeaving : ''}`}
      onClick={e => { if (e.target === e.currentTarget) close() }}>

      <div className={`${styles.modal} ${leaving ? styles.modalLeaving : ''}`}>

        {step === 'form' ? (<>

          {/* ── header ── */}
          <div className={styles.modalHeader}>
            <div>
              <span className={styles.modalLabel}>🗓 Réservation</span>
              <h3 className={styles.modalTitle}>{circuit.name}</h3>
            </div>
            <button className={styles.modalClose} onClick={close}>✕</button>
          </div>

          {/* ── summary chips ── */}
          <div className={styles.modalSummary}>
            <span className={styles.modalChip}
              style={{ background: cfg.bg, color: cfg.color }}>
              {cfg.dot} {circuit.level}
            </span>
            <span className={styles.modalChip}>↔ {circuit.distance}</span>
            <span className={styles.modalChip}>⏱ {circuit.duration}</span>
            <span className={styles.modalChip}>⭐ {circuit.rating}</span>
          </div>

          {/* ── form ── */}
          <div className={styles.modalBody}>
            <label className={styles.formLabel}>
              📅 Date souhaitée
              <input
                type="date"
                className={styles.formInput}
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setDate(e.target.value)}
              />
            </label>

            <label className={styles.formLabel}>
              👥 Nombre de personnes
              <div className={styles.counter}>
                <button className={styles.counterBtn}
                  onClick={() => setPersons(p => Math.max(1, p-1))}>−</button>
                <span className={styles.counterVal}>{persons}</span>
                <button className={styles.counterBtn}
                  onClick={() => setPersons(p => Math.min(10, p+1))}>+</button>
              </div>
            </label>
          </div>

          {/* ── total ── */}
          <div className={styles.modalTotal}>
            <span className={styles.totalLabel}>Total estimé</span>
            <div className={styles.totalVal}>
              <span className={styles.totalPrice}>{circuit.price * persons} DT</span>
              <small className={styles.totalSub}>{persons} pers. × {circuit.price} DT</small>
            </div>
          </div>

          {/* ── actions ── */}
          <div className={styles.modalActions}>
            <button className={styles.btnCancel} onClick={close}>
              ✕ Annuler
            </button>
            <button
              ref={btnRef}
              className={`${styles.btnConfirm} ${!date ? styles.btnConfirmDisabled : ''}`}
              onClick={handleConfirm}
              disabled={!date}
            >
              ✓ Confirmer
            </button>
          </div>

          {!date && (
            <p className={styles.formHint}>👆 Choisissez une date pour continuer</p>
          )}

        </>) : (

          /* ── success state ── */
          <div className={styles.successWrap}>
            <div className={styles.successEmoji}>🎉</div>
            <div className={styles.successCheck}>✓</div>
            <h3 className={styles.successTitle}>Réservation confirmée !</h3>
            <p className={styles.successText}>
              Votre aventure sur le <strong>{circuit.name}</strong> est bien enregistrée.<br />
              Préparez-vous à pédaler ! 🚴‍♂️💚
            </p>
            <div className={styles.successDetails}>
              <span>📅 {new Date(date).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' })}</span>
              <span>👥 {persons} personne{persons > 1 ? 's' : ''}</span>
              <span>💰 {circuit.price * persons} DT</span>
            </div>
            <button className={styles.btnConfirm} onClick={close}>
              Parfait, merci ! 🌿
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   CARD
════════════════════════════════════════════════════════════ */
const CircuitCard: React.FC<{ circuit: Circuit; delay: number; visible: boolean }> = ({ circuit, delay, visible }) => {
  const [wished,    setWished]    = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [hovered,   setHovered]   = useState(false)
  const cfg = LEVEL_CFG[circuit.level]

  return (
    <>
      <article
        className={`${styles.card} ${hovered ? styles.cardHovered : ''}`}
        style={{ animationDelay: `${delay}s` }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`${styles.cardGlow} ${hovered ? styles.cardGlowActive : ''}`} />
        <div className={`${styles.shimmer} ${hovered ? styles.shimmerActive : ''}`} />

        {/* top row — tag + wish */}
        <div className={styles.topRow}>
          {circuit.tag
            ? <span className={styles.tagPopulaire}>⭐ {circuit.tag}</span>
            : <span />
          }
          <button
            className={`${styles.wishBtn} ${wished ? styles.wishBtnActive : ''}`}
            onClick={() => setWished(w => !w)}
            aria-label="Sauvegarder"
          >
            {wished ? '❤️' : '🤍'}
          </button>
        </div>

        {/* body */}
        <div className={styles.body}>
          {/* stars */}
          <div className={styles.stars}>
            {[1,2,3,4,5].map(s => (
              <span key={s}
                className={`${styles.star} ${visible ? styles.starVisible : ''}`}
                style={{ animationDelay: `${delay + s * 0.07}s` }}>★</span>
            ))}
            <span className={styles.ratingVal}>{circuit.rating}</span>
          </div>

          <h3 className={`${styles.name} ${hovered ? styles.nameHovered : ''}`}>
            {circuit.name}
          </h3>
          <p className={styles.description}>{circuit.description}</p>

          {/* meta */}
          <div className={styles.meta}>
            <span className={`${styles.metaBadge} ${hovered ? styles.metaBadgeHovered : ''}`}>↔ {circuit.distance}</span>
            <span className={`${styles.metaBadge} ${hovered ? styles.metaBadgeHovered : ''}`}>⏱ {circuit.duration}</span>
            <span className={styles.levelBadge}
              style={{ background: cfg.bg, color: cfg.color }}
              title={cfg.tip}>
              <span className={styles.levelDot} style={{ background: cfg.color }} />
              {circuit.level}
            </span>
          </div>

          {/* progress */}
          <div className={styles.progRow}>
            <span className={styles.progLabel}>Places disponibles</span>
            <span className={styles.progPct} style={{ color: cfg.color }}>{circuit.places}%</span>
          </div>
          <div className={styles.progTrack}>
            <div className={styles.progFill}
              style={{ '--w': `${circuit.places}%`, '--fill-color': cfg.color } as React.CSSProperties} />
          </div>

          {/* footer */}
          <div className={styles.footer}>
            <div className={styles.priceWrap}>
              <span className={styles.priceCur}>DT</span>
              <span className={styles.priceVal}>{circuit.price}</span>
              <span className={styles.pricePer}>/ pers.</span>
            </div>
            <button className={styles.btnBook} onClick={() => setShowModal(true)}>
              🚴 Réserver
            </button>
          </div>
        </div>
      </article>

      {showModal && (
        <ReservationModal circuit={circuit} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}

/* ════════════════════════════════════════════════════════════
   SECTION
════════════════════════════════════════════════════════════ */
const Circuits: React.FC = () => {
  const sectionRef           = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      id="circuits">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} />
            Nos parcours
          </span>
          <h2 className={styles.title}>Choisissez votre circuit</h2>
          <p className={styles.subtitle}>
            Explorez Redeyef avec nos circuits guidés adaptés à tous les niveaux
          </p>
        </div>
        <div className={styles.grid}>
          {CIRCUITS.map((c, i) => (
            <CircuitCard key={c.id} circuit={c} delay={i * 0.15} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Circuits