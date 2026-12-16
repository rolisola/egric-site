'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight, LuSearch } from 'react-icons/lu';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../components/pagina/pagina';
import { ACERVO_HISTORICO, POSTS_ACERVO } from '../../content/acervo';
import './acervo.css';

const TEMAS = ['Todos', 'expedição', 'curso', 'pesquisa', 'evento', 'institucional'];
const ROTULOS_TEMA = {
	Todos: 'Todos',
	'expedição': 'Expedições',
	curso: 'Cursos',
	pesquisa: 'Pesquisas',
	evento: 'Eventos',
	institucional: 'Institucional',
};

const simplificar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const Acervo = () => {
	const [tema, setTema] = useState('Todos');
	const [busca, setBusca] = useState('');
	const consulta = simplificar(busca.trim());

	const visiveis = POSTS_ACERVO.filter((post) => {
		if (tema !== 'Todos' && post.tema !== tema) return false;
		if (!consulta) return true;
		return simplificar(`${post.titulo} ${post.lugares} ${post.resumo}`).includes(consulta);
	});

	return (
		<div className="rv-pagina">
			<PaginaCabecalho {...ACERVO_HISTORICO.cabecalho} />

			<PaginaSecao id="registros-acervo" titulo="Publicações de 2011 a 2015">
				<div className="rv-diario__filtros" role="group" aria-label="Filtrar acervo por tema">
					{TEMAS.map((item) => (
						<button
							key={item}
							type="button"
							className="rv-chip"
							aria-pressed={item === tema}
							onClick={() => setTema(item)}
						>
							{ROTULOS_TEMA[item]}
						</button>
					))}
				</div>

				<label className="rv-pagina__busca" style={{ marginTop: '1.25rem' }}>
					<LuSearch aria-hidden="true" />
					<input
						type="search"
						value={busca}
						onChange={(evento) => setBusca(evento.target.value)}
						aria-label="Buscar no acervo histórico"
						placeholder="Buscar por título, caverna ou lugar"
					/>
				</label>

				<p role="status" className="rv-pagina__nota">
					{visiveis.length} de {POSTS_ACERVO.length} registros
				</p>

				<ul className="rv-pagina__cartoes">
					{visiveis.map((post) => (
						<li key={post.slug} className="rv-pagina__cartao rv-acervo__cartao">
							{post.imagens[0] && (
								<Image
									src={post.imagens[0].src}
									alt={post.imagens[0].alt}
									width={640}
									height={420}
									unoptimized
									className="rv-acervo__imagem"
								/>
							)}
							<small>{post.dataFormatada} · {ROTULOS_TEMA[post.tema] || post.tema}</small>
							<h3>
								<Link className="rv-acervo__link" href={`/acervo/${post.slug}`}>
									{post.titulo}
								</Link>
							</h3>
							{post.lugares && <p><strong>Locais:</strong> {post.lugares}</p>}
							<p>{post.resumo}</p>
							<span className="rv-acervo__indicador" aria-hidden="true">
								Ler registro <LuArrowRight />
							</span>
						</li>
					))}
				</ul>
			</PaginaSecao>

			<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
				<PaginaChamada
					titulo="Quer conhecer as atividades atuais?"
					texto="Confira as fotos recentes do grupo na galeria ou participe de uma reunião aberta às quartas-feiras."
					rotulo="Ver galeria atual"
					to="/galeria"
				/>
			</section>
		</div>
	);
};

export default Acervo;
