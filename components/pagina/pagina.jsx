import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

/** Abertura padrão das páginas internas: eyebrow, título e frase de apoio. */
export const PaginaAbertura = ({ eyebrow, titulo, lead }) => (
	<header className="pg-hero container">
		<span className="pg-eyebrow">{eyebrow}</span>
		<h1>{titulo}</h1>
		<p className="pg-lead">{lead}</p>
	</header>
);

/** Seção com título; `id` permite links diretos (#...) */
export const Secao = ({ id, titulo, intro, children }) => (
	<section id={id} className="pg-section container" aria-labelledby={id ? `${id}-titulo` : undefined}>
		<h2 id={id ? `${id}-titulo` : undefined} className="pg-section__titulo">{titulo}</h2>
		{intro && <p className="pg-section__intro">{intro}</p>}
		{children}
	</section>
);

/** Chamada final que leva ao formulário de contato da Home. */
export const ChamadaContato = ({ titulo, texto, rotulo = 'Fale com o EGRIC' }) => (
	<section className="pg-cta container">
		<div className="pg-cta__caixa">
			<div>
				<h2>{titulo}</h2>
				<p>{texto}</p>
			</div>
			<Link href="/#contato" className="btn btn-primary">
				{rotulo} <FaArrowRight className="icon" aria-hidden="true" />
			</Link>
		</div>
	</section>
);

export const ListaMarcadores = ({ itens }) => (
	<ul className="pg-lista">
		{itens.map((item) => (
			<li key={item}>{item}</li>
		))}
	</ul>
);
