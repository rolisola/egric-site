'use client';

import './manifesto.css';

const Manifesto = () => (
	<section className="rv-manifesto" aria-label="Manifesto">
		<figure className="rv-wrap rv-manifesto__grade">
			<span className="rv-manifesto__barra" aria-hidden="true" />
			<div>
				<blockquote>
					<p>Proteger o patrimônio espeleológico é também o que nos constitui enquanto espeleólogos e espeleólogas.</p>
				</blockquote>
				<figcaption>
					<b>EGRIC</b>, no Dia Nacional da Espeleologia, 1º de novembro de 2026
				</figcaption>
			</div>
		</figure>
	</section>
);

export default Manifesto;
