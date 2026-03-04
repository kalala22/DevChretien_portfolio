export const SKILLS = [
  // Frontend
  { name: 'React', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Vue / Nuxt', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'TypeScript', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg' },
  { name: 'HTML', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  
  // Backend
  { name: 'Node.js', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Python', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  {name: 'AdonisJs', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/adonisjs/adonisjs-original.svg'},
  {name: 'Arduino', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg'},

  // Database
  { name: 'PostgreSQL', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
 

  // DevOps
//   { name: 'Docker', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
//   { name: 'GitHub Actions', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  

  // Tools
  { name: 'Git', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Postman', category: 'Tools', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg' },
  { name: 'Vite', category: 'Tools', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg' },
  { name: 'Canva', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
  { name: 'Vscode', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },

  // Mobile
  { name: 'Flutter', category: 'Mobile', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'Dart', category: 'Mobile', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
  { name: 'Android', category: 'Mobile', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' },
  {name: 'Apple', category: 'Mobile', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg'},
  { name: 'React Native', category: 'Mobile', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Projet Le Monde Rural',
    description: "Développement d'un site web pour 'Le Monde Rural', une association dédiée à la promotion et au soutien des communautés rurales. Le site vise à fournir des informations, des ressources et une plateforme de communication pour les membres de l'association et le grand public.",
    image: 'https://images.unsplash.com/photo-1471771450139-6bfdb4b2609a?auto=format&fit=crop&q=80&w=800',
    techStack: ['VueJs', 'TypeScript', 'Tailwind'],
    liveUrl: 'https://www.lemonderural.net/',
    githubUrl: ''
  },
  {
    id: 2,
    title: 'Portfolio Photographe',
    description: "Développement d’un portfolio en ligne pour un photographe, mettant en valeur ses œuvres à travers une galerie d’images interactive et responsive. Le site inclut des sections pour la biographie, les services proposés et un formulaire de contact, offrant ainsi une expérience utilisateur fluide et immersive.",
    image: 'https://images.unsplash.com/photo-1664768160237-069ee0f85942?auto=format&fit=crop&q=80&w=800',
    techStack: ['React', 'TypeScript', 'Tailwind'],
    liveUrl: "https://photographer-porfolio-one.vercel.app",
    githubUrl: 'https://github.com/kalala22/photographer_porfolio'
  },
  {
    id: 3,
    title: 'Project Clone Netflix',
    description: "J’ai réalisé un clone de l’interface Netflix en utilisant uniquement HTML et CSS, afin de renforcer mes compétences en intégration web.",
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    techStack: ['HTML', 'CSS'],
    liveUrl: '',
    githubUrl: ''
  }
];

export const TIMELINE = [
  {
    year: 'De décembre 2025 - Present',
    title: 'Frontend Developer',
    company: 'Kadea Academy',
    description: "Ingénierie Pédagogique : Participation à la conception et à la structuration de modules de cours interactifs (JavaScript, Responsive Design). Gestion de Plateforme (LMS) : Mise en place opérationnelle et intégration des parcours de formation sur online.kadea.co. Accessibilité Numérique : Optimisation des contenus pour le programme ConnectU (accès gratuit via Vodacom), favorisant l'inclusion numérique. Assurance Qualité : Tests de conformité technique et éditoriale pour garantir une expérience d'apprentissage fluide."
  },
  {
    year: 'De janvier 2025 à septembre 2025',
    title: 'Développeur Full stack Freelance',
    company: 'Kadea Academy',
    description: "Développement Frontend : Création d'interfaces utilisateurs dynamiques et réactives (SPA) avec Vue.js, avec un focus sur le Responsive Design. Architecture Backend : Conception d'API robustes et scalables en utilisant le framework AdonisJs. Sécurité Applicative : Implémentation de systèmes d'authentification sécurisés (JWT/Sessions) et gestion des contrôles d'accès (RBAC). DevOps : Configuration et gestion des environnements de développement, test et production (Déploiement sur VPS, gestion de bases de données)."
  },
  {
    year: 'De juillet 2022 à septembre 2022',
    title: 'Stagiaire en réseau informatique',
    company: 'UNIVESITIC/ISTA, Kinshasa',
    description: "Installation, configuration et maintenance des équipements réseau (routeurs, commutateurs, pare-feu, serveurs, points d’accès sans fil, etc.). Supervision et surveillance du réseau pour assurer sa performance, sa sécurité et disponibilité."
  }
];
