'use client';

import Link from 'next/link';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../components/pagina/pagina';
import { COMISSOES } from '../../content/paginas';

const Comissoes = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...COMISSOES.cabecalho} />

		<PaginaSecao id="lista-comissoes" titulo="Frentes de trabalho">
			<ul className="rv-pagina__cartoes rv-pagina__cartoes--dupla">
				{COMISSOES.lista.map((comissao) => (
					<li key={comissao.id} id={comissao.id} className="rv-pagina__cartao">
						<h3>{comissao.titulo}</h3>
						<p>{comissao.descricao}</p>
						<details>
							<summary>Atividades da comissão</summary>
							<p>{comissao.atividades}</p>
						</details>
						{comissao.link ? (
							<div className="rv-pagina__acoes">
								<Link className="rv-botao rv-botao--contorno" href={comissao.link.to}>
									{comissao.link.rotulo}
								</Link>
							</div>
						) : null}
					</li>
				))}
			</ul>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
			<PaginaChamada
				titulo={COMISSOES.chamada.titulo}
				texto={COMISSOES.chamada.texto}
				rotulo={COMISSOES.chamada.rotulo}
				to={COMISSOES.chamada.to}
			/>
		</section>
	</div>
);

export default Comissoes;
