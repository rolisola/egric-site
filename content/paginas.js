/*
 * Textos das páginas internas. Ficam fora dos componentes para facilitar a portabilidade
 * (Next.js, Angular, Astro) e a revisão de conteúdo sem mexer em JSX.
 */

export const EMAIL = 'egric.espeleogrupo@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/egric_sp/';

export const SOBRE = {
	cabecalho: {
		eyebrow: 'O grupo',
		titulo: 'Sobre o EGRIC',
		lead: 'Espeleo Grupo Rio Claro: uma sociedade civil, sem fins lucrativos, dedicada às cavidades naturais desde 1979.',
	},
	historia: {
		titulo: 'Nossa história',
		paragrafos: [
			'O Espeleo Grupo Rio Claro foi fundado em 5 de maio de 1979. Desde o início, tem por fins o reconhecimento, a pesquisa e a exploração científica das cavidades naturais.',
			'Além da exploração, o grupo dedica-se à preservação da natureza e do meio ambiente, e cuida do patrimônio espeleológico que encontra em campo.',
		],
	},
	objetivos: {
		titulo: 'Para que existimos',
		itens: [
			'Reconhecer e mapear cavidades naturais',
			'Pesquisar a formação, a fauna e a flora das cavernas',
			'Conservar o patrimônio espeleológico',
			'Formar novos espeleólogos com cursos e treinamentos',
		],
	},
	rede: {
		titulo: 'Filiação e rede',
		paragrafos: [
			'Somos filiados à Sociedade Brasileira de Espeleologia (SBE) e trabalhamos em rede com outros grupos de espeleologia, como SBAE, EPA e Espeleo Mergulho Voluntário (EMV).',
			'Essa rede sustenta expedições, intercâmbios técnicos e a defesa das cavernas brasileiras.',
		],
	},
	encontros: {
		titulo: 'Onde nos encontrar',
		paragrafos: [
			'Reunimo-nos na UNESP, campus Rio Claro, sala 6 do Bloco GII (IGCE). As reuniões são abertas e acontecem às quartas-feiras, às 18h.',
		],
	},
};

export const ESPELEOLOGIA = {
	cabecalho: {
		eyebrow: 'Ciência',
		titulo: 'Espeleologia',
		lead: 'A ciência que estuda as cavernas e outras cavidades naturais subterrâneas: como se formam, do que são feitas e quem vive nelas.',
	},
	definicao:
		'A espeleologia estuda as cavidades naturais subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora. Une geologia, biologia e topografia às técnicas de progressão em verticais e na água.',
	frentes: [
		{ titulo: 'Pesquisa', texto: 'Estudo da formação das cavernas, da geologia, da hidrologia e da vida que as habita.' },
		{ titulo: 'Exploração', texto: 'Prospecção de novas cavidades, com técnicas verticais, travessias e espeleomergulho, sempre com planejamento e segurança.' },
		{ titulo: 'Topografia', texto: 'Mapeamento das cavernas com instrumentos de medição, transformando o percurso em plantas e perfis.' },
		{ titulo: 'Conservação', texto: 'Proteção de um patrimônio frágil e insubstituível, com práticas de mínimo impacto.' },
	],
	glossario: {
		titulo: 'Pequeno glossário',
		itens: [
			{ termo: 'Caverna', definicao: 'Cavidade natural subterrânea, com dimensões suficientes para uma pessoa entrar.' },
			{ termo: 'Espeleogênese', definicao: 'Processo de formação de uma caverna, da água e da rocha ao longo do tempo.' },
			{ termo: 'Espeleomergulho', definicao: 'Exploração de cavernas alagadas, com técnicas de mergulho.' },
			{ termo: 'Progressão vertical', definicao: 'Descida e subida de poços e abismos com cordas e equipamentos específicos.' },
			{ termo: 'Prospecção', definicao: 'Busca sistemática de novas cavidades em uma região.' },
			{
				termo: 'Carste',
				definicao: 'Tipo de relevo modelado pela dissolução de rochas solúveis, como o calcário. É onde se formam muitas das cavernas conhecidas.',
			},
			{ termo: 'Espeleotemas', definicao: 'Depósitos minerais que crescem dentro das cavernas, como estalactites e estalagmites.' },
			{ termo: 'Troglóbios', definicao: 'Animais restritos ao ambiente subterrâneo, adaptados a viver sem luz.' },
		],
	},
	chamada: {
		titulo: 'Quer aprender na prática?',
		texto: 'Os cursos do EGRIC apresentam a espeleologia com aulas teóricas e atividades em cavernas da região.',
		rotulo: 'Ver os cursos',
		to: '/cursos',
	},
};

export const CURSOS = {
	cabecalho: {
		eyebrow: 'Formação',
		titulo: 'Cursos',
		lead: 'Capacitação em espeleologia para quem está começando e para quem quer aprofundar a técnica de campo.',
	},
	lista: [
		{
			id: 'curso-introducao',
			titulo: 'Curso de Introdução à Espeleologia',
			descricao: 'Os fundamentos da exploração de cavernas: técnicas básicas, equipamentos essenciais e princípios de segurança e conservação.',
			publico: 'Para iniciantes e para quem ainda não fez o CI.',
			conteudo: ['Formação de cavernas', 'Técnicas verticais básicas', 'Uso de equipamentos', 'Princípios de mínimo impacto'],
		},
		{
			id: 'curso-topografia',
			titulo: 'Curso de Topografia de Cavernas',
			descricao: 'Mapeamento e documentação espeleológica com métodos tradicionais e modernos.',
			publico: 'Para membros que já estão no grupo há algum tempo.',
			conteudo: ['Instrumentos topográficos', 'Técnicas de medição', 'Desenho de plantas e perfis', 'Processamento de dados'],
		},
	],
	comoFunciona: {
		titulo: 'Como funciona',
		paragrafos: [
			'Os cursos são voltados principalmente a membros do grupo, e a introdução é para iniciantes e para quem ainda não fez o CI.',
			'Os cursos combinam aulas teóricas e atividades práticas em cavernas da região, ministradas por instrutores com experiência de campo.',
			`Datas, valores e inscrições são divulgados nos canais do grupo. Para tirar dúvidas, escreva para ${EMAIL}.`,
		],
	},
};

export const CARTILHAS = {
	cabecalho: {
		eyebrow: 'Educação',
		titulo: 'Cartilhas educativas',
		lead: 'Materiais produzidos pela Comissão de Educação do EGRIC, com foco em segurança, equipamentos, conservação e orientação a iniciantes.',
	},
	lista: [
		{
			id: 'oqcaverna',
			titulo: 'O que é caverna?',
			descricao: 'Será que cavernas realmente são assustadoras? Descubra cientificamente o que são, o que as forma e quais ecossistemas abrigam.',
			pdf: '/cartilhas/Cartilha1_O_que_e_caverna.pdf',
		},
		{
			id: 'oqespeleologia',
			titulo: 'O que é espeleologia?',
			descricao: 'Conheça a ciência que transforma curiosidade em expedições seguras, da pré-história aos dias de hoje.',
			pdf: '/cartilhas/Cartilha2_O_que_e_espeleologia.pdf',
		},
		{
			id: 'oqespeleogenese',
			titulo: 'O que é espeleogênese?',
			descricao: 'Entenda, passo a passo, como água, rocha e tempo esculpem salões gigantescos e como reconhecer uma caverna ainda em formação.',
			pdf: '/cartilhas/Cartilha3_O_que_e_espeleogenese.pdf',
		},
	],
	nota: `Se um arquivo não abrir, avise pelo e-mail ${EMAIL}.`,
};

export const GALERIA = {
	cabecalho: {
		eyebrow: 'Expedições',
		titulo: 'Galeria',
		lead: 'Registros de campo do grupo. As fotos entram aos poucos; enquanto isso, cada registro traz uma ilustração provisória.',
	},
	nota: 'As fotos completas e as novidades de cada expedição estão no Instagram.',
};

export const COMISSOES = {
	cabecalho: {
		eyebrow: 'Organização',
		titulo: 'Comissões',
		lead: 'O EGRIC se organiza em comissões e grupos de trabalho. Cada uma cuida de uma frente do grupo.',
	},
	lista: [
		{
			id: 'comissao-cursos',
			titulo: 'Comissão de Cursos',
			descricao: 'Organiza e executa cursos e treinamentos técnicos, capacitando novos membros e aprimorando o conhecimento de quem já está no grupo.',
			atividades: 'Planejamento de cursos, seleção de instrutores, material didático e certificação de participantes.',
		},
		{
			id: 'comissao-educacao',
			titulo: 'Comissão de Educação',
			descricao: 'Responsável pelos materiais educativos do grupo, como as cartilhas, e pela divulgação do conhecimento sobre espeleologia e conservação.',
			atividades: 'Produção de cartilhas, palestras, oficinas em escolas e divulgação científica.',
			link: { to: '/cartilhas', rotulo: 'Ver as cartilhas' },
		},
		{
			id: 'comissao-marketing',
			titulo: 'Comissão de Marketing',
			descricao: 'Cuida da comunicação, da identidade visual e da divulgação das atividades nas redes sociais e em outros canais.',
			atividades: 'Gestão de redes sociais, design gráfico, fotografia e vídeo, campanhas de divulgação.',
		},
		{
			id: 'comissao-tecnica',
			titulo: 'Comissão Técnica Científica',
			descricao: 'Desenvolve pesquisas, documentação e padronização técnico-científica das atividades espeleológicas do grupo.',
			atividades: 'Pesquisa científica, publicação de artigos, padronização de metodologias, banco de dados espeleológicos.',
		},
	],
	chamada: {
		titulo: 'Faça parte',
		texto: 'Interessado em participar de alguma comissão? Venha a uma reunião aberta ou escreva para o grupo. Buscamos pessoas comprometidas com a espeleologia.',
		rotulo: 'Como participar',
		to: '/#participe',
	},
};
