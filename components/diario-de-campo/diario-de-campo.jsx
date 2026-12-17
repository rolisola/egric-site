'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowUpRight, LuClapperboard, LuMaximize2, LuPlus } from 'react-icons/lu';
import { REGISTROS } from '../../content/diario';
import { fotoDeRegistro } from '../../lib/fotos';
import useVisor from '../../hooks/useVisor';
import { Visor } from '../visor/visor';
import '../visor/grade-de-fotos.css';
import './diario-de-campo.css';

const TEMAS = ['Todas', ...new Set(REGISTROS.map(({ tema }) => tema))];
const DESTAQUES = REGISTROS.slice(0, 6);
const LOTE = 12;

const DiarioDeCampo = ({ completo = false }) => {
	const [filtro, setFiltro] = useState('Todas');
	const [limite, setLimite] = useState(LOTE);
	const { aberto, abrir, fechar } = useVisor();
	const registros = completo ? REGISTROS.filter(({ tema }) => filtro === 'Todas' || tema === filtro) : DESTAQUES;
	const visiveis = registros.slice(0, limite);

	return (
		<section className="rv-secao rv-diario" id={completo ? 'registros' : 'galeria'} aria-labelledby="rv-diario-titulo">
			<div className="rv-wrap">
				<div className="rv-diario__cabecalho">
					<h2 id="rv-diario-titulo">{completo ? 'Registros de campo' : 'Diário de campo'}</h2>
					{completo ? (
						<a className="rv-link" href="#videos"><LuClapperboard aria-hidden="true" /> Ver vídeos</a>
					) : (
						<Link className="rv-link" href="/galeria">Ver galeria <LuArrowUpRight aria-hidden="true" /></Link>
					)}
				</div>
				{completo && (
					<div className="rv-diario__filtros" role="group" aria-label="Filtrar fotografias">
						{TEMAS.map((tema) => (
							<button key={tema} type="button" className="rv-chip" aria-pressed={tema === filtro}
								onClick={() => { setFiltro(tema); setLimite(LOTE); }}>
								{tema}
							</button>
						))}
						<span role="status">{visiveis.length} de {registros.length} fotos</span>
					</div>
				)}
				<div className={`rv-galeria${completo ? ' rv-galeria--completa' : ''}`}>
					{visiveis.map((item, indice) => (
						<button key={item.cena} type="button" className="rv-galeria__item"
							onClick={(evento) => abrir(indice, evento)} aria-label={`Ampliar ${item.titulo}`} aria-haspopup="dialog">
							<Image src={item.foto} alt={item.descricao} unoptimized fill data-cena={item.cena} />
							<LuMaximize2 className="rv-foto__ampliar" aria-hidden="true" />
							<span className="rv-galeria__legenda">
								<span>{item.tema} · {item.ano}</span>
								<b>{item.titulo}</b>
							</span>
						</button>
					))}
				</div>
				{visiveis.length < registros.length && (
					<button className="rv-botao rv-botao--contorno" type="button" onClick={() => setLimite(limite + LOTE)}>
						<LuPlus aria-hidden="true" /> Ver mais fotos
					</button>
				)}
			</div>
			{aberto !== null && (
				<Visor fotos={registros.map(fotoDeRegistro)} inicial={aberto} aoFechar={fechar} rotulo="Diário de campo" />
			)}
		</section>
	);
};

export default DiarioDeCampo;
