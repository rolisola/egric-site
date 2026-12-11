/*
 * URL pública do site, usada em metadata, sitemap e robots.
 * Defina NEXT_PUBLIC_SITE_URL no painel da Vercel (ex.: https://seudominio.org.br).
 * Sem ela, usa a URL de produção da Vercel; em desenvolvimento, localhost.
 */
export const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
