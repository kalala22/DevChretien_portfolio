export const SKILLS = [
  // Frontend
  { name: 'React', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Vue / Nuxt', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'TypeScript', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg' },
  
  // Backend
  { name: 'Node.js', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Python', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Go', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
  { name: 'NestJS', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg' },

  // Database
  { name: 'PostgreSQL', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Redis', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { name: 'Supabase', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },

  // DevOps
  { name: 'Docker', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'AWS', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'GitHub Actions', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Kubernetes', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },

  // Tools
  { name: 'Git', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Postman', category: 'Tools', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg' },
  { name: 'Vite', category: 'Tools', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg' },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'CloudNexus SaaS',
    description: 'A comprehensive cloud management platform built with Nuxt 3, Supabase, and Stripe integration.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    techStack: ['Nuxt 3', 'TypeScript', 'Supabase', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'EchoStream AI',
    description: 'Real-time audio processing and transcription service using OpenAI Whisper and WebSockets.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800',
    techStack: ['React', 'Node.js', 'OpenAI', 'Redis'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'NeonDrive E-commerce',
    description: 'High-performance automotive parts store with advanced filtering and 3D preview features.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    techStack: ['Vue 3', 'Three.js', 'PostgreSQL', 'Docker'],
    liveUrl: '#',
    githubUrl: '#'
  }
];

export const TIMELINE = [
  {
    year: '2023 - Present',
    title: 'Senior Full-Stack Developer',
    company: 'TechFlow Solutions',
    description: 'Leading the development of high-performance web applications and mentoring junior developers in modern best practices.'
  },
  {
    year: '2021 - 2023',
    title: 'Full-Stack Developer',
    company: 'Innovate Digital',
    description: 'Designed and implemented scalable SaaS architectures and real-time data processing systems.'
  },
  {
    year: '2019 - 2021',
    title: 'Frontend Developer',
    company: 'Creative Studio',
    description: 'Built immersive user interfaces and creative web experiences using React and advanced CSS/Animations.'
  }
];
