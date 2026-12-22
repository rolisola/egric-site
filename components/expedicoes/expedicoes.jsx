'use client';

import { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaMapMarkerAlt } from 'react-icons/fa';
import { LuArrowUpRight } from 'react-icons/lu';
import { ACERVO } from '../../content/diario';
import { FotoDeCampo } from '../diario-de-campo/foto-de-campo';
import './expedicoes.css';

const TRABALHOS = [
	{
		tipo: 'exploracao', data: '2026-01', quando: 'Janeiro', titulo: 'Intercâmbio técnico', local: 'Iraquara, BA',
		foto: 'iraquara', texto: 'Voluntários do EGRIC, SAGA, GPS e SBAE se reuniram para explorar as passagens submersas de Iraquara.',
	},
	{
		tipo: 'exploracao', data: '2026-01', quando: 'Janeiro', titulo: 'Parque Estadual Intervales', local: 'Vale do Ribeira, SP',
		foto: 'fendao', texto: 'Na Gruta do Fendão, Yolanda Portella registrou os paredões que se erguem acima da equipe.',
	},
	{
		tipo: 'formacao', data: '2026-03-10', quando: '10 de março', titulo: 'Lançamento do Projeto Arapongas', local: 'Biblioteca da UNESP, Rio Claro',
		capa: 'mapas', post: 'DU8wbEnkQHb', link: 'Conheça a equipe e a proposta',
		texto: 'Após o primeiro lugar no edital Ampliando Rotas 2, o grupo apresentou o plano de exploração do Vale do Ribeira e organizou uma exposição na biblioteca.',
	},
	{
		tipo: 'formacao', data: '2026-04-10', quando: '10 a 12 de abril', titulo: 'Curso de Introdução à Espeleologia', local: 'UNESP, Rio Claro',
		capa: 'curso-2019', post: 'DWr94ylEaZA', link: 'Ver a programação de 2026',
		texto: 'Três dias sobre formação de cavernas, segurança, biologia subterrânea e conservação ambiental.',
	},
	{
		tipo: 'exploracao', data: '2026-04', quando: 'Abril', titulo: 'Topografia e espeleomergulho', local: 'Pains, MG',
		foto: 'topografia-pains', texto: 'O trabalho reuniu equipes de Pains, Brasília, Rio Claro e da Bahia para medir e explorar trechos secos e alagados.',
	},
	{
		tipo: 'exploracao', data: '2026-05', quando: 'Maio', titulo: 'Primeiro campo do Projeto Arapongas', local: 'Vale do Ribeira, SP',
		foto: 'suino', texto: 'No início de maio, a equipe saiu em busca de cavidades na mata e realizou atividades verticais no Abismo do Suíno.',
	},
	{
		tipo: 'exploracao', data: '2026-09', quando: 'Setembro', titulo: 'Expedição subaquática', local: 'Pains, MG',
		foto: 'carga', texto: 'O primeiro dia foi de transporte de equipamentos. Voluntários do EPA, EGRIC e EMV se revezaram entre o apoio em terra e o mergulho.',
	},
];

const FILTROS = [
	{ id: 'todos', rotulo: 'Todos' },
	{ id: 'exploracao', rotulo: 'Exploração' },
	{ id: 'formacao', rotulo: 'Formação e eventos' },
];

const Expedicoes = () => {
	const [filtro, setFiltro] = useState('todos');
	const [podeVoltar, setPodeVoltar] = useState(false);
	const [podeAvancar, setPodeAvancar] = useState(true);
	const listaRef = useRef(null);

	const visiveis = TRABALHOS.filter((trabalho) => filtro === 'todos' || trabalho.tipo === filtro);

	const atualizarSetas = () => {
		const lista = listaRef.current;
		if (!lista) return;
		const maximo = lista.scrollWidth - lista.clientWidth - 2;
		setPodeVoltar(lista.scrollLeft > 2);
		setPodeAvancar(lista.scrollLeft < maximo);
	};

	useEffect(() => {
		const lista = listaRef.current;
		lista?.scrollTo({ left: 0 });
		const quadro = requestAnimationFrame(atualizarSetas);
		window.addEventListener('resize', atualizarSetas);
		return () => {
			cancelAnimationFrame(quadro);
			window.removeEventListener('resize', atualizarSetas);
		};
	}, [filtro]);

	const rolar = (direcao) => {
		const lista = listaRef.current;
		const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		lista?.scrollBy({ left: direcao * lista.clientWidth * 0.8, behavior: reduzir ? 'auto' : 'smooth' });
	};

	return (
		<section className="rv-secao rv-expedicoes" id="expedicoes" aria-labelledby="rv-expedicoes-titulo">
			<div className="rv-wrap">
				<div className="rv-expedicoes__cabecalho">
					<div>
						<h2 id="rv-expedicoes-titulo">Nosso ano em campo</h2>
						<p className="rv-intro">Os trabalhos de 2026, de Rio Claro ao Vale do Ribeira, de Minas Gerais à Bahia.</p>
					</div>
					<div className="rv-expedicoes__filtros" role="group" aria-label="Filtrar trabalhos">
						{FILTROS.map((opcao) => (
							<button
								key={opcao.id}
								type="button"
								className="rv-chip"
								aria-pressed={filtro === opcao.id}
								onClick={() => setFiltro(opcao.id)}
							>
								{opcao.rotulo}
							</button>
						))}
					</div>
				</div>

				<div className="rv-expedicoes__linha">
					<ol className="rv-expedicoes__lista" ref={listaRef} onScroll={atualizarSetas} tabIndex={0} aria-label="Trabalhos de 2026, em ordem">
						{visiveis.map((trabalho) => (
							<li key={`${trabalho.data}-${trabalho.titulo}`}>
								<span className="rv-expedicoes__no" aria-hidden="true" />
								<time dateTime={trabalho.data}>{trabalho.quando}</time>
								<h3>{trabalho.titulo}</h3>
								<p className="rv-expedicoes__local">
									<FaMapMarkerAlt aria-hidden="true" />
									{trabalho.local}
								</p>
								<p>{trabalho.texto}</p>
								{trabalho.foto ? <FotoDeCampo cena={trabalho.foto} /> : (
									<a className="rv-expedicoes__post" href={`https://www.instagram.com/p/${trabalho.post}/`} target="_blank" rel="noopener noreferrer"
										style={{ '--capa': `url("${ACERVO[trabalho.capa].foto}")` }}>
										<span>{trabalho.link} <LuArrowUpRight aria-hidden="true" /></span>
										<small>Foto de campo · {ACERVO[trabalho.capa].ano}</small>
									</a>
								)}
							</li>
						))}
					</ol>

					<div className="rv-expedicoes__navegacao">
						<button type="button" className="rv-redondo" onClick={() => rolar(-1)} disabled={!podeVoltar} aria-label="Trabalhos anteriores">
							<FaChevronLeft aria-hidden="true" />
						</button>
						<button type="button" className="rv-redondo" onClick={() => rolar(1)} disabled={!podeAvancar} aria-label="Próximos trabalhos">
							<FaChevronRight aria-hidden="true" />
						</button>
						<p className="rv-expedicoes__contagem" aria-live="polite">
							{visiveis.length} {visiveis.length === 1 ? 'trabalho' : 'trabalhos'}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Expedicoes;
