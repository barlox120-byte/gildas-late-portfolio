export const PROFILE = {
  fullName: 'Gildas Philippe Kévin LATE',
  shortName: 'Gildas LATE',
  title: 'Social Media Manager',
  location: 'Parakou, Bénin',
  phone: '22965609617',
  phoneDisplay: '+229 65 60 96 17',
  heroKicker: 'Devenez inoubliable avec moi',
  heroTagline: 'Je rends les marques et entreprises visibles… puis inoubliables.',
  heroLead:
    "J'aide les entreprises, les entrepreneurs et les organisations à devenir visibles, crédibles et incontournables en ligne comme sur le terrain.",
  whatsappUrl: 'https://wa.me/22965609617',
  facebookUrl: 'https://www.facebook.com/gildas.philippe.kevin.late',
  linkedinUrl: 'https://www.linkedin.com/in/gildas-social-media-manager-event-planner',
  portraitCostume: '/src/assets/images/gildas-portrait-costume.webp',
  portraitPresentation: '/src/assets/images/gildas-portrait-presentation.webp',
  portraitCutout: '/assets/aistudio/gildas-portrait-presentation_8f2411f5.webp',
};

export interface MetricItem {
  value: string;
  target: number;
  prefix: string;
  label: string;
  detail: string;
}

export const HERO_METRICS: MetricItem[] = [
  {
    value: '+3',
    target: 3,
    prefix: '+',
    label: "Ans d'expérience",
    detail: 'Actif dans le digital depuis 2022',
  },
  {
    value: '+20',
    target: 20,
    prefix: '+',
    label: 'Clients satisfaits',
    detail: 'Entreprises, dirigeants et associations',
  },
  {
    value: '+15',
    target: 15,
    prefix: '+',
    label: 'Marques accompagnées',
    detail: 'Au Bénin et en Afrique francophone',
  },
  {
    value: '+700',
    target: 700,
    prefix: '+',
    label: 'Inscriptions générées',
    detail: 'En organique pour un seul client',
  },
];

export const MARQUEE_ITEMS = [
  'Social Media Management',
  'Community Management',
  'Stratégie digitale',
  'Audit de présence en ligne',
  'Ghostwriting LinkedIn',
  'Parakou, Bénin',
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  headlineMetric: string;
  description: string;
  outcomes: string[];
  ctaLabel: string;
  whatsappPreset: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  auraStyle: string;
  accentDotColor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'smm',
    index: '01',
    title: 'Social Media Management Stratégique',
    shortLabel: 'Social Media Management',
    headlineMetric: 'Visibilité forte. Direction claire.',
    description:
      'Je gère vos réseaux sociaux (Facebook & LinkedIn) avec une approche orientée visibilité, positionnement et impact. Chaque publication a un objectif. Chaque stratégie a une direction.',
    outcomes: ['Notoriété renforcée', 'Image cohérente', 'Communauté engagée'],
    ctaLabel: 'Booster ma visibilité',
    whatsappPreset:
      'Bonjour Gildas, je souhaite échanger au sujet du Social Media Management Stratégique pour ma marque.',
    image: '/src/assets/images/service_sticker_smm_1798551755826.webp',
    imageAlt:
      'Autocollant 3D brillant représentant un mégaphone émeraude et or, un bouton lecture et une cloche',
    imagePosition: '50% 44%',
    auraStyle:
      'radial-gradient(60% 54% at 24% 48%, rgba(46, 204, 112, 0.24) 0%, rgba(210, 246, 226, 0.42) 44%, transparent 76%), radial-gradient(56% 52% at 78% 50%, rgba(24, 165, 88, 0.16) 0%, rgba(233, 247, 239, 0.48) 48%, transparent 78%), radial-gradient(48% 40% at 50% 18%, rgba(255, 255, 255, 0.65) 0%, transparent 72%)',
    accentDotColor: '#008A33',
  },
  {
    id: 'cm',
    index: '02',
    title: 'Community Management',
    shortLabel: 'Community Management',
    headlineMetric: 'Une audience qui répond présent.',
    description:
      'Je construis et anime votre communauté en ligne pour créer un lien fort et durable avec votre audience. Votre présence digitale devient un actif stratégique.',
    outcomes: ['Engagement accru', 'Fidélisation', 'Croissance organique'],
    ctaLabel: 'Engager ma communauté',
    whatsappPreset:
      "Bonjour Gildas, j'aimerais confier l'animation et la croissance de ma communauté à votre expertise.",
    image: '/src/assets/images/service_sticker_cm_1798551756256.webp',
    imageAlt:
      'Autocollant 3D brillant composé de bulles de discussion en verre émeraude, ivoire et or champagne avec un cœur',
    imagePosition: '50% 44%',
    auraStyle:
      'radial-gradient(58% 52% at 30% 42%, rgba(46, 204, 112, 0.22) 0%, rgba(210, 246, 226, 0.44) 44%, transparent 76%), radial-gradient(56% 52% at 72% 56%, rgba(0, 138, 51, 0.14) 0%, rgba(233, 247, 239, 0.46) 48%, transparent 78%), radial-gradient(48% 40% at 52% 18%, rgba(255, 255, 255, 0.62) 0%, transparent 72%)',
    accentDotColor: '#008A33',
  },
  {
    id: 'audit',
    index: '03',
    title: 'Audit Stratégique de Présence en Ligne',
    shortLabel: 'Audit Stratégique',
    headlineMetric: 'Un plan d’action clair et priorisé.',
    description:
      "J'analyse votre présence digitale actuelle pour identifier les forces, faiblesses et opportunités. Vous repartez avec un plan d'action clair et priorisé.",
    outcomes: ['Diagnostic complet', 'Actions concrètes', 'Stratégie sur-mesure'],
    ctaLabel: 'Auditer ma présence',
    whatsappPreset:
      'Bonjour Gildas, je souhaite planifier un audit stratégique de ma présence en ligne.',
    image: '/src/assets/images/service_sticker_audit_1798551756512.webp',
    imageAlt:
      'Autocollant 3D brillant représentant une loupe métallique au-dessus de barres de croissance émeraude et d’une coche validée',
    imagePosition: '50% 44%',
    auraStyle:
      'radial-gradient(60% 54% at 22% 56%, rgba(24, 165, 88, 0.20) 0%, rgba(210, 246, 226, 0.44) 44%, transparent 76%), radial-gradient(56% 50% at 78% 42%, rgba(46, 204, 112, 0.22) 0%, rgba(233, 247, 239, 0.46) 46%, transparent 78%), radial-gradient(46% 38% at 48% 18%, rgba(255, 255, 255, 0.64) 0%, transparent 72%)',
    accentDotColor: '#008A33',
  },
  {
    id: 'ghostwriting',
    index: '04',
    title: 'Ghostwriting LinkedIn',
    shortLabel: 'Ghostwriting LinkedIn',
    headlineMetric: 'Votre voix. Ma plume. Des leads.',
    description:
      'Je rédige vos publications LinkedIn pour positionner votre expertise, renforcer votre personal branding et générer des opportunités. Votre voix, ma plume.',
    outcomes: ['Personal branding', 'Visibilité B2B', 'Génération de leads'],
    ctaLabel: 'Confier ma plume',
    whatsappPreset:
      'Bonjour Gildas, je suis intéressé par votre accompagnement en Ghostwriting LinkedIn.',
    image: '/src/assets/images/service_sticker_ghostwriting_1798551756701.webp',
    imageAlt:
      'Autocollant 3D brillant représentant un stylo-plume noir et or traçant un ruban d’encre émeraude sur une page ivoire',
    imagePosition: '50% 44%',
    auraStyle:
      'radial-gradient(58% 54% at 20% 48%, rgba(46, 204, 112, 0.22) 0%, rgba(210, 246, 226, 0.40) 42%, transparent 76%), radial-gradient(56% 52% at 78% 48%, rgba(0, 138, 51, 0.16) 0%, rgba(233, 247, 239, 0.46) 46%, transparent 78%), radial-gradient(46% 38% at 52% 20%, rgba(255, 255, 255, 0.66) 0%, transparent 72%)',
    accentDotColor: '#008A33',
  },
];

export type ProjectCategory = 'Toutes' | 'Community Management' | 'Communication';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Toutes'>;
  role: string;
  period: string;
  logo: string;
  logoAlt: string;
  logoSurface: string;
  logoPadding?: string;
  logoFit?: 'contain' | 'cover';
  highlightMetric: string;
  highlightContext: string;
  results: string[];
  summary: string;
  approach: string[];
  deliverables: string[];
  links: ProjectLink[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Toutes',
  'Community Management',
  'Communication',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'destiny-academia',
    title: 'Destiny Academia',
    category: 'Community Management',
    role: 'Responsable Communication',
    period: 'Septembre 2025 – Mars 2026',
    logo: '/src/assets/images/destiny-academia-logo.webp',
    logoAlt: 'Logo de Destiny Academia',
    logoSurface: '#010101',
    logoPadding: 'p-4',
    highlightMetric: '+700',
    highlightContext: 'inscriptions organiques',
    results: [
      'Plus de 700 inscriptions générées en organique en un temps record',
      '500 abonnés acquis en moins de deux mois',
    ],
    summary:
      'Communication complète de la cérémonie de graduation de la première cohorte de Destiny Academia et animation continue de la communauté.',
    approach: [
      'Structuration d’un calendrier éditorial orienté conversion et crédibilité',
      'Valorisation des témoignages apprenants et des moments forts de la première cohorte',
      'Mobilisation organique de la communauté sans budget publicitaire lourd',
    ],
    deliverables: [
      'Stratégie de lancement & calendrier éditorial',
      'Rédaction et publication Facebook',
      'Couverture digitale de la cérémonie de graduation',
    ],
    links: [
      {
        label: 'Facebook',
        url: 'https://web.facebook.com/profile.php?id=61581104612185',
      },
    ],
  },
  {
    id: 'renaissance-entrepreneuriale',
    title: 'Renaissance Entrepreneuriale',
    category: 'Communication',
    role: 'Assistant Chargé de Communication',
    period: 'Novembre 2024 – À ce jour',
    logo: '/src/assets/images/renaissance-entrepreneuriale-logo.webp',
    logoAlt: 'Logo de Renaissance Entrepreneuriale',
    logoSurface: '#2E0403',
    logoFit: 'cover',
    highlightMetric: 'Sold out',
    highlightContext: '+1 800 abonnés engagés',
    results: [
      'Plus de 1 800 abonnés sur la page officielle',
      'Événement à guichets fermés (sold out)',
    ],
    summary:
      'Accompagnement de la communication éditoriale et promotion digitale continue de l’événement entrepreneurial.',
    approach: [
      'Montée en tension progressive avant l’événement avec formats courts et visuels impactants',
      'Mise en avant des intervenants et de la proposition de valeur pour les participants',
      'Coordination quotidienne avec l’équipe organisatrice pour maintenir un rythme régulier',
    ],
    deliverables: [
      'Ligne éditoriale événementielle',
      'Campagnes d’annonce et comptes à rebours',
      'Animation communautaire et suivi des demandes',
    ],
    links: [
      {
        label: 'Facebook',
        url: 'https://web.facebook.com/profile.php?id=61554230063197',
      },
    ],
  },
  {
    id: 'aefap',
    title: 'Association des Étudiants en Agronomie de Parakou',
    category: 'Community Management',
    role: 'Responsable Communication',
    period: 'Octobre 2025 – Août 2026',
    logo: '/src/assets/images/aefap-logo.webp',
    logoAlt: "Logo de l'Association des Étudiants en Agronomie de Parakou",
    logoSurface: '#FFFFFF',
    logoPadding: 'p-4',
    highlightMetric: '600 000+',
    highlightContext: 'vues organiques cumulées',
    results: [
      'Plus de 600 000 vues pour la Journée de l’étudiant agronome',
      'Forte mobilisation étudiante et institutionnelle autour des deux temps forts',
    ],
    summary:
      'Mise en place de la stratégie et pilotage de la communication de la Journée de l’étudiant agronome, ainsi que du gala de la faculté d’agronomie.',
    approach: [
      'Écriture de contenus fédérateurs adaptés aux codes de la communauté universitaire',
      'Rythme de diffusion soutenu avant, pendant et après chaque événement',
      'Valorisation des partenaires, des talents et de la vie associative de la faculté',
    ],
    deliverables: [
      'Stratégie digitale annuelle de l’association',
      'Couverture de la Journée de l’étudiant agronome',
      'Communication officielle du gala de la faculté',
    ],
    links: [
      {
        label: 'Facebook',
        url: 'https://web.facebook.com/AefapUp',
      },
    ],
  },
  {
    id: 'siam-awale-2026',
    title: 'SIAM AWALE 2026',
    category: 'Communication',
    role: 'Communication',
    period: 'Octobre – Novembre 2026',
    logo: '/src/assets/images/siam-awale-logo.webp',
    logoAlt: 'Logo de SIAM AWALE 2026',
    logoSurface: '#2F5D43',
    highlightMetric: '12 000+',
    highlightContext: 'impressions multi-plateformes',
    results: [
      'Facebook : plus de 10 000 impressions et 200 abonnés',
      'LinkedIn : plus de 2 000 impressions et 45 abonnés',
    ],
    summary:
      'Pilotage de la communication institutionnelle et culturelle du Salon International des Arts et Métiers sur Facebook et LinkedIn pendant deux mois.',
    approach: [
      'Double ligne éditoriale : proximité grand public sur Facebook et crédibilité B2B sur LinkedIn',
      'Valorisation des artisans, des métiers d’art et des opportunités de partenariat',
      'Suivi hebdomadaire des indicateurs de portée et d’acquisition d’abonnés',
    ],
    deliverables: [
      'Pilotage Facebook & LinkedIn (2 mois)',
      'Rédaction de contenus institutionnels',
      'Reporting de portée et de croissance',
    ],
    links: [
      {
        label: 'Facebook',
        url: 'https://web.facebook.com/profile.php?id=61594290341969',
      },
      {
        label: 'LinkedIn',
        url: 'https://linkedin.com/company/salon-international-des-arts-et-m%C3%A9tiers-siam',
      },
    ],
  },
];

export interface MethodStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '01',
    title: 'Immersion & écoute',
    description:
      'Un échange clair pour comprendre votre activité, vos objectifs commerciaux, votre audience cible et vos contraintes terrain.',
    duration: 'Jour 1 à 2',
  },
  {
    number: '02',
    title: 'Stratégie & ligne éditoriale',
    description:
      'Définition du positionnement, des piliers de contenu, du ton de voix et d’un calendrier éditorial concret orienté résultats.',
    duration: 'Semaine 1',
  },
  {
    number: '03',
    title: 'Exécution & animation',
    description:
      'Rédaction, planification, publication et animation quotidienne sur Facebook et LinkedIn avec un suivi constant à chaque étape.',
    duration: 'En continu',
  },
  {
    number: '04',
    title: 'Analyse & optimisation',
    description:
      'Lecture des performances réelles (portée, abonnés, engagement, inscriptions) pour ajuster la stratégie et amplifier ce qui convertit.',
    duration: 'Bilan mensuel',
  },
];

export const SKILLS_CORE = [
  'Stratégie Social Media',
  'Community Management',
  'Gestion de contenu Facebook & LinkedIn',
  'Positionnement de marque',
  'Communication institutionnelle',
  'Structuration de communication',
  'Ghostwriting LinkedIn',
  'Audit de présence en ligne',
];

export interface ToolGroup {
  category: string;
  items: string[];
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: 'Réseaux & Acquisition',
    items: ['Meta Business Suite', 'LinkedIn', 'Facebook', 'Facebook Ads'],
  },
  {
    category: 'Pilotage & Productivité',
    items: ['Notion', 'Microsoft Word', 'Microsoft PowerPoint', 'Microsoft Excel'],
  },
  {
    category: 'IA & Création de contenu',
    items: ['Claude AI', 'ChatGPT', 'Google AI Studio', 'CapCut'],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'eliote',
    quote:
      "Merci beaucoup à vous tous pour le travail de tous les jours, je n'ai pas de mot pour qualifier votre travail et votre engagement. Je ne dis pas ça juste pour vous flatter. En vrai, c'était extrêmement meilleur par rapport à l'année dernière. Vraiment BRAVO à vous.",
    author: 'Eliote SOUNLIN',
    role: 'Promoteur',
    organization: 'Renaissance Entrepreneuriale',
  },
  {
    id: 'james',
    quote:
      "Vu les résultats, pour un premier mois de début, mes félicitations à toi. J'ose espérer les prochains mois seront meilleurs avec de nouvelles perspectives et stratégies pour atteindre plus de résultats. C'est bien ce dont nous attendons de toi.",
    author: 'James EHOUMAN',
    role: 'PDG',
    organization: 'AJAH Entreprise',
  },
  {
    id: 'jubile',
    quote:
      "Gildas est un collaborateur hors pair, doté d'une capacité d'adaptation exceptionnelle. J'ai été impressionné par sa progression rapide et je recommande vivement ses services.",
    author: 'Jubilé MEYEVI',
    role: 'Social Media Manager / Directeur Exécutif',
    organization: 'BENIN ROOTS',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasWhatsAppLink?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cities',
    question: 'Dans quelles villes travaillez-vous ?',
    answer:
      "Je suis basé à Parakou, au Bénin, mais j'accompagne des clients à distance partout au Bénin et en Afrique francophone. Je me déplace selon les besoins du projet.",
  },
  {
    id: 'clients',
    question: 'Quels types de clients accompagnez-vous ?',
    answer:
      "J'accompagne principalement les marques, entrepreneurs, dirigeants et organisations qui veulent prendre la parole efficacement sur les réseaux sociaux et être mémorables. Si vous avez un projet, parlons-en.",
  },
  {
    id: 'process',
    question: 'Comment se passe une collaboration avec vous ?',
    answer:
      "Tout commence par un échange : vous me présentez votre projet, vos objectifs, vos contraintes. Ensemble, on définit une stratégie adaptée. Ensuite, je prends en charge l'exécution et vous tenez informé à chaque étape.",
  },
  {
    id: 'pricing',
    question: 'Proposez-vous des forfaits ou travaillez-vous au projet ?',
    answer:
      'Les 2 sont possibles selon votre besoin. Laissez-moi un message et on en parle.',
  },
  {
    id: 'delay',
    question: 'Quel est votre délai moyen pour démarrer ?',
    answer: 'Je démarre quand le contrat est signé.',
  },
  {
    id: 'contact',
    question: 'Comment vous contacter rapidement ?',
    answer:
      "Le plus simple est de m'envoyer un message WhatsApp directement. Je réponds en général dans la journée. Vous pouvez aussi me retrouver sur Facebook et LinkedIn.",
    hasWhatsAppLink: true,
  },
];

export const CONTACT_SERVICES = [
  'Social Media Management',
  'Community Management',
  'Audit Stratégique',
  'Ghostwriting LinkedIn',
  'Autre',
] as const;

export type ContactService = (typeof CONTACT_SERVICES)[number];
