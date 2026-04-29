import React, { useState } from 'react'
import styles from './Location.module.css'

interface Bike {
  id: number
  name: string
  description: string
  icon: string
  pricePerDay: number
  image: string
  popular?: boolean
  features: string[]
}

const BIKES: Bike[] = [
  {
    id: 1,
    name: 'VTT',
    description: 'Idéal pour les terrains accidentés et aventures nature au cœur de Redeyef.',
    icon: '🏔️',
    pricePerDay: 25,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80',
    features: ['Tout terrain', 'Robuste', 'Casque inclus'],
  },
  {
    id: 2,
    name: 'Vélo de ville',
    description: 'Parfait pour explorer les ruelles authentiques et les sites historiques de Redeyef.',
    icon: '🏙️',
    pricePerDay: 15,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80',
    popular: true,
    features: ['Confortable', 'Léger', 'Panier inclus'],
  },
  {
    id: 3,
    name: 'Vélo exotique',
    description: 'Une expérience inoubliable et unique pour les aventuriers qui cherchent l\'extraordinaire.',
    icon: '✨',
    pricePerDay: 35,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&q=80',
    features: ['Premium', 'Rare', 'Guidon custom'],
  },
]

const CONFETTI_COLORS = ['#2ec060', '#1a6ef7', '#f4a22d', '#e63946', '#a855f7', '#ffffff']

interface Particle { id: number; x: number; y: number; color: string; delay: number; size: number; round: boolean }

const Location: React.FC = () => {
  const [reserved, setReserved] = useState<Record<number, boolean>>({})
  const [particles, setParticles] = useState<Particle[]>([])

  const handleRent = (e: React.MouseEvent<HTMLButtonElement>, bikeId: number) => {
    if (reserved[bikeId]) return

    // spawn confetti
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const newP: Particle[] = Array.from({ length: 32 }, (_, i) => ({
      id:    Date.now() + i,
      x:     cx + (Math.random() - 0.5) * 160,
      y:     cy - Math.random() * 40,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      delay: Math.random() * 0.35,
      size:  5 + Math.random() * 9,
      round: Math.random() > 0.5,
    }))
    setParticles(prev => [...prev, ...newP])
    setReserved(prev => ({ ...prev, [bikeId]: true }))

    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newP.find(n => n.id === p.id)))
      setReserved(prev => ({ ...prev, [bikeId]: false }))
    }, 2400)
  }

  return (
    <section className={styles.section} id="location">

      {/* confetti layer */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
        {particles.map(p => (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              background: p.color,
              borderRadius: p.round ? '50%' : '3px',
              opacity: 0,
              animationDelay: `${p.delay}s`,
              animation: 'confettiFall 1.3s ease forwards',
            }}
          />
        ))}
      </div>

      {/* confetti keyframes injected once */}
      <style>{`
        @keyframes confettiFall {
          0%   { opacity: 1; transform: translateY(0) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translateY(170px) rotate(540deg) scale(0.2); }
        }
      `}</style>

      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionLabel}>Mobilité douce</span>
          <h2 className={styles.title}>Louer une bicyclette</h2>
          <p className={styles.subtitle}>
            Explorez Redeyef à votre rythme avec nos vélos disponibles à la location
          </p>
        </div>

        <div className={styles.grid}>
          {BIKES.map((bike) => (
            <article key={bike.id} className={styles.card}>

              {bike.popular && (
                <span className={styles.popularBadge}>⭐ Populaire</span>
              )}

              <div className={styles.imageBox}>
                <img src={bike.image} alt={bike.name} className={styles.bikeImg} />
              </div>

              <div className={styles.body}>
                <div className={styles.topRow}>
                  <span className={styles.bikeIcon}>{bike.icon}</span>
                  <div className={styles.priceBadge}>
                    <span className={styles.priceCur}>DT</span>
                    <span className={styles.priceVal}>{bike.pricePerDay}</span>
                    <span className={styles.priceDay}>/jour</span>
                  </div>
                </div>

                <h3 className={styles.bikeName}>{bike.name}</h3>
                <p className={styles.bikeDesc}>{bike.description}</p>

                <div className={styles.feats}>
                  {bike.features.map((f) => (
                    <span key={f} className={styles.feat}>{f}</span>
                  ))}
                </div>

                <button
                  className={styles.btnRent}
                  onClick={(e) => handleRent(e, bike.id)}
                  style={reserved[bike.id] ? {
                    background: '#2ec060',
                    boxShadow: '0 4px 16px rgba(46,192,96,0.4)',
                  } : undefined}
                >
                  {reserved[bike.id] ? '✓ Réservé !' : 'Louer ce vélo →'}
                </button>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Location