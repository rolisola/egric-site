'use client';

import { useRef, useState } from 'react';
import { FaGraduationCap, FaMicroscope, FaMountain, FaShieldAlt } from 'react-icons/fa';
import { GiBatWing } from 'react-icons/gi';
import './atuacao.css';

const FRENTES = [
	{
		id: 'pesquisa',
		titulo: 'Pesquisa',
		icone: FaMicroscope,
		destaque: 'Estudar o que se esconde debaixo da terra',
		texto:
			'Investigamos as cavidades naturais: como se formam, que vida abrigam e como se relacionam com a paisagem ao redor. A pesquisa caminha junto com a universidade e com a rede de grupos de espeleologia do país.',
		itens: ['Formação de cavernas', 'Biologia subterrânea', 'Reconhecimento de cavidades'],
	},
	{
		id: 'exploracao',
		titulo: 'Exploração',
		icone: FaMountain,
		destaque: 'Chegar onde ninguém mapeou ainda',
		texto:
			'Prospecção de novas cavidades, técnicas verticais e espeleomergulho, sempre com planejamento e segurança. Em 2026, o Projeto Arapongas abriu uma nova frente de exploração para o grupo.',
		itens: ['Prospecção', 'Técnicas verticais', 'Espeleomergulho', 'Projeto Arapongas'],
	},
	{
		id: 'conservacao',
		titulo: 'Conservação',
		icone: FaShieldAlt,
		destaque: 'Proteger um patrimônio que não se refaz',
		texto:
			'Cavernas são ambientes frágeis e insubstituíveis. Defendemos o patrimônio espeleológico brasileiro, praticamos uma exploração responsável e nos posicionamos publicamente sempre que ele está em risco.',
		itens: ['Patrimônio espeleológico', 'Exploração responsável', 'Meio ambiente'],
	},
	{
		id: 'educacao',
		titulo: 'Educação',
		icone: FaGraduationCap,
		destaque: 'Abrir as cavernas para mais gente',
		texto:
			'O Curso de Introdução à Espeleologia é a porta de entrada para quem quer começar. Também produzimos exposições, cartilhas didáticas e conteúdo em vídeo para aproximar o público do mundo subterrâneo.',
		itens: ['Curso de introdução', 'Exposições', 'Cartilhas didáticas', 'Vídeos no YouTube'],
	},
];

const TECLAS_DE_AVANCO = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const Atuacao = () => {
	const [ativa, setAtiva] = useState(0);
	const abasRef = useRef([]);

	const selecionar = (indice, focar = false) => {
		setAtiva(indice);
		if (focar) abasRef.current[indice]?.focus();
	};

	const aoTeclar = (evento, indice) => {
		const avanco = TECLAS_DE_AVANCO[evento.key];
		if (avanco) {
			evento.preventDefault();
			selecionar((indice + avanco + FRENTES.length) % FRENTES.length, true);
		} else if (evento.key === 'Home') {
			evento.preventDefault();
			selecionar(0, true);
		} else if (evento.key === 'End') {
			evento.preventDefault();
			selecionar(FRENTES.length - 1, true);
		}
	};

	const frente = FRENTES[ativa];

	return (
		<section className="rv-secao rv-atuacao" id="atuacao" aria-labelledby="rv-atuacao-titulo">
			<div className="rv-wrap">
				<h2 id="rv-atuacao-titulo">O que fazemos</h2>
				<p className="rv-intro">
					Quatro frentes que se completam: entender as cavernas, chegar até elas com segurança, protegê-las e
					compartilhar o que aprendemos.
				</p>

				<div className="rv-atuacao__abas">
					<div className="rv-atuacao__lista" role="tablist" aria-label="Frentes de atuação">
						{FRENTES.map((item, indice) => {
							const IconeAba = item.icone;
							const selecionada = indice === ativa;
							return (
								<button
									key={item.id}
									ref={(elemento) => (abasRef.current[indice] = elemento)}
									className="rv-atuacao__aba"
									role="tab"
									id={`rv-aba-${item.id}`}
									aria-controls={`rv-painel-${item.id}`}
									aria-selected={selecionada}
									tabIndex={selecionada ? 0 : -1}
									onClick={() => selecionar(indice)}
									onKeyDown={(evento) => aoTeclar(evento, indice)}
									type="button"
								>
									<IconeAba aria-hidden="true" />
									{item.titulo}
								</button>
							);
						})}
					</div>

					<article
						className="rv-atuacao__painel"
						role="tabpanel"
						id={`rv-painel-${frente.id}`}
						aria-labelledby={`rv-aba-${frente.id}`}
						tabIndex={0}
						key={frente.id}
					>
						<h3>{frente.destaque}</h3>
						<p>{frente.texto}</p>
						<ul>
							{frente.itens.map((texto) => (
								<li key={texto}>{texto}</li>
							))}
						</ul>
						<GiBatWing className="rv-atuacao__arte" aria-hidden="true" />
					</article>
				</div>
			</div>
		</section>
	);
};

export default Atuacao;
