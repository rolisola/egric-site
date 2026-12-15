'use client';

import { PaginaCabecalho, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { SOBRE } from '../../content/paginas';

const AboutUs = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...SOBRE.cabecalho} />

		<PaginaSecao id="historia" titulo={SOBRE.historia.titulo}>
			<PaginaTexto paragrafos={SOBRE.historia.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="objetivos" titulo={SOBRE.objetivos.titulo} clara>
			<ul className="rv-pagina__lista">
				{SOBRE.objetivos.itens.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="rede" titulo={SOBRE.rede.titulo}>
			<PaginaTexto paragrafos={SOBRE.rede.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="encontros" titulo={SOBRE.encontros.titulo} clara>
			<PaginaTexto paragrafos={SOBRE.encontros.paragrafos} />
		</PaginaSecao>
	</div>
);

export default AboutUs;
