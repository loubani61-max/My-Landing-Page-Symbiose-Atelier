export type SectionId =
  | 'accueil'
  | 'atelier'
  | 'principes'
  | 'quiz'
  | 'telecharger';

export type CardTone = 'terracotta' | 'navy' | 'sage' | 'bronze';

export interface NavItem {
  id: SectionId;
  label: string;
  accentLight: string;
  accentDark: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'atelier',
    label: "L'Atelier",
    accentLight: '#C67B5C',
    accentDark: '#D58C6E',
  },
  {
    id: 'principes',
    label: 'Principes',
    accentLight: '#24384A',
    accentDark: '#7FA0BA',
  },
  {
    id: 'quiz',
    label: 'Questions',
    accentLight: '#4B5B4D',
    accentDark: '#8FA890',
  },
  {
    id: 'telecharger',
    label: "L'Application",
    accentLight: '#8A5E3B',
    accentDark: '#CFA072',
  },
];

export interface AtelierCardData {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  text: string;
  ctaLabel: string;
  tone: CardTone;
  backTitle: string;
  backPoints: string[];
  backFootNote: string;
  swatches?: { label: string; color: string }[];
}

export const ATELIER_CARDS: AtelierCardData[] = [
  {
    id: 'manifeste',
    index: '01',
    eyebrow: 'Le Manifeste',
    title: "L'Art de l'Harmonie",
    text: "Symbiose n'est pas une simple application. C'est votre passeport vers l'élégance chromatique. Découvrez votre profil unique et ne faites plus jamais d'erreur de style.",
    ctaLabel: 'Lire le Manifeste',
    tone: 'terracotta',
    backTitle: "Une continuité vers l'élégance chromatique",
    backPoints: [
      'Un passeport personnel pensé pour révéler votre profil unique.',
      'Des associations justes pour ne plus faire d’erreur de style.',
      'Une esthétique sobre et tactile, fidèle à l’univers Symbiose.',
    ],
    backFootNote: 'Manifeste Symbiose · Édition Atelier',
  },
  {
    id: 'studio',
    index: '02',
    eyebrow: 'Le Studio Mix & Match',
    title: 'Votre Atelier Virtuel',
    text: 'Scannez, capturez et harmonisez. Notre Studio exclusif vous permet de créer des tenues impeccables à partir de votre propre garde-robe.',
    ctaLabel: 'Voir le Studio en action',
    tone: 'navy',
    backTitle: 'Trois gestes au cœur de votre garde-robe',
    backPoints: [
      'Scannez les pièces qui composent déjà votre vestiaire.',
      'Capturez vos essentiels directement depuis votre appareil.',
      'Harmonisez des tenues impeccables en toute simplicité.',
    ],
    backFootNote: 'Studio Mix & Match · Votre garde-robe',
    swatches: [
      { label: 'Beige minéral', color: '#F5F3EE' },
      { label: 'Beige pierre', color: '#E8E4DA' },
      { label: 'Terracotta doux', color: '#C67B5C' },
      { label: 'Bleu nuit', color: '#24384A' },
    ],
  },
  {
    id: 'confidentialite',
    index: '03',
    eyebrow: 'Confidentialité Absolue',
    title: '100% Privé · 100% Hors Ligne',
    text: 'Vos données de style et vos photos ne quittent jamais votre appareil. Aucun cloud, aucun tracking. Le luxe de la discrétion absolue.',
    ctaLabel: 'Notre Charte de Confidentialité',
    tone: 'sage',
    backTitle: 'Le luxe de la discrétion absolue',
    backPoints: [
      'Vos données de style et vos photos restent sur votre appareil.',
      'Aucun cloud, aucun tracking et aucun cookie de tracking.',
      'Une expérience intégralement privée et hors ligne.',
    ],
    backFootNote: 'Navigation 100% privée',
  },
  {
    id: 'fondateurs',
    index: '04',
    eyebrow: 'Le Cercle des Fondateurs',
    title: "Rejoignez l'Excellence",
    text: "Une offre unique et à vie pour les 500 premiers membres. Accédez à l'univers Symbiose pour seulement 29€.",
    ctaLabel: 'Devenir Membre Fondateur',
    tone: 'bronze',
    backTitle: 'Accès unique et à vie',
    backPoints: [
      'Réservé aux 500 premiers membres du Cercle des Fondateurs.',
      'Une offre unique et à vie au tarif de 29€.',
      'Accès complet à l’univers Symbiose sur iOS et Android.',
    ],
    backFootNote: 'Offre unique · 29€',
  },
];

export interface MetricItem {
  id: string;
  target: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  progressPercent: number;
  gradient: string;
  tone: CardTone;
}

export const KEY_METRICS: MetricItem[] = [
  {
    id: 'private',
    target: 100,
    suffix: '%',
    label: 'Privé & hors ligne',
    sublabel: 'Sur votre appareil uniquement',
    progressPercent: 100,
    gradient: 'linear-gradient(90deg, #4B5B4D 0%, #6D826E 50%, #4B5B4D 100%)',
    tone: 'sage',
  },
  {
    id: 'tracking',
    target: 0,
    suffix: '',
    label: 'Cloud & tracking',
    sublabel: 'Aucun cookie de tracking',
    progressPercent: 100,
    gradient: 'linear-gradient(90deg, #24384A 0%, #4E6D87 50%, #24384A 100%)',
    tone: 'navy',
  },
  {
    id: 'founders',
    target: 500,
    suffix: '',
    label: 'Membres Fondateurs',
    sublabel: 'Premiers membres du cercle',
    progressPercent: 100,
    gradient: 'linear-gradient(90deg, #8A5E3B 0%, #C67B5C 50%, #8A5E3B 100%)',
    tone: 'bronze',
  },
  {
    id: 'offer',
    target: 29,
    suffix: '€',
    label: 'Offre unique à vie',
    sublabel: "Accès à l'univers Symbiose",
    progressPercent: 100,
    gradient: 'linear-gradient(90deg, #C67B5C 0%, #24384A 50%, #C67B5C 100%)',
    tone: 'terracotta',
  },
];

export interface QuizFaqItem {
  id: string;
  tone: CardTone;
  question: string;
  choices: string[];
  correctIndex: number;
  answer: string;
}

export const QUIZ_FAQ_ITEMS: QuizFaqItem[] = [
  {
    id: 'q1',
    tone: 'terracotta',
    question: "Quel est le rôle premier de Symbiose ?",
    choices: [
      'Un passeport vers l’élégance chromatique',
      'Un réseau social de mode public',
    ],
    correctIndex: 0,
    answer:
      "Symbiose n'est pas une simple application : c'est votre passeport vers l'élégance chromatique. Vous y découvrez votre profil unique pour ne plus faire d'erreur de style.",
  },
  {
    id: 'q2',
    tone: 'navy',
    question: 'À partir de quels vêtements le Studio Mix & Match fonctionne-t-il ?',
    choices: [
      'Un catalogue imposé en ligne',
      'Votre propre garde-robe',
    ],
    correctIndex: 1,
    answer:
      'Scannez, capturez et harmonisez : le Studio exclusif vous permet de créer des tenues impeccables directement à partir de votre propre garde-robe.',
  },
  {
    id: 'q3',
    tone: 'sage',
    question: 'Où restent vos photos et vos données de style ?',
    choices: [
      'Uniquement sur votre appareil',
      'Synchronisées sur un cloud distant',
    ],
    correctIndex: 0,
    answer:
      '100% privé et 100% hors ligne : vos données de style et vos photos ne quittent jamais votre appareil. Aucun cloud, aucun tracking.',
  },
  {
    id: 'q4',
    tone: 'bronze',
    question: "Quelle est l'offre du Cercle des Fondateurs ?",
    choices: [
      '29€ unique et à vie pour les 500 premiers membres',
      'Un abonnement mensuel renouvelable',
    ],
    correctIndex: 0,
    answer:
      "Le Cercle des Fondateurs propose une offre unique et à vie pour les 500 premiers membres, donnant accès à l'univers Symbiose pour seulement 29€.",
  },
  {
    id: 'q5',
    tone: 'sage',
    question: 'Ce site utilise-t-il des cookies de tracking ?',
    choices: [
      'Oui, pour la publicité',
      'Non, votre navigation est 100% privée',
    ],
    correctIndex: 1,
    answer:
      "Symbiose n'utilise pas de cookies de tracking. Votre navigation demeure 100% privée.",
  },
];

export type ModalType =
  | 'mentions'
  | 'contact'
  | 'download-ios'
  | 'download-android'
  | null;
