/**
 * URL canonica do site. Fonte unica para metadata, sitemap, robots e JSON-LD —
 * antes cada arquivo repetia o fallback e eles podiam divergir.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fithub.com.br';
