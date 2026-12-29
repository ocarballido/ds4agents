import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

// Metadatos para buscadores y para compartir (V49 a V52). Next.js fusiona los metadatos de cada
// segmento de forma superficial: si una página define openGraph, sustituye entero al del layout
// (https://nextjs.org/docs/app/api-reference/functions/generate-metadata#merging). Por eso cada
// página construye los suyos con esta función, que comparte la imagen y los datos del sitio.

// P26. metadataBase (layout raíz) completa las URL relativas de canonical, og:url y og:image.
export const SITE_URL = 'https://ds4agents.com';
export const SITE_NAME = 'ds4agents';

// Imagen para compartir de 1200 × 630 (tarjeta grande en X), exportada de Figma (TokensDS, share 298:6898; G19).
const SHARE_IMAGE = {
  url: '/brand/share.png',
  width: 1200,
  height: 630,
};
// G50: el texto alternativo y el código de Open Graph, por idioma.
const SHARE_ALT: Record<Locale, string> = {
  es: 'Logotipo de DS4Agents: un robot blanco con una gota sobre la cabeza y el nombre DS4Agents, "DS4" en blanco y "Agents" en rosa, sobre un fondo degradado rosa y granate',
  en: 'DS4Agents logo: a white robot with a drop above its head and the name DS4Agents, "DS4" in white and "Agents" in pink, on a pink and maroon gradient background',
};
const OG_LOCALE: Record<Locale, string> = { es: 'es_ES', en: 'en_US' };

/** G50: la ruta de una página en un idioma: el español, sin prefijo; el inglés, con /en. */
export const localizedPath = (locale: Locale, path: string) => getPathname({ locale, href: path });

/** G50: la misma página en cada idioma, para hreflang. x-default es el español, la fuente (G49). */
export const languageUrls = (path: string): Record<string, string> => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, localizedPath(locale, path)])),
  'x-default': localizedPath(routing.defaultLocale, path),
});

/** C20, V49: el <title> de una lección es meta_title (o title) seguido de la marca. */
export const lessonTitle = (frontmatter: { title: string; meta_title?: string }) =>
  `${frontmatter.meta_title ?? frontmatter.title} · ${SITE_NAME}`;

type PageMetadata = {
  title: string;
  description?: string;
  /** Ruta sin idioma: /audit/checklist. */
  path: string;
  locale: Locale;
};

export function pageMetadata({ title, description, path, locale }: PageMetadata): Metadata {
  const url = localizedPath(locale, path);
  const image = { ...SHARE_IMAGE, alt: SHARE_ALT[locale] };

  return {
    title,
    description,
    // V50: URL canónica de cada página, relativa a metadataBase. G50: cada idioma es canónico y
    // apunta a los demás (https://developers.google.com/search/docs/specialty/international/localized-versions#html).
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((other) => other !== locale).map((other) => OG_LOCALE[other]),
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
