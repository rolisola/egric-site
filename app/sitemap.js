import { siteUrl } from '../lib/site';

const rotas = [
	{ caminho: '/', prioridade: 1 },
	{ caminho: '/aboutus', prioridade: 0.8 },
	{ caminho: '/espeleologia', prioridade: 0.8 },
	{ caminho: '/cursos', prioridade: 0.8 },
	{ caminho: '/cartilhas', prioridade: 0.8 },
	{ caminho: '/comissoes', prioridade: 0.7 },
	{ caminho: '/galeria', prioridade: 0.5 },
];

export default function sitemap() {
	return rotas.map(({ caminho, prioridade }) => ({
		url: `${siteUrl}${caminho}`,
		lastModified: new Date(),
		changeFrequency: 'monthly',
		priority: prioridade,
	}));
}
