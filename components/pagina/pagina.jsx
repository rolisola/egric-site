'use client';

import Link from 'next/link';
import '../../styles/fonts.css';
import './pagina.css';

export const PaginaCabecalho = ({ eyebrow, titulo, lead }) => (
	<header className="rv-pagina__cabecalho">
		<div className="rv-wrap">
			<p className="rv-pagina__eyebrow">{eyebrow}</p>
			<h1>{titulo}</h1>
			<p className="rv-intro">{lead}</p>
		</div>
	</header>
);

export const PaginaSecao = ({ id, titulo, clara = false, children }) => (
	<section
		id={id}
		className={`rv-secao rv-pagina__secao${clara ? ' rv-pagina__secao--clara' : ''}`}
		aria-labelledby={`${id}-titulo`}
	>
		<div className="rv-wrap">
			<h2 id={`${id}-titulo`}>{titulo}</h2>
			{children}
		</div>
	</section>
);

export const PaginaTexto = ({ paragrafos }) => (
	<div className="rv-pagina__texto">
		{paragrafos.map((paragrafo) => (
			<p key={paragrafo}>{paragrafo}</p>
		))}
	</div>
);

export const PaginaChamada = ({ titulo, texto, rotulo, to, href }) => {
	const classe = 'rv-botao rv-botao--claro';
	return (
		<div className="rv-wrap">
			<aside className="rv-pagina__chamada">
				<div>
					<h2>{titulo}</h2>
					<p>{texto}</p>
				</div>
				{to ? (
					<Link className={classe} href={to}>{rotulo}</Link>
				) : (
					<a className={classe} href={href} target="_blank" rel="noopener noreferrer">{rotulo}</a>
				)}
			</aside>
		</div>
	);
};
