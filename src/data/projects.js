export const projects = [
  {
    title: 'ScreenshotOS',
    label: 'AI SaaS / Full Stack',
    description:
      'An AI-powered screenshot intelligence product that turns saved screenshots into organised, searchable actions for products, places, events, recipes and travel.',
    image:
      'https://brandonmunisur.github.io/brandon-portfolio-v2/screenshotos-preview.svg',
    stack: ['Next.js', 'React', 'Supabase', 'Gemini AI'],
    github: 'https://github.com/Brandonmunisur/screenshot-os',
    live: 'https://screenshot-os.vercel.app/',
    featured: true,
  },
  {
    title: 'KitClose',
    label: 'Full-Stack SaaS / Rental Operations',
    description:
      'A rental-kit operations workspace for shared inventory, equipment checkouts, component-level returns, damage quarantine, repair approvals, and auditable stock corrections. Built with tenant-isolated PostgreSQL data and owner authentication.',
    image: `${import.meta.env.BASE_URL}kitclose-preview.svg`,
    imageAlt: 'Illustrative KitClose rental inventory dashboard with sample data',
    previewLabel: 'KitClose · illustrative preview',
    stack: ['React', 'TypeScript', 'Neon PostgreSQL', 'Vite', 'Auth'],
    status: 'In development',
    accessNote: 'Private source · Public demo not released',
  },
  {
    title: 'Please & Thank You',
    label: 'Full Stack / Multiplayer Game',
    description:
      'A voice-powered browser party game with private hands, live multiplayer rooms, turn-based gameplay and real-time player interaction.',
   image: `${import.meta.env.BASE_URL}please-and-thank-you.png`,
    stack: ['React', 'TypeScript', 'Convex', 'Real-time', 'Voice'],
    github: 'https://github.com/Brandonmunisur/please-and-thank-you',
    live: 'https://please-and-thank-you.vercel.app/',
  },
  {
    title: 'Application Tracker',
    label: 'Productivity / React',
    theme: 'sunset',
    imageAlt: 'Stylised Application Tracker dashboard in terracotta and amber',
    description:
      'A job-application workspace for tracking roles, interview stages, recruiter details and follow-up dates in one focused interface.',
    image:
      `${import.meta.env.BASE_URL}application-tracker-preview.svg?v=wordmark-2`,
    stack: ['React', 'JavaScript', 'Vite', 'Local Storage'],
    github: 'https://github.com/Brandonmunisur/careerboard-react',
    live: 'https://brandonmunisur.github.io/careerboard-react/',
  },
  {
    title: 'Disney+ Clone',
    label: 'Frontend / Firebase',
    description:
      'A streaming-platform interface inspired by Disney+, built to explore component architecture, state management and authenticated data flows.',
    image:
      'https://raw.githubusercontent.com/Brandonmunisur/react-portfolio/main-Brandon/src/assets/images/disney.png',
    stack: ['React', 'Firebase', 'Redux', 'JavaScript'],
    github: 'https://github.com/Brandonmunisur/disney-clone',
    live: 'https://disneyplus-clone-84335.firebaseapp.com/',
  },
]

export const stack = [
  'React',
  'JavaScript',
  'Node.js',
  'REST APIs',
  'C#',
  'C++',
  'Firebase',
  'SQL',
  'Git',
  'Responsive UI',
]
