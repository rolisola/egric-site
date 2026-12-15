'use client';

import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../components/pagina/pagina';
import IlustracaoCaverna from '../../components/diario-de-campo/ilustracao-caverna';
import { REGISTROS } from '../../content/diario';
import { GALERIA, INSTAGRAM } from '../../content/paginas';

const Galeria = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...GALERIA.cabecalho} />

		<PaginaSecao id="registros" titulo="Registros de campo">
			<ul className="rv-pagina__galeria">
				{REGISTROS.map((registro, indice) => (
					<li key={registro.titulo}>
						<figure className="rv-pagina__registro">
							{registro.foto || registro.imagem ? (
									<img src={registro.foto || registro.imagem} alt={`${registro.titulo}. ${registro.descricao}`} loading="lazy" />
								) : (
									<IlustracaoCaverna cena={registro.cena} semente={101 + indice * 37} />
								)}
							<figcaption>
								<strong>{registro.titulo}</strong>
								<span>{registro.descricao}</span>
								{registro.foto ? null : (
									<>
										<br />
										<small>{registro.imagem ? 'Imagem ilustrativa, gerada por IA.' : 'Ilustração provisória, a foto entra em breve.'}</small>
									</>
								)}
							</figcaption>
						</figure>
					</li>
				))}
			</ul>
			<p className="rv-pagina__nota">{GALERIA.nota}</p>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
			<PaginaChamada
				titulo="Acompanhe no Instagram"
				texto="Novidades, cursos e expedições são publicados por lá, com fotos de campo."
				rotulo="Abrir o Instagram"
				href={INSTAGRAM}
			/>
		</section>
	</div>
);

export default Galeria;
