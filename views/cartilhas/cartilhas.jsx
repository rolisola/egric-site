'use client';

import { PaginaCabecalho, PaginaSecao } from '../../components/pagina/pagina';
import { CARTILHAS } from '../../content/paginas';

const Cartilhas = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...CARTILHAS.cabecalho} />

		<PaginaSecao id="lista-cartilhas" titulo="Leia e baixe">
			<ul className="rv-pagina__cartoes">
				{CARTILHAS.lista.map((cartilha, indice) => (
					<li key={cartilha.id} id={`cartilha-${cartilha.id}`} className="rv-pagina__cartao">
						<span className="rv-pagina__numero" aria-hidden="true">
							{String(indice + 1).padStart(2, '0')}
						</span>
						<h3>{cartilha.titulo}</h3>
						<p>{cartilha.descricao}</p>
						<div className="rv-pagina__acoes">
							<a className="rv-botao rv-botao--contorno" href={cartilha.pdf} target="_blank" rel="noopener noreferrer">
								Ler online
							</a>
							<a className="rv-botao rv-botao--contorno" href={cartilha.pdf} download>
								Baixar PDF
							</a>
						</div>
					</li>
				))}
			</ul>
			<p className="rv-pagina__nota">{CARTILHAS.nota}</p>
		</PaginaSecao>
	</div>
);

export default Cartilhas;
