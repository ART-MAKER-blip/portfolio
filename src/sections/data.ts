const base = import.meta.env.BASE_URL;

/** Featured projects, shown one after another inside the particle frame. */
export interface FeaturedProject {
  title: string;
  sub: string;
  lead: string;
  text: string;
  image: string; // 1200 x 630
  alt: string;
  link?: { href: string; label: string }; // leave out for private projects: they get a "Private project" label
}

export const featured: FeaturedProject[] = [
  {
    title: 'The Course of Empire',
    sub: 'Thomas Cole, 1833–1836',
    lead: 'Three paintings. One city. Its whole life in a single scroll.',
    text: "An immersive, scroll-driven web experience with sound that takes you inside Thomas Cole's paintings, following one city from its rise to its fall.",
    image: `${base}projects/course-of-empire.webp`,
    alt: "The Course of Empire: a gallery hall with Thomas Cole's painting in a gold frame and three visitors in the mist",
    link: { href: 'https://course-of-empire-kappa.vercel.app/', label: 'Visit the live site' },
  },
  {
    title: "D'oro Inventory",
    sub: 'Android tablet app · Kotlin',
    lead: 'A bistro kitchen that knows what will run out, and when.',
    text: 'An offline inventory app that tracks stock, deliveries and waste, forecasts when each item will run out, and builds a reorder list grouped by supplier.',
    image: `${base}projects/doro-inventory.webp`,
    alt: 'Particle drawing of a tablet with stock level bars and a forecast line falling to the reorder level',
    link: { href: 'https://github.com/ART-MAKER-blip/doro-inventory', label: 'View the code' },
  },
  {
    title: 'SLC Analytics',
    sub: 'Web app · Next.js, TypeScript, PostgreSQL',
    lead: 'Grade reports turned into timely student support.',
    text: 'A student learning analytics and deliberation system for PHINMA Education. It imports grade reports, sorts results into green, yellow and red zones, and tracks interventions.',
    image: `${base}projects/slc-analytics.webp`,
    alt: 'Sign-in page of the Student Learning Analytics and Deliberation system',
    link: { href: 'https://phinmaed-slc-analytics.vercel.app', label: 'Visit the live site' },
  },
  {
    title: 'Jarvis',
    sub: 'Voice assistant · Node.js, Claude',
    lead: 'Say its name, and your notes answer back.',
    text: 'A personal voice assistant for an Obsidian vault, with a live 3D graph of files, spoken replies, reminders, and a globe of world events and news.',
    image: `${base}projects/jarvis.webp`,
    alt: 'Jarvis: a black interface with a graph of folders and files beside a voice ring, showing sample files',
  },
  {
    title: 'Halo Office',
    sub: 'Web app · JavaScript, Three.js',
    lead: 'An office of six AI teammates, each at their own desk.',
    text: 'A 3D office floor to explore. Click a teammate to chat, hand out tasks, and browse a visual map of what the team remembers.',
    image: `${base}projects/halo-office.webp`,
    alt: 'Halo Office: a 3D floor plan of nine rooms with six labelled AI teammates at their desks',
  },
  {
    title: 'My Manager',
    sub: 'Android tablet app · Kotlin, Jetpack Compose',
    lead: 'A whole semester, organized and offline.',
    text: 'A class schedule app with a weekly timetable, course materials, tasks, tuition installments, and reminders before every class and due date.',
    image: `${base}projects/my-manager.webp`,
    alt: 'Particle drawing of a tablet with a weekly class timetable and a reminder bell',
  },
  {
    title: 'Piso Weekly',
    sub: 'Web app · HTML, CSS, JavaScript',
    lead: 'Weekly budgeting for income that changes every week.',
    text: 'A budget tracker that splits each payment into needs, savings, school and tax, and holds money back from good weeks to cover slow ones. Data stays in the browser.',
    image: `${base}projects/piso-weekly.webp`,
    alt: 'Piso Weekly home screen with sample data: 3,250 pesos left to spend this week',
  },
];
