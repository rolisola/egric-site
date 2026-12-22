import { siteUrl } from '../lib/site';

const rotas = [
	{ caminho: '/', prioridade: 1 },
	{ caminho: '/aboutus', prioridade: 0.8 },
	{ caminho: '/espeleologia', prioridade: 0.8 },
	{ caminho: '/cursos', prioridade: 0.8 },
	{ caminho: '/cartilhas', prioridade: 0.8 },
	{ caminho: '/comissoes', prioridade: 0.7 },
	{ caminho: '/galeria', prioridade: 0.5 },
	{ caminho: '/acervo', prioridade: 0.6 },
	{ caminho: '/privacidade', prioridade: 0.3 },
	{ caminho: '/termos', prioridade: 0.3 },
	{ caminho: '/cookies', prioridade: 0.3 },
];

export default function sitemap() {
	return rotas.map(({ caminho, prioridade }) => ({
		url: `${siteUrl}${caminho}`,
		lastModified: new Date(),
		changeFrequency: 'monthly',
		priority: prioridade,
	}));
}
