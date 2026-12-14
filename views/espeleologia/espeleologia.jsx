'use client';

import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../components/pagina/pagina';
import { ESPELEOLOGIA } from '../../content/paginas';

const Espeleologia = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...ESPELEOLOGIA.cabecalho} />

		<PaginaSecao id="o-que-e" titulo="O que é">
			<div className="rv-pagina__texto">
				<p>{ESPELEOLOGIA.definicao}</p>
			</div>
		</PaginaSecao>

		<PaginaSecao id="frentes" titulo="Frentes de trabalho" clara>
			<ul className="rv-pagina__cartoes">
				{ESPELEOLOGIA.frentes.map((frente) => (
					<li key={frente.titulo} className="rv-pagina__cartao">
						<h3>{frente.titulo}</h3>
						<p>{frente.texto}</p>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="glossario" titulo={ESPELEOLOGIA.glossario.titulo}>
			<dl className="rv-pagina__glossario">
				{ESPELEOLOGIA.glossario.itens.map((item) => (
					<div key={item.termo}>
						<dt>{item.termo}</dt>
						<dd>{item.definicao}</dd>
					</div>
				))}
			</dl>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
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
