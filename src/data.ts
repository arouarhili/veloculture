// ─── Types ───────────────────────────────────────────────────────────────────

export interface Circuit {
  id: number;
  name: string;
  tag?: string;
  description: string;
  distance: string;
  duration: string;
  level: 'Facile' | 'Moyen' | 'Difficile';
  image: string;
  price: number;
}

export interface Bike {
  id: number;
  name: string;
  description: string;
  pricePerDay: number;
  image: string;
  icon: string;
}

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  circuit: string;
  rating: number;
  text: string;
}

export interface Step {
  id: number;
  number: string;
  icon: string;
  title: string;
  description: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const CIRCUITS: Circuit[] = [
  {
    id: 1,
    name: 'Circuit Buriel',
    tag: 'Populaire',
    description: 'Découvrez les paysages clébres historiques de Redeyef et les panoramas dépaysants de rocks exceptionnels.',
    distance: '24 km',
    duration: '2h 30',
    level: 'Moyen',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    price: 45,
  },
  {
    id: 2,
    name: 'Circuit Bir Khantous',
    description: 'Une balade culturelle à travers les quartiers authentiques et les sites patrimoniaux du cœur de la région.',
    distance: '16 km',
    duration: '1h 30',
    level: 'Facile',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
    price: 30,
  },
];

export const BIKES: Bike[] = [
  {
    id: 1,
    name: 'VTT',
    description: 'Idéal pour les terrains accidentés et les aventures nature au cœur de Redeyef.',
    pricePerDay: 25,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&q=80',
    icon: '⛰️',
  },
  {
    id: 2,
    name: 'Vélo de ville',
    description: 'Parfait pour explorer les rues et ruelles authentiques de Redeyef.',
    pricePerDay: 15,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80',
    icon: '🏙️',
  },
  {
    id: 3,
    name: 'Vélo exotique',
    description: 'Un vélo optimal pour des impacts durables et une expérience inoubliable.',
    pricePerDay: 35,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&q=80',
    icon: '✨',
  },
];

export const FEATURES: Feature[] = [
  { id: 1, icon: '❤️', title: 'Tourisme local authentique', description: 'Découvrez le vrai Redeyef et sa vie locale, loin des sentiers battus touristiques.' },
  { id: 2, icon: '👤', title: 'Guides de la région', description: 'Vos guides locaux partagent leur histoire et connaissances uniques.' },
  { id: 3, icon: '📈', title: 'Parcours pour tous les niveaux', description: 'Des circuits adaptés aux débutants comme aux cyclistes confirmés.' },
  { id: 4, icon: '📅', title: 'Réservation simple et rapide', description: 'Réservez votre expérience en quelques clics seulement.' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Anis tabbabi',
    circuit: 'Circuit Buriel',
    rating: 5,
    text: 'Une expérience inoubliable ! Les paysages sont si splendides et notre guide nous a fait découvrir l\'histoire touchante de Redeyef.',
  },
  {
    id: 2,
    name: 'Ahmad Rifi',
    circuit: 'Circuit Bir Khantous',
    rating: 5,
    text: 'Parfait pour découvrir la culture locale. Le circuit était bien organisé et accessible à tous. Je recommande vivement !',
  },
  {
    id: 3,
    name: 'Mohamed chiati',
    circuit: 'Circuit Buriel',
    rating: 5,
    text: 'Les guides sont passionnés et les récits de qualité. Une belle façon du voyage autrement.',
  },
];

export const STEPS: Step[] = [
  {
    id: 1,
    number: '01',
    icon: '🔍',
    title: 'Choisissez votre circuit',
    description: 'Explorez nos circuits guidés et trouvez celui qui correspond à votre niveau et vos envies.',
  },
  {
    id: 2,
    number: '02',
    icon: '🚲',
    title: 'Sélectionnez votre vélo',
    description: 'Choisissez le VTT ou le vélo de ville selon les terrains de vos circuits.',
  },
  {
    id: 3,
    number: '03',
    icon: '✅',
    title: 'Réservez et profitez',
    description: 'Validez votre réservation en ligne et lancez-vous à la découverte de Redeyef.',
  },
];