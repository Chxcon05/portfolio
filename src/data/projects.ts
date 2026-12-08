/**
 * Proyectos del portafolio.
 *
 * Para agregar uno nuevo basta con añadir un objeto al array `projects`.
 * - `image` (opcional): ruta relativa dentro de /public, p. ej. 'projects/mi-app.webp'.
 *   Si no hay imagen se dibuja un mockup en CSS según `mockup`.
 * - `demo` (opcional): si no existe, la tarjeta no muestra el botón de Live Demo.
 * - `repo` (opcional): si el código es privado, la tarjeta enlaza solo al demo.
 * - `featured`: ocupa dos columnas en escritorio.
 */

export const categories = {
  fullstack: 'Full Stack',
  frontend: 'Frontend',
  mobile: 'Móvil',
  other: 'Python & Java',
} as const;

export type Category = keyof typeof categories;

export type MockupVariant = 'dashboard' | 'report' | 'store' | 'learning' | 'weather' | 'mobile' | 'chat' | 'desktop';

export interface Project {
  /** Identificador único (kebab-case) */
  slug: string;
  title: string;
  /** Qué problema resuelve, en una o dos frases */
  description: string;
  category: Category;
  stack: string[];
  /** Repositorio público; omítelo si el código es privado */
  repo?: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  mockup: MockupVariant;
  year: number;
  featured?: boolean;
  /** Notas cortas que aparecen bajo la descripción en tarjetas destacadas */
  highlights?: string[];
}

/** Enlace principal: el demo si existe, si no el repositorio. */
export const projectUrl = (project: Project): string => project.demo ?? project.repo ?? '#';

const gh = (repo: string): string => `https://github.com/Chxcon05/${repo}`;

export const projects: Project[] = [
  {
    slug: 'gestion-craisa',
    title: 'CRAISA · Gestión de leads',
    description:
      'Prototipo que centraliza las consultas comerciales que llegan por distintos canales, les da seguimiento con bitácora y próxima acción, y entrega a Mercadeo y Ventas un dashboard y exportación a Excel.',
    category: 'fullstack',
    stack: ['TypeScript', 'React 19', 'Tailwind CSS', 'Express 5', 'Prisma', 'PostgreSQL', 'Zod', 'Playwright'],
    repo: gh('Gestion_CRAISA'),
    mockup: 'dashboard',
    year: 2026,
    featured: true,
    highlights: [
      'Monorepo con esquemas Zod compartidos entre web y API',
      'Roles: administrador, mercadeo y vendedor',
      'Pruebas con Vitest, Supertest y Playwright',
    ],
  },
  {
    slug: 'trazo',
    title: 'Trazo',
    description:
      'Landing de un estudio digital ficticio: una línea de metro de cuatro colores se dibuja con el scroll y enciende cada sección, con persianas 3D en el hero y un túnel horizontal de proyectos.',
    category: 'frontend',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'Motion'],
    repo: gh('trazo'),
    image: 'projects/trazo.webp',
    imageAlt: 'Portada de Trazo, landing de un estudio digital',
    mockup: 'learning',
    year: 2026,
  },
  {
    slug: 'bruma-gsap',
    title: 'BRUMA',
    description:
      'Landing de una marca ficticia de café donde todo el movimiento lo hacen GSAP y anime.js: SplitText, DrawSVG, Flip, Draggable con inercia y MotionPath, sin una sola transición en CSS.',
    category: 'frontend',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP 3.13', 'anime.js'],
    repo: gh('bruma-gsap'),
    demo: 'https://bruma-gsap.vercel.app',
    image: 'projects/bruma-gsap.webp',
    imageAlt: 'Portada de BRUMA, landing de una marca de café',
    mockup: 'store',
    year: 2026,
  },
  {
    slug: 'craisa',
    title: 'CRAISA · Sitio web',
    description:
      'Sitio estático de equipos de construcción, movimiento de carga y maquinaria agrícola: 41 rutas prerenderizadas que salen de un único registro, con buscador, SEO por página y sitemap generado.',
    category: 'frontend',
    stack: ['React 19', 'Vite', 'React Router', 'Tailwind CSS 4', 'Sentry'],
    demo: 'https://craisamachote-preview.vercel.app',
    image: 'projects/craisa.webp',
    imageAlt: 'Portada del sitio web de CRAISA',
    mockup: 'store',
    year: 2026,
  },
  {
    slug: 'novack-frontend',
    title: 'Novack',
    description:
      'Frontend, hecho en equipo, de una plataforma de gestión de proveedores: registro e inicio de sesión, citas, instituciones, empleados, chat y gráficas.',
    category: 'frontend',
    stack: ['Next.js 15', 'TypeScript', 'shadcn/ui', 'React Hook Form', 'Zod', 'Recharts'],
    repo: gh('novack-frontend'),
    mockup: 'dashboard',
    year: 2025,
  },
];

/** Categorías que realmente tienen proyectos, en el orden definido arriba. */
export const usedCategories = (Object.keys(categories) as Category[]).filter((key) =>
  projects.some((project) => project.category === key),
);
