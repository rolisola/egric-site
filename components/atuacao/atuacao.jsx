'use client';

import { useRef, useState } from 'react';
import { FotoDeCampo } from '../diario-de-campo/foto-de-campo';
import Link from 'next/link';
import { LuArrowUpRight, LuGraduationCap, LuMicroscope, LuMountain, LuSprout } from 'react-icons/lu';
import './atuacao.css';

const FRENTES = [
	{
		id: 'pesquisa',
		titulo: 'Pesquisa',
		icone: LuMicroscope,
		imagem: 'caderno',
		link: '/espeleologia',
		acao: 'O que é espeleologia?',
		destaque: 'Estudar o que se esconde debaixo da terra',
		texto:
			'Como a água abriu essa passagem? Que animais vivem aqui? Para responder, combinamos observações de campo, fotografias e mapas. Em Intervales, o grupo documentou desde grandes salões até uma gota na ponta de uma formação mineral.',
		itens: ['Formação de cavernas', 'Biologia subterrânea', 'Reconhecimento de cavidades'],
	},
	{
		id: 'exploracao',
		titulo: 'Exploração',
		icone: LuMountain,
		imagem: 'pains',
		link: '/#expedicoes',
		acao: 'Conheça as expedições',
		destaque: 'Chegar onde ninguém mapeou ainda',
		texto:
			'Em Pains, Minas Gerais, galerias secas se alternam com passagens submersas. Para mapear esse sistema, o EGRIC trabalha com equipes de topografia, técnicas verticais e espeleomergulho.',
		itens: ['Prospecção', 'Técnicas verticais', 'Espeleomergulho', 'Projeto Arapongas'],
	},
	{
		id: 'conservacao',
		titulo: 'Conservação',
		icone: LuSprout,
		imagem: 'gota',
		link: '/cartilhas',
		acao: 'Leia as cartilhas',
		destaque: 'Proteger um patrimônio que não se refaz',
		texto:
			'Cavernas são ambientes frágeis e insubstituíveis. Defendemos o patrimônio espeleológico brasileiro, praticamos uma exploração responsável e nos posicionamos publicamente sempre que ele está em risco.',
		itens: ['Patrimônio espeleológico', 'Exploração responsável', 'Meio ambiente'],
	},
	{
		id: 'educacao',
		titulo: 'Educação',
		icone: LuGraduationCap,
		imagem: 'aula-de-topografia',
		link: '/cursos',
		acao: 'Conheça os cursos',
		destaque: 'Abrir as cavernas para mais gente',
		texto:
			'Na UNESP de Portas Abertas, apresentamos a espeleologia aos visitantes do campus. Quem quiser ir a campo pode começar pelo Curso de Introdução e, mais adiante, aprender a mapear cavernas.',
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
				<div className="rv-atuacao__abas">
					<div className="rv-atuacao__lista" role="tablist" aria-label="Frentes de atuação">
						{FRENTES.map((item, indice) => {
							const IconeAba = item.icone;
							const selecionada = indice === ativa;
							return (
								<button
									key={item.id}
									ref={(elemento) => { abasRef.current[indice] = elemento; }}
									className="rv-atuacao__aba"
									role="tab"
									id={`rv-aba-${item.id}`}
									aria-controls="rv-painel-atuacao"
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
						id="rv-painel-atuacao"
						aria-labelledby={`rv-aba-${frente.id}`}
						tabIndex={0}
						key={frente.id}
					>
						<FotoDeCampo cena={frente.imagem} />
						<div>
							<h3>{frente.destaque}</h3>
							<p>{frente.texto}</p>
							<ul>
								{frente.itens.map((texto) => <li key={texto}>{texto}</li>)}
							</ul>
							<Link href={frente.link} className="rv-link">{frente.acao} <LuArrowUpRight aria-hidden="true" /></Link>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
};

export default Atuacao;
