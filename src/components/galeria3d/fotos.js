/*
 * Imagens da galeria 3D. Os arquivos ficam em public/galeria/.
 * Enquanto não existirem, a galeria mostra a legenda no lugar da foto.
 */
export const FOTOS = [
	{
		id: 'entrada',
		src: '/galeria/entrada-caverna.jpg',
		alt: 'Entrada de uma caverna vista do interior, com luz natural ao fundo',
		legenda: 'Entrada da caverna',
		categoria: 'Entrada',
	},
	{
		id: 'formacoes',
		src: '/galeria/formacoes-calcario.jpg',
		alt: 'Formações de calcário, como estalactites e estalagmites',
		legenda: 'Formações de calcário',
		categoria: 'Formações',
	},
	{
		id: 'agua',
		src: '/galeria/agua-subterranea.jpg',
		alt: 'Curso de água subterrânea dentro de uma caverna',
		legenda: 'Água subterrânea',
		categoria: 'Água',
	},
	{
		id: 'fauna',
		src: '/galeria/fauna-cavernicola.jpg',
		alt: 'Animal típico de ambiente cavernícola',
		legenda: 'Fauna cavernícola',
		categoria: 'Fauna',
	},
];

export const AVISO_GALERIA = 'Imagens ilustrativas, não registros de expedições do EGRIC.';
