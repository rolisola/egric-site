'use client';

import { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaMapMarkerAlt } from 'react-icons/fa';
import './expedicoes.css';

const TRABALHOS = [
	{ tipo: 'exploracao', data: '2026-02', quando: 'Fevereiro', titulo: 'Parque Estadual Intervales', local: 'Vale do Ribeira, SP', texto: 'Atividades de campo em cavernas do parque.' },
	{ tipo: 'formacao', data: '2026-03-10', quando: '10 de março', titulo: 'Lançamento do Projeto Arapongas', local: 'Biblioteca da UNESP, Rio Claro', texto: 'Apresentação de “Arapongas: uma nova fronteira de exploração espeleológica”, com exposição especial no saguão da biblioteca.' },
	{ tipo: 'formacao', data: '2026-04-10', quando: '10 a 12 de abril', titulo: 'Curso de Introdução à Espeleologia', local: 'UNESP, Rio Claro', texto: 'Três dias sobre formação de cavernas, segurança, biologia subterrânea e conservação ambiental.' },
	{ tipo: 'exploracao', data: '2026-05', quando: 'Maio', titulo: 'Primeiro campo do Projeto Arapongas', local: 'Edital Ampliando Rotas', texto: 'Prospecção de cavidades e atividades verticais no Abismo do Suíno, na primeira expedição do projeto.' },
	{ tipo: 'exploracao', data: '2026-09', quando: 'Setembro', titulo: 'Expedição subaquática', local: 'Minas Gerais', texto: 'Espeleomergulho ao lado de parceiros do Espeleo Mergulho Voluntário (EMV).' },
	{ tipo: 'exploracao', data: '2026', quando: '2026', titulo: 'PETAR', local: 'Vale do Ribeira, SP', texto: 'Trabalhos no Parque Estadual Turístico do Alto Ribeira.' },
	{ tipo: 'exploracao', data: '2026', quando: '2026', titulo: 'Intercâmbio técnico', local: 'Bahia', texto: 'Troca de técnicas e experiências com espeleólogos baianos.' },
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
		const temporizador = setTimeout(atualizarSetas, 350);
		window.addEventListener('resize', atualizarSetas);
		return () => {
			clearTimeout(temporizador);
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
