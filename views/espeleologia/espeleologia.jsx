'use client';

import { useState } from 'react';
import { LuArrowUpRight, LuSearch } from 'react-icons/lu';
import { FotoDeCampo } from '../../components/diario-de-campo/foto-de-campo';
import { GradeDeFotos } from '../../components/visor/grade-de-fotos';
import { fotoDeImagem } from '../../lib/fotos';
import { PaginaCabecalho, PaginaChamada, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { ESPELEOLOGIA } from '../../content/paginas';

const simplificar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const Glossario = () => {
	const [busca, setBusca] = useState('');
	const consulta = simplificar(busca.trim());
	const visiveis = ESPELEOLOGIA.glossario.itens.filter(
		({ termo, definicao }) => simplificar(termo + ' ' + definicao).includes(consulta)
	);

	return (
		<>
			<label className="rv-pagina__busca">
				<LuSearch aria-hidden="true" />
				<input type="search" value={busca} onChange={(evento) => setBusca(evento.target.value)}
					aria-label="Buscar no glossário" placeholder="Buscar termo ou definição" />
			</label>
			<p role="status">
				{consulta && (visiveis.length ? `${visiveis.length} de ${ESPELEOLOGIA.glossario.itens.length} termos` : 'Nenhum termo encontrado. Tente outra palavra.')}
			</p>
			<dl className="rv-pagina__glossario">
				{visiveis.map((item) => (
					<div key={item.termo}>
						<dt>{item.termo}</dt>
						<dd>{item.definicao}</dd>
					</div>
				))}
			</dl>
		</>
	);
};

const Espeleologia = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...ESPELEOLOGIA.cabecalho} />

		<PaginaSecao id="o-que-e" titulo="O que é">
			<div className="rv-pagina__texto">
				<p>{ESPELEOLOGIA.definicao}</p>
				<p>{ESPELEOLOGIA.potencialBrasil}</p>
			</div>
		</PaginaSecao>

		<PaginaSecao id="frentes" titulo="Frentes de trabalho" clara>
			<ul className="rv-pagina__cartoes rv-pagina__cartoes--dupla">
				{ESPELEOLOGIA.frentes.map((frente) => (
					<li key={frente.titulo} className="rv-pagina__cartao">
						<FotoDeCampo cena={frente.foto} />
						<h3>{frente.titulo}</h3>
						<p>{frente.texto}</p>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="historia" titulo={ESPELEOLOGIA.historia.titulo}>
			<PaginaTexto paragrafos={ESPELEOLOGIA.historia.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="bioespeleologia" titulo={ESPELEOLOGIA.bioespeleologia.titulo} clara>
			<p className="rv-pagina__nota">{ESPELEOLOGIA.bioespeleologia.autoria}</p>
			<PaginaTexto paragrafos={ESPELEOLOGIA.bioespeleologia.paragrafos} />
			<GradeDeFotos
				fotos={ESPELEOLOGIA.bioespeleologia.imagens.map((img) => fotoDeImagem(img, { detalhe: img.credito }))}
				rotulo={ESPELEOLOGIA.bioespeleologia.titulo}
			/>
		</PaginaSecao>

		<PaginaSecao id="topografia" titulo={ESPELEOLOGIA.topografia.titulo}>
			<PaginaTexto paragrafos={ESPELEOLOGIA.topografia.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="cavernas" titulo={ESPELEOLOGIA.cavernas.titulo} clara>
			<PaginaTexto paragrafos={ESPELEOLOGIA.cavernas.paragrafos} />
			<GradeDeFotos
				fotos={ESPELEOLOGIA.cavernas.imagens.map((img) => fotoDeImagem(img, { detalhe: img.credito }))}
				rotulo={ESPELEOLOGIA.cavernas.titulo}
			/>
		</PaginaSecao>

		<PaginaSecao id="glossario" titulo={ESPELEOLOGIA.glossario.titulo}>
			<Glossario />
		</PaginaSecao>

		<PaginaSecao id="links-uteis" titulo={ESPELEOLOGIA.linksUteis.titulo} clara>
			<p className="rv-intro">{ESPELEOLOGIA.linksUteis.descricao}</p>
			<ul className="rv-pagina__lista">
				{ESPELEOLOGIA.linksUteis.itens.map(({ nome, url }) => (
					<li key={url}>
						<a className="rv-link" href={url} target="_blank" rel="noopener noreferrer">
							{nome} <LuArrowUpRight aria-hidden="true" />
						</a>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao">
			<PaginaChamada
				titulo={ESPELEOLOGIA.chamada.titulo}
				texto={ESPELEOLOGIA.chamada.texto}
				rotulo={ESPELEOLOGIA.chamada.rotulo}
				to={ESPELEOLOGIA.chamada.to}
			/>
		</section>
	</div>
);

export default Espeleologia;
