import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen, FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaLeaf } from 'react-icons/fa';
import { GiCaveEntrance } from 'react-icons/gi';
import logoBranco from '../../assets/img/logo_atual_branco.png';
import Contato from '../../components/contato/contato';
import Galeria3D from '../../components/galeria3d/galeria3d';
import Reveal from '../../components/reveal/reveal';
import './home.css';

const cursos = [
	{
		etapa: 'Primeiros passos',
		titulo: 'Introdução à Espeleologia',
		texto: 'Fundamentos da exploração de cavernas, equipamentos, segurança e práticas de mínimo impacto.',
	},
	{
		etapa: 'Mapeamento',
		titulo: 'Topografia de Cavernas',
		texto: 'Medição e documentação de cavidades, com desenho de plantas e perfis.',
	},
];

const cartilhas = [
	{ titulo: 'O que é caverna?', texto: 'Uma introdução às cavidades naturais e a seus ecossistemas.' },
	{ titulo: 'O que é espeleologia?', texto: 'Como pesquisa, exploração e conservação se encontram.' },
	{ titulo: 'O que é espeleogênese?', texto: 'O que água, rocha e tempo têm a ver com a formação de cavernas.' },
];

const comissoes = ['Cursos', 'Educação', 'Marketing', 'Técnica Científica'];

const destaques = [
	{ icon: <FaCalendarAlt className="home-stat__icon" aria-hidden="true" />, valor: '1979', rotulo: 'Fundado em 05 de maio' },
	{ icon: <FaMapMarkerAlt className="home-stat__icon" aria-hidden="true" />, valor: 'Rio Claro · SP', rotulo: 'Nossa sede' },
	{ icon: <FaLeaf className="home-stat__icon" aria-hidden="true" />, valor: 'Sem fins lucrativos', rotulo: 'Sociedade civil' },
];

const explorar = [
	{
		icon: <GiCaveEntrance aria-hidden="true" />,
		titulo: 'Espeleologia',
		texto: 'A espeleologia é a ciência que estuda as cavernas e demais cavidades naturais subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora.',
		link: '/espeleologia',
		cta: 'Saiba mais',
	},
	{
		icon: <FaGraduationCap aria-hidden="true" />,
		titulo: 'Cursos',
		texto: 'Capacitação e formação em espeleologia para todos os níveis, com atividades teóricas e práticas em cavernas da região.',
		link: '/cursos',
		cta: 'Ver cursos',
	},
	{
		icon: <FaBookOpen aria-hidden="true" />,
		titulo: 'Cartilhas',
		texto: 'Materiais produzidos pela Comissão de Educação do EGRIC, com foco em segurança, equipamentos, conservação e orientação a iniciantes.',
		link: '/cartilhas',
		cta: 'Ler cartilhas',
	},
];

const Home = () => {
	return (
		<div className="App">
			<main className="main-content page-shell home-shell">

				{/* Seção Início */}
				<section id="inicio" className="section home-hero">
					<div className="container home-hero__inner">
						<div className="home-hero__text">
							<span className="eyebrow">Espeleo Grupo Rio Claro</span>
							<h1>Ciência <span className="home-hero__accent">sob a superfície</span>.</h1>
							<p className="home-hero__subtitle">
								Explorar cavernas é só o começo. O EGRIC pesquisa, ensina e ajuda a preservar o patrimônio subterrâneo brasileiro.
							</p>
							<div className="home-hero__actions">
								<Link to="/aboutus" className="btn btn-primary">
									Conheça o EGRIC <FaArrowRight className="icon" aria-hidden="true" />
								</Link>
								<Link to="/galeria" className="btn btn-secondary">
									<FaMapMarkerAlt className="icon" aria-hidden="true" /> Explorar a galeria 3D
								</Link>
							</div>
							<p className="home-hero__local">Rio Claro / SP · Desde 1979</p>
						</div>

						<div className="home-hero__logo">
							<img src={logoBranco} alt="Logo do EGRIC — Espeleo Grupo Rio Claro" />
						</div>
					</div>
				</section>

				{/* Seção EGRIC */}
				<section id="egric" className="section home-about">
					<div className="container">
						<div className="home-about__grid">
							<div className="home-about__text">
								<span className="eyebrow">Quem somos</span>
								<h2>Sobre o EGRIC</h2>
								<p>
									O Espeleo Grupo Rio Claro (EGRIC) é uma sociedade civil sem fins lucrativos. Tem por fins o reconhecimento, a pesquisa e a exploração científica das cavidades naturais, bem como a preservação da natureza e do meio ambiente.
								</p>
								<p>
									Fundado no dia 05 de maio de 1979 em Rio Claro - SP, o grupo reúne entusiastas e profissionais comprometidos com a espeleologia brasileira.
								</p>
							</div>

							<ul className="home-stats">
								{destaques.map(({ icon, valor, rotulo }) => (
									<li key={valor} className="home-stat card">
										{icon}
										<div>
											<strong className="home-stat__value">{valor}</strong>
											<span className="home-stat__label">{rotulo}</span>
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* Seção Espeleologia / explorar */}
				<section id="espeleologia" className="section home-explore">
					<div className="container">
						<div className="home-section-header">
							<span className="eyebrow">Explore</span>
							<h2>Conheça o mundo subterrâneo</h2>
						</div>

						<div className="home-explore__grid">
							{explorar.map(({ icon, titulo, texto, link, cta }) => (
								<Link key={titulo} to={link} className="home-feature card card--interactive">
									<span className="home-feature__icon">
										{icon}
									</span>
									<h3>{titulo}</h3>
									<p>{texto}</p>
									<span className="home-feature__cta">
										{cta} <FaArrowRight aria-hidden="true" />
									</span>
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* Seção Formação */}
				<section id="formacao" className="section home-formacao">
					<div className="container">
						<Reveal className="home-section-header">
							<span className="eyebrow">Formação</span>
							<h2>Do primeiro passo ao mapa.</h2>
							<p className="home-section-intro">
								Conheça dois cursos apresentados pelo EGRIC. Datas e inscrições são confirmadas com o grupo.
							</p>
						</Reveal>
						<div className="home-formacao__grid">
							{cursos.map((curso, indice) => (
								<Reveal key={curso.titulo} className="home-formacao__card card" style={{ '--reveal-atraso': `${indice * 120}ms` }}>
									<span className="eyebrow">{curso.etapa}</span>
									<h3>{curso.titulo}</h3>
									<p>{curso.texto}</p>
									<Link to="/cursos" className="home-feature__cta">
										Ver informações dos cursos <FaArrowRight aria-hidden="true" />
									</Link>
								</Reveal>
							))}
						</div>
					</div>
				</section>

				{/* Seção Biblioteca */}
				<section id="biblioteca" className="section home-biblioteca">
					<div className="container">
						<Reveal className="home-section-header">
							<span className="eyebrow">Biblioteca aberta</span>
							<h2>Leve a curiosidade adiante.</h2>
							<p className="home-section-intro">
								Três leituras da Comissão de Educação para entender melhor o mundo subterrâneo.
							</p>
						</Reveal>
						<div className="home-biblioteca__grid">
							{cartilhas.map((cartilha, indice) => (
								<Reveal key={cartilha.titulo} className="home-biblioteca__card card" style={{ '--reveal-atraso': `${indice * 120}ms` }}>
									<span className="eyebrow">EGRIC / Educação</span>
									<h3>{cartilha.titulo}</h3>
									<p>{cartilha.texto}</p>
								</Reveal>
							))}
						</div>
						<Reveal className="home-biblioteca__acao">
							<Link to="/cartilhas" className="btn btn-secondary">
								Consultar cartilhas <FaArrowRight className="icon" aria-hidden="true" />
							</Link>
						</Reveal>
					</div>
				</section>

				{/* Seção Galeria */}
				<section id="galeria" className="section home-galeria">
					<div className="container">
						<Reveal className="home-section-header">
							<span className="eyebrow">Galeria 3D</span>
							<h2>O mundo lá embaixo.</h2>
							<p className="home-section-intro">
								Da boca da caverna à vida na escuridão. Deslize, use as setas ou toque na imagem central para ampliar.
							</p>
						</Reveal>
						<Reveal>
							<Galeria3D />
						</Reveal>
						<Reveal className="home-biblioteca__acao">
							<Link to="/galeria" className="btn btn-secondary">
								Abrir a galeria completa <FaArrowRight className="icon" aria-hidden="true" />
							</Link>
						</Reveal>
					</div>
				</section>

				{/* Seção Comissões */}
				<section id="comissoes" className="section home-comissoes">
					<div className="container">
						<Reveal className="home-section-header">
							<span className="eyebrow">Por dentro do EGRIC</span>
							<h2>Quem faz o grupo acontecer.</h2>
							<p className="home-section-intro">
								Da formação de novos espeleólogos à documentação científica, quatro comissões organizam o trabalho.
							</p>
						</Reveal>
						<ul className="home-comissoes__lista">
							{comissoes.map((comissao, indice) => (
								<Reveal as="li" key={comissao} className="home-comissoes__item card" style={{ '--reveal-atraso': `${indice * 100}ms` }}>
									<h3>{comissao}</h3>
								</Reveal>
							))}
						</ul>
						<Reveal className="home-biblioteca__acao">
							<Link to="/comissoes" className="btn btn-secondary">
								Veja as comissões <FaArrowRight className="icon" aria-hidden="true" />
							</Link>
						</Reveal>
					</div>
				</section>

				{/* Seção Contato */}
				<section id="contato" className="section home-contato">
					<div className="container">
						<div className="home-section-header">
							<span className="eyebrow">Contato</span>
							<h2>Fale com o EGRIC</h2>
							<p className="home-contato__intro">
								Dúvidas sobre cursos, expedições ou como participar? Envie uma mensagem e retornaremos pelo e-mail informado.
							</p>
						</div>

						<div className="home-contato__form">
							<Contato />
						</div>
					</div>
				</section>

			</main>
		</div>
	);
}


export default Home;
