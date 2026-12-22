import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import sitemap from '../app/sitemap';

const raiz = join(import.meta.dirname, '..');
const lerJson = (...partes) => JSON.parse(readFileSync(join(raiz, ...partes), 'utf-8'));

// Páginas = pastas de app/ com page.jsx, mais a home.
const paginas = ['/', ...readdirSync(join(raiz, 'app'), { withFileTypes: true })
	.filter((e) => e.isDirectory() && existsSync(join(raiz, 'app', e.name, 'page.jsx')))
	.map((e) => `/${e.name}`)];

describe('rotas do site', () => {
	it('o sitemap lista todas as páginas de app/', () => {
		const urls = sitemap().map(({ url }) => new URL(url).pathname);
		expect(urls.sort()).toEqual([...paginas].sort());
	});
});

describe('configuração do projeto', () => {
	const pacote = lerJson('package.json');

	it('.node-version é compatível com engines.node', () => {
		const versao = Number(readFileSync(join(raiz, '.node-version'), 'utf-8').trim().split('.')[0]);
		const minimo = Number(pacote.engines.node.replace(/[^\d.]/g, '').split('.')[0]);
		expect(versao).toBeGreaterThanOrEqual(minimo);
	});

	it('mantém os scripts usados pelo GitHub e pela Cloudflare', () => {
		for (const script of ['build', 'lint', 'test', 'build:vinext', 'deploy:vinext']) {
			expect(pacote.scripts).toHaveProperty(script);
		}
	});
});

// Roda só depois dos builds (CHECK_BUILD=1, veja `yarn test:build` e o workflow do GitHub).
describe.skipIf(!process.env.CHECK_BUILD)('saída do build', () => {
	it('Next.js gerou as páginas e a rota da API', () => {
		for (const pagina of paginas) {
			const arquivo = pagina === '/' ? 'index' : pagina.slice(1);
			expect(existsSync(join(raiz, '.next/server/app', `${arquivo}.html`)), `página ${pagina}`).toBe(true);
		}
		expect(existsSync(join(raiz, '.next/server/app/api/contato/route.js'))).toBe(true);
	});

	it.each(paginas)('o rodapé de %s aponta para as três páginas legais', (pagina) => {
		const arquivo = pagina === '/' ? 'index' : pagina.slice(1);
		const html = readFileSync(join(raiz, '.next/server/app', `${arquivo}.html`), 'utf-8');
		const rodape = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
		for (const destino of ['/privacidade', '/termos', '/cookies']) {
			expect(paginas).toContain(destino);
			expect(rodape).toContain(`href="${destino}"`);
		}
	});

	describe('Worker da Cloudflare (vinext)', () => {
		const pasta = join(raiz, '.cloudflare/output/v1/workers/default');

		it('gera o bundle e a configuração do Worker', () => {
			expect(existsSync(join(pasta, 'bundle/index.js'))).toBe(true);
			expect(existsSync(join(pasta, 'bundle/ssr/index.js'))).toBe(true);
			expect(existsSync(join(pasta, 'assets'))).toBe(true);
		});

		it('worker.config.json bate com cloudflare.config.ts', () => {
			const config = lerJson('.cloudflare/output/v1/workers/default/worker.config.json');
			const fonte = readFileSync(join(raiz, 'cloudflare.config.ts'), 'utf-8');
			expect(config.name).toBe('egric-site');
			expect(fonte).toContain(`compatibilityDate: "${config.compatibilityDate}"`);
			expect(config.env.ASSETS.type).toBe('assets');
			expect(config.manifest.mainModule).toBe('index.js');
		});

		it('compatibilityDate não está no futuro', () => {
			const { compatibilityDate } = lerJson('.cloudflare/output/v1/workers/default/worker.config.json');
			expect(new Date(compatibilityDate).getTime()).toBeLessThanOrEqual(Date.now());
		});

		it('não vaza segredos no bundle', () => {
			const bundle = readFileSync(join(pasta, 'bundle/ssr/index.js'), 'utf-8');
			expect(bundle).not.toMatch(/re_[A-Za-z0-9]{20,}/);
			expect(bundle).not.toContain('1x0000000000000000000000000000000AA'); // chave secreta de teste do Turnstile só em dev
		});
	});
});
