import type { MetadataRoute } from 'next';

/**
 * Rutas públicas indexables del sitio (App Router).
 *
 * Cada entrada define el path lógico (sin prefijo /en) y metadatos SEO
 * independientes por idioma. Rutas excluidas explícitamente:
 * - /404 (página de error)
 * - /zt9kq7m2v8n4xpw6rb3yjh1cw5df8a (validador opaco, noindex)
 * - /open (puente HTTPS deep link correos, noindex)
 * - /nexus/ingreso y /observatorio (operador, noindex)
 * - Redirects temporales: /l, /en/l, /pt/l, /welcome, /login, /signup, /chat y sus prefijos /en y /pt
 */
export type SitemapChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]['changeFrequency']
>;

export type IndexableRoute = {
  /** Path lógico compartido (es: `/contacto`, en: `/en/contacto`). Raíz = `''`. */
  path: string;
  /** Frecuencia de cambio esperada para crawlers. */
  changeFrequency: SitemapChangeFrequency;
  /** Prioridad relativa en español (locale por defecto / x-default). */
  priorityEs: number;
  /** Prioridad relativa en inglés. */
  priorityEn: number;
  /**
   * Última modificación de contenido significativa (ISO 8601, solo fecha).
   * Actualizar cuando el copy o la estructura de la página cambien.
   */
  lastModified: string;
  /** Nota interna — no se exporta al sitemap. */
  note?: string;
};

export const INDEXABLE_ROUTES: readonly IndexableRoute[] = [
  {
    path: '',
    changeFrequency: 'daily',
    priorityEs: 1,
    priorityEn: 0.9,
    lastModified: '2026-07-22',
    note: 'Home editorial — máxima prioridad, contenido principal del producto',
  },
  {
    path: '/bienvenida',
    changeFrequency: 'weekly',
    priorityEs: 0.95,
    priorityEn: 0.85,
    lastModified: '2026-07-24',
    note: 'Landing de conversión (Meta Ads, /l redirect)',
  },
  {
    path: '/app',
    changeFrequency: 'weekly',
    priorityEs: 0.9,
    priorityEn: 0.8,
    lastModified: '2026-07-21',
    note: 'Página de producto / descarga',
  },
  {
    path: '/seguridad',
    changeFrequency: 'monthly',
    priorityEs: 0.85,
    priorityEn: 0.75,
    lastModified: '2026-05-01',
    note: 'E-E-A-T: privacidad, cifrado, disclaimers clínicos',
  },
  {
    path: '/investigacion',
    changeFrequency: 'monthly',
    priorityEs: 0.85,
    priorityEn: 0.75,
    lastModified: '2026-07-24',
    note: 'E-E-A-T: ensayo editorial de evidencia, APA y límites honestos',
  },
  {
    path: '/recursos',
    changeFrequency: 'weekly',
    priorityEs: 0.8,
    priorityEn: 0.7,
    lastModified: '2026-07-24',
    note: 'Biblioteca de recursos — psicoeducación y guías del sitio',
  },
  {
    path: '/changelog',
    changeFrequency: 'weekly',
    priorityEs: 0.7,
    priorityEn: 0.6,
    lastModified: '2026-06-01',
    note: 'Señal de frescura para crawlers',
  },
  {
    path: '/sobre-nosotros',
    changeFrequency: 'monthly',
    priorityEs: 0.75,
    priorityEn: 0.65,
    lastModified: '2026-04-01',
    note: 'About / equipo',
  },
  {
    path: '/contacto',
    changeFrequency: 'monthly',
    priorityEs: 0.75,
    priorityEn: 0.65,
    lastModified: '2026-04-01',
    note: 'Contacto y soporte',
  },
  {
    path: '/nexus',
    changeFrequency: 'monthly',
    priorityEs: 0.7,
    priorityEn: 0.6,
    lastModified: '2026-08-27',
    note: 'Hero cinematográfico Inside Anto Nexus',
  },
  {
    path: '/privacidad',
    changeFrequency: 'monthly',
    priorityEs: 0.6,
    priorityEn: 0.5,
    lastModified: '2026-03-01',
    note: 'Legal — baja prioridad relativa, alta importancia de confianza',
  },
  {
    path: '/terminos',
    changeFrequency: 'monthly',
    priorityEs: 0.6,
    priorityEn: 0.5,
    lastModified: '2026-03-01',
    note: 'Legal — términos de servicio',
  },
] as const;

/** Paths lógicos indexables (sin prefijo /en), derivados de la config. */
export const INDEXABLE_LOGICAL_PATHS = INDEXABLE_ROUTES.map((r) => r.path);

/**
 * Páginas del sitio en app/(site) que existen intencionalmente pero
 * no deben aparecer en sitemap ni en INDEXABLE_ROUTES.
 * - Accesibles (200) pero no promocionadas
 * - NO van a robots.txt Disallow
 * - NO tienen noindex header (salvo que el page.tsx lo especifique)
 */
export const SITE_PAGES_EXCLUDED_FROM_SITEMAP: readonly string[] = ['/desarrollo', '/nexus/ingreso'] as const;

/**
 * Rutas que nunca deben aparecer en el sitemap.
 * `ROBOTS_DISALLOW_PATH_PREFIXES` es lo que se publica en robots.txt.
 */
export const ROBOTS_DISALLOW_PATH_PREFIXES = [
  '/api/',
  '/_next/',
  '/404',
  '/home-v2',
  '/en/home-v2',
  '/pt/home-v2',
  '/fr/home-v2',
  '/open',
  '/nexus/ingreso',
  '/en/nexus/ingreso',
  '/pt/nexus/ingreso',
  '/fr/nexus/ingreso',
  '/observatorio',
] as const;

export const UNLISTED_APP_PATH_PREFIXES = [
  '/zt9kq7m2v8n4xpw6rb3yjh1cw5df8a',
] as const;

export const NON_INDEXABLE_PATH_PREFIXES = [
  ...ROBOTS_DISALLOW_PATH_PREFIXES,
  ...UNLISTED_APP_PATH_PREFIXES,
] as const;

/** Redirects cortos — no indexables, no deben estar en sitemap. */
export const REDIRECT_ONLY_PATHS = [
  '/l',
  '/en/l',
  '/welcome',
  '/login',
  '/signup',
  '/chat',
  '/en/login',
  '/en/signup',
  '/en/chat',
  '/pt/login',
  '/pt/signup',
  '/pt/chat',
  '/home-v2',
  '/en/home-v2',
  '/pt/home-v2',
  '/pt/l',
  '/pt/welcome',
  '/pt/index',
  '/pt/comparar',
] as const;
