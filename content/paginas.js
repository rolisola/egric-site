/*
 * Textos das páginas internas. Ficam fora dos componentes para facilitar a portabilidade
 * (Next.js, Angular, Astro) e a revisão de conteúdo sem mexer em JSX.
 */

export const EMAIL = 'egric.espeleogrupo@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/egric_sp/';

export const SOBRE = {
	cabecalho: {
		eyebrow: 'O grupo',
		imagem: 'sala-intervales',
		titulo: 'Sobre o EGRIC',
		lead: 'O Espeleo Grupo Rio Claro é uma sociedade civil sem fins lucrativos dedicada ao estudo e à proteção das cavernas desde 1979.',
	},
	historia: {
		titulo: 'Nossa história',
		paragrafos: [
			'O Espeleo Grupo Rio Claro foi fundado em 5 de maio de 1979. Desde o início, tem por fins o reconhecimento, a pesquisa e a exploração científica das cavidades naturais, bem como a preservação da natureza e do meio ambiente.',
			'Um dos registros mais antigos que compartilhamos mostra exploradores na entrada da Caverna Santana em 1981, dois anos depois da fundação do EGRIC.',
			'Em 2014, o grupo celebrou 35 anos de atuação com palestras e saídas técnicas na XI SemEAr — visitando a Toca do Paredão e a Gruta do Fazendão, em Itirapina — e com oficina de topografia de cavernas na 44ª SEGESP.',
			'Em 2019, celebramos quatro décadas de atividade com a 1ª Jornada de Espeleologia. Naquele ano, também estivemos no 35º Congresso Brasileiro de Espeleologia, em Bonito, MS.',
		],
		fonteExterna: {
			texto: 'O marco de 40 anos de exploração subterrânea e os dados institucionais da gestão de 2020 também foram registrados em perfil publicado pelo portal Beautiful Brazil.',
			rotulo: 'Beautiful Brazil — EGRIC (acesso em jun/2020)',
			url: 'https://beautifulbrazil.blog.br/egric-espeleo-grupo-rio-claro/',
		},
	},
	objetivos: {
		titulo: 'Para que existimos',
		itens: [
			'Reconhecer e mapear cavidades naturais',
			'Pesquisar a formação, a fauna e a flora das cavernas',
			'Conservar o patrimônio espeleológico e o meio ambiente',
			'Formar novos espeleólogos com cursos e treinamentos',
		],
	},
	rede: {
		titulo: 'Filiação e rede',
		paragrafos: [
			'Somos filiados à Sociedade Brasileira de Espeleologia (SBE) e trabalhamos em rede com outros grupos de espeleologia, como SBAE, EPA e Espeleo Mergulho Voluntário (EMV), além de parcerias históricas com GGEO (USP), GEUEC (UNICAMP), EGJ, Mocó Espeleogrupo e CEUMI (Uruguai).',
			'Em 2026, essa colaboração nos levou aos poços azuis de Iraquara, na Bahia, e às galerias submersas de Pains, em Minas Gerais. No Vale do Ribeira, iniciamos os trabalhos do Projeto Arapongas, primeiro colocado no edital Ampliando Rotas 2.',
		],
	},
	encontros: {
		titulo: 'Onde nos encontrar',
		paragrafos: [
			'Reunimo-nos na UNESP, campus Rio Claro, em alguma sala do IB (Instituto de Biociências). A sala não é fixa, então confira a divulgação antes de cada encontro. As reuniões são abertas a qualquer interessado e acontecem quinzenalmente.',
			'Após conhecer o grupo e se adaptar às atividades, quem desejar se associar pode preencher a ficha de inscrição com a tesouraria.',
		],
	},
	historico: {
		titulo: 'Registros históricos (reuniões e diretorias)',
		reunioesAntigas: 'Em registros de 2011 a 2016 no antigo blog do grupo, as reuniões semanais ocorriam às quintas-feiras, às 18h, na sala 1 do bloco didático G1 da UNESP Rio Claro, com convocação pela lista de e-mail (egric@googlegroups.com) e cartazes pelo campus.',
		diretoriaAtual: {
			gestao: 'Diretoria atual (gestão 2026)',
			eleicao: 'Eleita em novembro de 2025, com membros de diferentes cursos da UNESP Rio Claro.',
			fonte: 'https://www.instagram.com/p/DTqpItZkbA9/',
			membros: [
				'Presidente: Matheus França (Geografia)',
				'Vice-presidente: Giulio Dolder (Biologia)',
				'Secretária: Lais Roschi (Geologia)',
				'Vice-secretária: Esther de Vasconcellos (Ecologia)',
				'Tesoureiro: Kauan Ferraz (Geologia)',
				'Vice-tesoureiro: João Pedro Neves (Geografia)',
				'Diretores de Patrimônio: João Victor Bontempo (Biologia) e Daniel Hideki (Biologia)',
			],
		},
		diretorias: [
			{
				gestao: 'Gestão 2016 (site oficial antigo)',
				membros: [
					'Diretor Presidente: Leonardo Garcia Rodrigues',
					'Vice-presidente: Gabriel Leite',
					'Secretária Geral: Mariana Ikeda Miura',
					'Tesouraria: Juliana Martuscelli Machado',
					'Diretor de Relações Públicas: Raphael Parra',
					'Diretor de Patrimônio: Caio Saad',
				],
			},
			{
				gestao: 'Gestão 2020 (registro via Beautiful Brazil, acesso em 18/06/2020)',
				fonte: 'https://beautifulbrazil.blog.br/egric-espeleo-grupo-rio-claro/',
				membros: [
					'Diretora Presidente: Elizandra Goldoni Gomig',
					'Vice-presidente: Higor Lourenzoni Bonzanini',
					'Secretárias Gerais: Thais Pereira de Medeiros e Fernanda Braido',
					'Tesouraria: Ian Meireles da Cunha',
					'Diretor de Relações Públicas: Rafael Fonseca Ferreira',
					'Diretores de Patrimônio: Felipe Janeiro Bonfá e Kenny Lee',
				],
			},
		],
	},
};

export const ESPELEOLOGIA = {
	cabecalho: {
		eyebrow: 'Ciência',
		imagem: 'estalactites-santana',
		titulo: 'Espeleologia',
		lead: 'A ciência que estuda as cavernas e outras cavidades naturais subterrâneas: como se formam, do que são feitas e quem vive nelas.',
	},
	definicao:
		'A espeleologia estuda as cavidades naturais subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora. Une geologia, geografia, arqueologia, paleontologia, biologia e topografia às técnicas de progressão em verticais e na água.',
	potencialBrasil:
		'O Brasil reúne grande potencial espeleológico: em levantamento de 2011 do antigo blog do EGRIC, a Sociedade Brasileira de Espeleologia (SBE) registrava 5.404 cavidades naturais cadastradas — número que cresce continuamente conforme novas áreas cársticas e não carbonáticas são prospectadas.',
	frentes: [
		{ titulo: 'Pesquisa', foto: 'opiliao', texto: 'Estudo da formação das cavernas, da geologia, da hidrologia e da vida que as habita.' },
		{ titulo: 'Exploração', foto: 'caverna-do-diabo', texto: 'Prospecção de novas cavidades, com técnicas verticais, travessias e espeleomergulho, sempre com planejamento e segurança.' },
		{ titulo: 'Topografia', foto: 'aula-de-topografia', texto: 'Mapeamento das cavernas com instrumentos de medição, transformando o percurso em plantas e perfis.' },
		{ titulo: 'Conservação', foto: 'represas', texto: 'Proteção de um patrimônio frágil e insubstituível, com práticas de mínimo impacto.' },
	],
	historia: {
		titulo: 'História da espeleologia',
		paragrafos: [
			'A relação humana com as cavernas vem da pré-história: os registros mais antigos datam de cerca de 450 mil anos na Gruta Arago, em Tautavel (França), e pinturas rupestres surgem entre 350.000 a.C. e 10.000 a.C. Após as eras glaciais, as cavidades passaram a servir de abrigo, armazém, local de culto ou túmulo.',
			'Na Idade Média, muitas cavernas foram cercadas por estigma e medo. A partir da segunda metade do século XIX, voltaram a ser exploradas — inclusive pela busca de salitre para pólvora —, mas foi no início do século XX que a investigação sistemática se consolidou como ciência, impulsionada pela paleontologia e pelos trabalhos do francês Édouard-Alfred Martel, reconhecido como o "pai da espeleologia".',
			'No Brasil, o naturalista dinamarquês Peter Wilhelm Lund abriu caminho para a espeleologia científica em 1835, ao explorar, descrever e mapear cavernas na região de Lagoa Santa e Curvelo, em Minas Gerais.',
		],
	},
	bioespeleologia: {
		titulo: 'Bioespeleologia',
		autoria: 'Gabriela de Almeida Locher — Departamento de Zoologia, UNESP, Rio Claro, SP',
		paragrafos: [
			'A bioespeleologia estuda os organismos subterrâneos, tanto os que vivem restritos às cavernas quanto os que passam nelas parte do ciclo de vida. Pelo Sistema de Schinner-Racovitza, a fauna cavernícola é classificada em trogloxenos (usam a caverna, mas dependem do meio externo para completar o ciclo), troglófilos (mantêm populações dentro e fora) e troglóbios (restritos ao ambiente subterrâneo, frequentemente com especializações evolutivas).',
			'A biomassa cavernícola costuma ser reduzida e dominada por invertebrados — como aranhas (Plato, Loxosceles, Ctenus), opiliões, pseudoescorpiões, ácaros, grilos (Endecous, Eidmanacris), coleópteros, dípteros e diplópodes, além de amblipígios e crustáceos como Aegla. A conservação dessas espécies exige proteger não apenas a cavidade, mas também seu entorno e as drenagens a montante.',
		],
		imagens: [
			{ src: '/acervo/paginas/bioespeleologia_01_bio-3.webp', alt: 'Aracnídeo da ordem Amblypygi na Caverna Maroaga, em Presidente Figueiredo, AM', credito: 'Foto: Carlos Gussoni' },
			{ src: '/acervo/paginas/bioespeleologia_02_bio-41.webp', alt: 'Grilo cavernícola registrado na Caverna Maroaga, em Presidente Figueiredo, AM', credito: 'Foto: Carlos Gussoni' },
			{ src: '/acervo/paginas/bioespeleologia_03_bio-21.webp', alt: 'Pseudoescorpião fotografado na Gruta Boca de Sapo, em Itirapina, SP', credito: 'Foto: Carlos Gussoni' },
			{ src: '/acervo/paginas/bioespeleologia_04_bio-11.webp', alt: 'Aranha do gênero Loxosceles na Gruta Boca de Sapo, em Itirapina, SP', credito: 'Foto: Carlos Gussoni' },
		],
	},
	topografia: {
		titulo: 'Topografia e mapeamento',
		paragrafos: [
			'Mapear uma caverna é um dos primeiros passos da exploração segura: o mapa orienta a equipe em galerias labirínticas, serve de base para levantamentos geológicos, biológicos e arqueológicos, apoia o georreferenciamento e fundamenta o cadastramento para proteção ambiental.',
			'Em campo, o EGRIC utiliza trena (convencional ou a laser), bússola (como Sunton ou Brunton) para medir azimutes horizontais, clinômetro para ângulos verticais e prumos idênticos para nivelar a altura das medições entre bases topográficas.',
			'A equipe costuma atuar em quatro funções: Explorador (abre caminho e escolhe os pontos de base), Ponta de Trena (mede distâncias e distância às paredes), Instrumentista (lê bússola e clinômetro) e Croquista (anota e confere os dados cantados e desenha o esboço em escala). No escritório, as medidas passam por correções e digitalização.',
		],
	},
	cavernas: {
		titulo: 'Cavernas do Brasil e do mundo',
		paragrafos: [
			'Segundo Ford e Williams (2007), rochas cársticas solúveis (como calcário e dolomito) cobrem cerca de 20% da superfície terrestre. No Brasil, Karmann (1994) estimou entre 425.000 e 595.000 km² de rochas carbonáticas distribuídas principalmente nas províncias do Vale do Ribeira (Grupo Açungui), Bambuí (a maior), Una e Serra da Bodoquena (Grupo Corumbá).',
			'Em levantamento histórico de 2011 com base no cadastro da SBE, Minas Gerais liderava em número de cavernas registradas (1.846 cavidades, ~34%), seguido por Goiás (712, ~13%), São Paulo (650, ~12%, destaque para cavernas verticais) e Bahia (mais de 600, ~11,5%, onde estão as maiores extensões médias, como a Toca da Boa Vista, com 107.000 m, e a Toca da Barriguda, com 33.000 m).',
			'Entre os grandes marcos citados no acervo estão o Abismo Guy Collet (670,6 m de desnível, Amazonas, descoberto em 2006), a Caverna Hang Son Doong (Vietnã, descoberta em 2009) e a Caverna de Lascaux (França), além da atuação institucional de entidades como SBE, CECAV/ICMBio e UIS (Union Internationale de Spéléologie).',
		],
		imagens: [
			{ src: '/acervo/paginas/cavernas-do-brasil_01_toca-da-boa-vista.webp', alt: 'Interior da Toca da Boa Vista, na Bahia, maior caverna brasileira em extensão mapeada', credito: 'Foto: Adriano Gambarini' },
			{ src: '/acervo/paginas/cavernas-do-mundo_01_franc3a7a.webp', alt: 'Pinturas rupestres na Caverna de Lascaux, na França', credito: 'Acervo EGRIC' },
			{ src: '/acervo/paginas/cavernas-do-mundo_02_amazon1.webp', alt: 'Abismo Guy Collet, no Amazonas, maior abismo do Brasil e da América do Sul', credito: 'Acervo EGRIC' },
			{ src: '/acervo/paginas/cavernas-do-mundo_03_vietnam.webp', alt: 'Galeria da Caverna Hang Son Doong, no Vietnã, descoberta em 2009', credito: 'Acervo EGRIC' },
		],
	},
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
			{ termo: 'Troglófilos', definicao: 'Organismos com populações tanto dentro quanto fora das cavernas, podendo completar seu ciclo em qualquer um dos meios.' },
			{ termo: 'Trogloxenos', definicao: 'Animais que utilizam cavernas em parte de suas atividades, mas precisam retornar ao meio externo para completar o ciclo de vida.' },
			{ termo: 'Azimute', definicao: 'Ângulo horizontal medido com bússola em relação ao norte para orientar a linha topográfica da caverna.' },
			{ termo: 'Clinômetro', definicao: 'Instrumento usado na topografia subterrânea para medir ângulos verticais e desníveis entre bases.' },
			{ termo: 'Croquista', definicao: 'Integrante da equipe de topografia que registra os dados cantados e desenha o esboço da caverna em escala.' },
			{ termo: 'SBE / CECAV / UIS', definicao: 'Respectivamente: Sociedade Brasileira de Espeleologia, Centro Nacional de Pesquisa e Conservação de Cavernas e Union Internationale de Spéléologie.' },
		],
	},
	linksUteis: {
		titulo: 'Links úteis sobre espeleologia',
		descricao: 'Instituições, portais e periódicos nacionais e internacionais reunidos pelo EGRIC:',
		itens: [
			{ nome: 'Sociedade Brasileira de Espeleologia (SBE)', url: 'http://www.cavernas.org.br/' },
			{ nome: 'Centro Nacional de Pesquisa e Conservação de Cavernas (CECAV/ICMBio)', url: 'http://www4.icmbio.gov.br/cecav/' },
			{ nome: 'PETAR Online', url: 'http://www.petaronline.com.br/' },
			{ nome: 'Federación Espeleológica de América Latina y del Caribe (F.E.A.L.C.)', url: 'http://www.fealc.org/' },
			{ nome: 'Centro Espeleológico del Uruguay Mario Isola (CEUMI)', url: 'http://www.redcamelot.com/ceumi_uruguay/index.html' },
			{ nome: 'Società Speleologica Italiana', url: 'http://www.ssi.speleo.it/' },
			{ nome: 'Karst Information Portal', url: 'http://www.karstportal.org/' },
			{ nome: 'Speleogenesis Journal', url: 'http://www.speleogenesis.info/index.php' },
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
		imagem: 'curso-2023',
		titulo: 'Cursos',
		lead: 'Capacitação em espeleologia para quem está começando e para quem quer aprofundar a técnica de campo.',
	},
	lista: [
		{
			id: 'curso-introducao',
			foto: 'curso-2025',
			titulo: 'Curso de Introdução à Espeleologia',
			descricao: 'Os fundamentos da exploração de cavernas: técnicas básicas, equipamentos essenciais e princípios de segurança e conservação.',
			publico: 'Para iniciantes e para quem ainda não fez o CI.',
			conteudo: ['Formação de cavernas', 'Biologia subterrânea', 'Técnicas verticais básicas', 'Uso de equipamentos', 'Princípios de mínimo impacto'],
		},
		{
			id: 'curso-topografia',
			foto: 'ipeuna-topografia',
			titulo: 'Curso de Topografia de Cavernas',
			descricao: 'Mapeamento e documentação espeleológica com métodos tradicionais e modernos, incluindo etapa prática em campo e digitalização do mapa.',
			publico: 'Para membros que já estão no grupo há algum tempo.',
			conteudo: ['Instrumentos topográficos', 'Técnicas de medição', 'Desenho de plantas e perfis', 'Processamento e digitalização de dados'],
		},
		{
			id: 'curso-vertical',
			foto: 'espeleorresgate',
			titulo: 'Curso de Introdução às Técnicas Verticais',
			descricao: 'Capacitação em progressão vertical com carga horária prática intensiva no ginásio da UNESP e batismo em campo (como a Ponte do Esqueleto em Rio Claro e cavernas verticais).',
			publico: 'Para integrantes que desejam atuar em abismos e cavidades verticais.',
			conteudo: ['Nós e ancoragens', 'Subida e descida em corda', 'Derivação e fracionamento', 'Pula-nós e segurança em vertical'],
		},
	],
	historico: {
		titulo: 'Edições no acervo histórico',
		itens: [
			{
				titulo: 'Curso de Introdução às Técnicas Verticais e Batismo na Ponte do Esqueleto (2015)',
				detalhe: '2h de teoria e 18h de prática no Ginásio da UNESP com 16 participantes e instrutores Vanderlei Farias, Gabriel Leite e Raphael Parra; descida de ~40 m na Ponte do Esqueleto e previsão de batismo no Buraco da Odete (Altinópolis).',
				slug: 'curso-de-introducao-as-tecnicas-verticais',
			},
			{
				titulo: 'Treinamento intensivo de Técnicas Verticais (2014)',
				detalhe: '14 e 15 de agosto de 2014 no Ginásio da UNESP com 9 membros, trabalhando fracionamento, pula-nós e ancoragem com base na apostila de Leandro Ballarin Vieira (Espeto).',
				slug: 'treinamento-tecnicas-verticais-de-subida-e-descida',
			},
			{
				titulo: 'Curso de Topografia na Caverna do Fazendão (2011)',
				detalhe: 'Turma com 20 inscritos em outubro de 2011, combinando teoria na UNESP, campo na Serra de Itaqueri e digitalização do mapa.',
				slug: 'curso-topografia',
			},
			{
				titulo: 'Curso de Noções Básicas de Espeleologia (2011)',
				detalhe: 'Aulas teóricas na UNESP sobre história, carste, espeleotemas, mapeamento e espeleobiologia, com conclusão prática em campo no PETAR.',
				slug: 'curso-nocoes-basicas-de-espeleo',
			},
			{
				titulo: 'Batismo de Espeleovertical no Abismo do Morcego Gordo (2011)',
				detalhe: 'Saída em abril de 2011 para Apiaí (SP) com o instrutor Fábio ("Rato"), em abismo de 120 m de desnível.',
				slug: 'espeleovertical-em-apiai',
			},
		],
	},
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
		imagem: 'caderno',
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
	nota: `Se precisar de ajuda com os arquivos, escreva para ${EMAIL}.`,
	apostilas: {
		titulo: 'Apostilas do acervo (2015)',
		descricao: 'Materiais introdutórios divulgados pelo EGRIC para novos membros no antigo portal do grupo. Para solicitar uma cópia, entre em contato por e-mail.',
		itens: [
			{
				id: 'apostila-nocoes-basicas',
				titulo: 'Apostila sobre Noções Básicas de Espeleologia',
				capa: '/acervo/paginas/apostilas_01_espeleo-imagem-blog.webp',
				alt: 'Capa da Apostila sobre Noções Básicas de Espeleologia do EGRIC',
			},
			{
				id: 'apostila-topografia-cavernas',
				titulo: 'Apostila sobre Topografia em Cavernas',
				capa: '/acervo/paginas/apostilas_02_topo-imagem-blog.webp',
				alt: 'Capa da Apostila sobre Topografia em Cavernas do EGRIC',
			},
			{
				id: 'apostila-animais-peconhentos',
				titulo: 'Apostila sobre Intoxicação e Animais Peçonhentos',
				capa: '/acervo/paginas/apostilas_03_animais-imagem-blog.webp',
				alt: 'Capa da Apostila sobre Intoxicação e Animais Peçonhentos do EGRIC',
			},
			{
				id: 'apostila-introducao-topografia',
				titulo: 'Apostila sobre Introdução à Topografia de Cavidades',
				capa: '/acervo/paginas/apostilas_04_topo-rubens-imagem-blog.webp',
				alt: 'Capa da Apostila sobre Introdução à Topografia de Cavidades do EGRIC',
			},
		],
	},
};

export const GALERIA = {
	cabecalho: {
		eyebrow: 'Expedições',
		imagem: 'mergulho-pains',
		titulo: 'Galeria',
		lead: 'Da Caverna Santana em 1981 aos mergulhos em Pains, conheça a história do EGRIC nas fotos e nos vídeos de quem foi a campo.',
	},
	videosAcervo: [
		{
			titulo: 'EGRIC TV — Canal no YouTube',
			data: 'Canal oficial',
			perfil: 'EGRIC',
			descricao: 'Vídeos institucionais, expedições e registros de campo do Espeleo Grupo Rio Claro.',
			fonte: 'https://www.youtube.com/@EGRICESPELEOGRUPORIOCLARO',
		},
		{
			titulo: 'Campo conjunto GGEO – EGRIC – GEUEC',
			data: 'Fev 2014',
			perfil: 'YouTube · Acervo',
			descricao: 'Vídeo da saída de integração de 1 e 2 de fevereiro de 2014 entre GGEO (USP), EGRIC (UNESP) e GEUEC (UNICAMP).',
			fonte: 'https://www.youtube.com/watch?v=PtesdD2GLN4',
		},
		{
			titulo: 'Into the Cave of Wonders (Cueva de las Maravillas)',
			data: 'Jan 2014',
			perfil: 'YouTube · Acervo',
			descricao: 'Registro do centenário de visitação turística (1914–2014) da Cueva de las Maravillas, em Aracena, Espanha.',
			fonte: 'https://www.youtube.com/watch?v=a1gT8fXATmM',
		},
	],
	fotosAntigas: {
		titulo: 'Fotos históricas do blog antigo (2011)',
		descricao: 'Registros de campos conjuntos (EGRIC, GEGEO e GEUEC), treinamentos na Serra do Itaqueri e alojamento da CPRM em Apiaí.',
		itens: [
			{ src: '/acervo/paginas/fotos_04_img_5128.webp', alt: 'Equipe iniciando caminhada em saída de campo conjunta EGRIC, GEGEO e GEUEC', credito: 'Foto de Cintia' },
			{ src: '/acervo/paginas/fotos_06_img_5178.webp', alt: 'Acesso à caverna durante o campo conjunto EGRIC, GEGEO e GEUEC', credito: 'Foto de Cintia' },
			{ src: '/acervo/paginas/fotos_07_img_5184.webp', alt: 'Chegada à entrada da caverna no campo conjunto EGRIC, GEGEO e GEUEC', credito: 'Foto de Cintia' },
			{ src: '/acervo/paginas/fotos_09_img_5235.webp', alt: 'Vista da entrada da caverna a partir do salão inferior', credito: 'Foto de Cintia' },
			{ src: '/acervo/paginas/fotos_10_100_2712.webp', alt: 'Integrantes do EGRIC se preparando no alojamento da CPRM em Apiaí para mais uma jornada', credito: 'Acervo EGRIC' },
			{ src: '/acervo/paginas/fotos_23_dsc08428.webp', alt: 'Treinamento de topografia de campo do EGRIC', credito: 'Acervo EGRIC' },
			{ src: '/acervo/paginas/fotos_28_pa190082.webp', alt: 'Campo do EGRIC e SBE na Serra do Itaqueri', credito: 'Acervo EGRIC' },
			{ src: '/acervo/paginas/fotos_02_p1180687.webp', alt: 'Confraternização noturna da equipe após o dia de campo', credito: 'Foto de Bergo' },
		],
	},
};

export const COMISSOES = {
	cabecalho: {
		eyebrow: 'Organização',
		imagem: 'mapas',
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
