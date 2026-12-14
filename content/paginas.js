/*
 * Conteúdo das páginas internas do site, separado da marcação.
 * Só dados (sem JSX), para que o mesmo texto sirva a qualquer framework.
 *
 * Regra de ouro: nada aqui pode afirmar um fato sobre o EGRIC que o grupo não tenha
 * publicado. Datas, valores, expedições e nomes de pessoas entram só quando o EGRIC confirmar.
 */

export const contatoEgric = {
	email: 'egric.espeleogrupo@gmail.com',
	telefone: '(19) 98264-1602',
	telefoneLink: '+5519982641602',
	endereco: ['Av. 24 A, 1515 - Bela Vista', 'Rio Claro - SP', 'CEP 13506-900'],
};

export const comissoes = [
	{
		id: 'comissao-cursos',
		nome: 'Comissão de Cursos',
		resumo:
			'Organiza e executa cursos e treinamentos técnicos do grupo, capacitando novos membros e aprimorando os conhecimentos dos espeleólogos.',
		atividades: [
			'Planejamento de cursos',
			'Seleção de instrutores',
			'Organização de material didático',
			'Certificação de participantes',
		],
	},
	{
		id: 'comissao-educacao',
		nome: 'Comissão de Educação',
		resumo:
			'Responsável pelos materiais educativos do EGRIC, como as cartilhas, promovendo a disseminação de conhecimento sobre espeleologia e conservação.',
		atividades: ['Produção de cartilhas', 'Palestras educativas', 'Oficinas em escolas', 'Divulgação científica'],
		link: { href: '/cartilhas', rotulo: 'Ver as cartilhas' },
	},
	{
		id: 'comissao-marketing',
		nome: 'Comissão de Marketing',
		resumo: 'Cuida da comunicação, da identidade visual e da divulgação das atividades do EGRIC nas redes sociais e demais canais.',
		atividades: ['Gestão de redes sociais', 'Design gráfico', 'Fotografia e vídeo', 'Campanhas de divulgação'],
	},
	{
		id: 'comissao-tecnica',
		nome: 'Comissão Técnica Científica',
		resumo:
			'Desenvolve pesquisas, documentação e padronização técnico-científica das atividades espeleológicas do grupo.',
		atividades: [
			'Pesquisa científica',
			'Publicação de artigos',
			'Padronização de metodologias',
			'Banco de dados espeleológicos',
		],
	},
];

export const sobre = {
	eyebrow: 'EGRIC · desde 1979',
	titulo: 'Quem somos',
	lead: 'Uma sociedade civil sem fins lucrativos de Rio Claro, em São Paulo, dedicada a conhecer e proteger as cavernas.',
	numeros: [
		{ valor: '05/05/1979', rotulo: 'Data de fundação' },
		{ valor: 'Rio Claro · SP', rotulo: 'Sede do grupo' },
		{ valor: '4', rotulo: 'Comissões de trabalho' },
		{ valor: 'Sem fins lucrativos', rotulo: 'Sociedade civil' },
	],
	historia: [
		'O Espeleo Grupo Rio Claro (EGRIC) é uma sociedade civil sem fins lucrativos, fundada no dia 05 de maio de 1979. Tem por fins o reconhecimento, a pesquisa e a exploração científica das cavidades naturais, bem como a preservação da natureza e do meio ambiente.',
		'Sediado em Rio Claro - SP, o grupo reúne entusiastas e profissionais comprometidos com a espeleologia brasileira.',
	],
	pilares: [
		{
			titulo: 'Reconhecimento',
			texto: 'Conhecer as cavidades naturais: saber onde estão, como são e o que guardam.',
		},
		{
			titulo: 'Pesquisa',
			texto: 'Estudar as cavernas com método, documentando o que é observado para que o conhecimento fique.',
		},
		{
			titulo: 'Exploração científica',
			texto: 'Explorar com propósito: cada expedição serve ao estudo e à documentação do ambiente subterrâneo.',
		},
		{
			titulo: 'Preservação',
			texto: 'Proteger a natureza e o meio ambiente, a começar pelas próprias cavernas visitadas.',
		},
	],
};

export const espeleologia = {
	eyebrow: 'Ciência',
	titulo: 'Espeleologia',
	lead: 'A ciência que estuda as cavernas e demais cavidades naturais subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora.',
	areas: [
		{ titulo: 'Formação', texto: 'Como e por que uma caverna se abre na rocha ao longo do tempo.' },
		{ titulo: 'Composição', texto: 'De que rochas e minerais a caverna é feita e o que se deposita dentro dela.' },
		{ titulo: 'Morfologia', texto: 'A forma dos salões, galerias, condutos e abismos.' },
		{ titulo: 'Hidrologia', texto: 'O caminho da água que entra, atravessa e sai da caverna.' },
		{ titulo: 'Fauna', texto: 'Os animais que vivem, abrigam-se ou passam pelo ambiente subterrâneo.' },
		{ titulo: 'Flora', texto: 'Os vegetais e microrganismos que ocupam a entrada e o interior das cavidades.' },
	],
	glossario: [
		{
			termo: 'Cavidade natural subterrânea',
			definicao:
				'Espaço subterrâneo que uma pessoa consegue penetrar, formado naturalmente. É o que se conhece popularmente por caverna, gruta, lapa, toca ou abismo.',
		},
		{
			termo: 'Espeleogênese',
			definicao: 'O processo de formação das cavernas, em que água, rocha e tempo trabalham juntos.',
		},
		{
			termo: 'Carste',
			definicao:
				'Tipo de relevo modelado pela dissolução de rochas solúveis, como o calcário. É onde se formam muitas das cavernas conhecidas.',
		},
		{
			termo: 'Espeleotemas',
			definicao: 'Depósitos minerais que crescem dentro das cavernas, como estalactites e estalagmites.',
		},
		{
			termo: 'Troglóbios',
			definicao: 'Animais restritos ao ambiente subterrâneo, adaptados a viver sem luz.',
		},
	],
	conservacao: {
		titulo: 'Cavernas são frágeis e de todos',
		texto: [
			'Uma caverna leva muito tempo para se formar e pode ser danificada em um instante. Um espeleotema quebrado não se recompõe na escala de uma vida, e a fauna subterrânea depende de um ambiente que quase não muda.',
			'No Brasil, as cavidades naturais subterrâneas são bens da União, segundo a Constituição Federal. Visitar com cuidado e informação é parte de explorar bem.',
		],
		principios: [
			'Leve apenas fotografias e deixe apenas pegadas, nas trilhas já marcadas.',
			'Não toque nos espeleotemas: a oleosidade da pele interrompe o crescimento.',
			'Leve de volta todo o lixo, inclusive o orgânico.',
			'Não retire nem desloque rochas, fósseis ou materiais arqueológicos.',
			'Respeite os animais: não capture nem perturbe a fauna.',
		],
	},
};

export const cursos = {
	eyebrow: 'Formação',
	titulo: 'Cursos',
	lead: 'Capacitação em espeleologia para quem está começando e para quem quer mapear. Atividades teóricas e práticas em cavernas da região.',
	lista: [
		{
			id: 'curso-introducao',
			etapa: 'Primeiros passos',
			nome: 'Curso de Introdução à Espeleologia',
			resumo:
				'Aprenda os fundamentos da exploração de cavernas, incluindo técnicas básicas, equipamentos essenciais e princípios de segurança e conservação.',
			conteudo: [
				'Formação de cavernas',
				'Técnicas verticais básicas',
				'Uso de equipamentos',
				'Princípios de mínimo impacto',
			],
		},
		{
			id: 'curso-topografia',
			etapa: 'Mapeamento',
			nome: 'Curso de Topografia de Cavernas',
			resumo:
				'Domine as técnicas de mapeamento e documentação espeleológica, utilizando métodos tradicionais e modernos.',
			conteudo: [
				'Instrumentos topográficos',
				'Técnicas de medição',
				'Desenho de plantas e perfis',
				'Processamento de dados',
			],
		},
	],
	comoFunciona: [
		{ titulo: 'Instrutores experientes', texto: 'Os cursos do EGRIC são ministrados por instrutores experientes do grupo.' },
		{ titulo: 'Teoria e prática', texto: 'Cada curso combina atividades teóricas com práticas em cavernas da região.' },
		{
			titulo: 'Datas, inscrições e valores',
			texto: 'São confirmados diretamente com o grupo, pelas redes sociais ou pelo e-mail.',
		},
	],
};

export const comissoesPagina = {
	eyebrow: 'Por dentro do EGRIC',
	titulo: 'Comissões',
	lead: 'Quatro frentes de trabalho organizam o grupo, da formação de novos espeleólogos à documentação científica.',
	participe: {
		titulo: 'Faça parte',
		texto: 'Interessado em participar de alguma comissão? Fale com a gente. Buscamos pessoas comprometidas e apaixonadas pela espeleologia.',
	},
};

/*
 * Galeria. As imagens atuais são ilustrações geradas por IA, e a página diz isso com todas as letras.
 * Quando o grupo tiver fotos reais, é só trocar o arquivo em public/galeria, mudar tipo para 'foto'
 * e ajustar o título e a legenda.
 */
export const galeria = {
	eyebrow: 'Galeria',
	titulo: 'O mundo lá embaixo',
	lead: 'Imagens do universo das cavernas.',
	aviso:
		'As imagens abaixo são ilustrações geradas por inteligência artificial e não são fotos dos locais citados. As fotografias reais das expedições do EGRIC entram aqui conforme forem organizadas.',
	itens: [
		{ arquivo: 'hero-caverna.jpg', titulo: 'Entrada de caverna', largura: 1600, altura: 1024, tipo: 'ilustracao' },
		{ arquivo: 'petar.jpg', titulo: 'Tema: PETAR', largura: 1600, altura: 1600, tipo: 'ilustracao' },
		{ arquivo: 'intervales.jpg', titulo: 'Tema: Intervales', largura: 1600, altura: 1600, tipo: 'ilustracao' },
		{ arquivo: 'abismo-do-suino.jpg', titulo: 'Tema: Abismo do Suíno', largura: 1600, altura: 1600, tipo: 'ilustracao' },
		{ arquivo: 'projeto-arapongas.jpg', titulo: 'Tema: Projeto Arapongas', largura: 1600, altura: 1600, tipo: 'ilustracao' },
		{ arquivo: 'espeleomergulho.jpg', titulo: 'Tema: espeleomergulho', largura: 1600, altura: 1600, tipo: 'ilustracao' },
		{ arquivo: 'curso-introducao.jpg', titulo: 'Tema: curso de introdução', largura: 1600, altura: 1600, tipo: 'ilustracao' },
	],
};
