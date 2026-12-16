import { describe, expect, it } from 'vitest';
import { fotoDeImagem, fotoDeRegistro } from '../lib/fotos';

describe('normalização de fotos', () => {
	it('fotoDeRegistro mapeia todos os campos de content/diario', () => {
		const registro = {
			cena: 'santana-1981',
			titulo: 'Santana em 1981',
			ano: 1981,
			descricao: 'Exploradores na entrada da caverna.',
			credito: 'Publicação do EGRIC',
			foto: '/campo/santana-1981.webp',
			fonte: 'https://www.instagram.com/p/BwR_SVvDfzv/',
		};

		expect(fotoDeRegistro(registro)).toEqual({
			chave: 'santana-1981',
			src: '/campo/santana-1981.webp',
			alt: 'Exploradores na entrada da caverna.',
			titulo: 'Santana em 1981',
			detalhe: 1981,
			descricao: 'Exploradores na entrada da caverna.',
			credito: 'Publicação do EGRIC',
			fonte: 'https://www.instagram.com/p/BwR_SVvDfzv/',
		});
	});

	it('fotoDeImagem usa alt como titulo padrão e preserva opcionais ausentes como undefined', () => {
		const imagem = {
			src: '/acervo/exemplo/01.webp',
			alt: 'Equipe na entrada da caverna',
		};

		expect(fotoDeImagem(imagem)).toEqual({
			chave: '/acervo/exemplo/01.webp',
			src: '/acervo/exemplo/01.webp',
			alt: 'Equipe na entrada da caverna',
			titulo: 'Equipe na entrada da caverna',
			detalhe: undefined,
			descricao: undefined,
			credito: undefined,
			fonte: undefined,
		});
	});

	it('fotoDeImagem aceita titulo, detalhe, credito e fonte explícitos', () => {
		const imagem = {
			src: '/acervo/paginas/bio.webp',
			alt: 'Aracnídeo na Caverna Maroaga',
			credito: 'Foto: Carlos Gussoni',
			fonte: 'https://egricunesprc.wordpress.com/',
		};

		expect(fotoDeImagem(imagem, { titulo: 'Bioespeleologia', detalhe: '2011' })).toEqual({
			chave: '/acervo/paginas/bio.webp',
			src: '/acervo/paginas/bio.webp',
			alt: 'Aracnídeo na Caverna Maroaga',
			titulo: 'Bioespeleologia',
			detalhe: '2011',
			descricao: 'Aracnídeo na Caverna Maroaga',
			credito: 'Foto: Carlos Gussoni',
			fonte: 'https://egricunesprc.wordpress.com/',
		});
	});
});
