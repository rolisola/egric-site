'use client';

import Link from 'next/link';
import { FotoDeCampo } from '../../components/diario-de-campo/foto-de-campo';
import { PaginaCabecalho, PaginaChamada, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { CURSOS, INSTAGRAM } from '../../content/paginas';

const Cursos = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...CURSOS.cabecalho} />

		<PaginaSecao id="cursos-disponiveis" titulo="Cursos disponíveis">
			<ul className="rv-pagina__cartoes">
				{CURSOS.lista.map((curso) => (
					<li key={curso.id} id={curso.id} className="rv-pagina__cartao">
						<FotoDeCampo cena={curso.foto} />
						<h3>{curso.titulo}</h3>
						<p>{curso.descricao}</p>
						<p><strong>Público</strong> • {curso.publico}</p>
						<details>
							<summary>Conteúdo do curso</summary>
							<ul className="rv-pagina__lista">
								{curso.conteudo.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</details>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="como-funciona" titulo={CURSOS.comoFunciona.titulo} clara>
			<PaginaTexto paragrafos={CURSOS.comoFunciona.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="edicoes-historicas" titulo={CURSOS.historico.titulo}>
			<ul className="rv-pagina__cartoes">
				{CURSOS.historico.itens.map((item) => (
					<li key={item.slug} className="rv-pagina__cartao">
						<h3>{item.titulo}</h3>
						<p>{item.detalhe}</p>
						<div className="rv-pagina__acoes">
							<Link className="rv-link" href={`/acervo/${item.slug}`}>Ler registro completo</Link>
						</div>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
			<PaginaChamada titulo="Próximas turmas" texto="Acompanhe a abertura de inscrições pelo Instagram do EGRIC." href={INSTAGRAM} rotulo="Ver Instagram" />
		</section>
	</div>
);

export default Cursos;
