'use client';

import { PaginaCabecalho, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { CURSOS } from '../../content/paginas';

const Cursos = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...CURSOS.cabecalho} />

		<PaginaSecao id="cursos-disponiveis" titulo="Cursos disponíveis">
			<ul className="rv-pagina__cartoes">
				{CURSOS.lista.map((curso) => (
					<li key={curso.id} id={curso.id} className="rv-pagina__cartao">
						<h3>{curso.titulo}</h3>
						<p>{curso.descricao}</p>
						<p>
							<strong>Para quem:</strong> {curso.publico}
						</p>
						<p>
							<strong>Conteúdo</strong>
						</p>
						<ul className="rv-pagina__lista">
							{curso.conteudo.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="como-funciona" titulo={CURSOS.comoFunciona.titulo} clara>
			<PaginaTexto paragrafos={CURSOS.comoFunciona.paragrafos} />
		</PaginaSecao>
	</div>
);

export default Cursos;
