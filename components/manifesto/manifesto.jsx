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
					<a href="https://www.instagram.com/p/DfN2_u0RT0B/" target="_blank" rel="noopener noreferrer">
						<b>EGRIC</b>, no Dia Nacional da Espeleologia, 1º de novembro de 2026
					</a>
				</figcaption>
			</div>
		</figure>
	</section>
);

export default Manifesto;
