import Link from 'next/link';
import { espeleologia } from '../../content/paginas';
import { ChamadaContato, ListaMarcadores, PaginaAbertura, Secao } from '../../components/pagina/pagina';

export const metadata = {
	title: 'Espeleologia',
	description:
		'O que é espeleologia: a ciência que estuda as cavernas e demais cavidades naturais subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora.',
	alternates: { canonical: '/espeleologia' },
};

const Espeleologia = () => (
	<div className="App">
		<div className="page-shell pg">
			<PaginaAbertura eyebrow={espeleologia.eyebrow} titulo={espeleologia.titulo} lead={espeleologia.lead} />

			<Secao id="areas" titulo="O que a espeleologia estuda" intro="Seis frentes de estudo, que se cruzam em cada caverna.">
				<ul className="pg-grid">
					{espeleologia.areas.map(({ titulo, texto }) => (
						<li key={titulo} className="card">
							<h3>{titulo}</h3>
							<p>{texto}</p>
						</li>
					))}
				</ul>
			</Secao>

			<Secao id="glossario" titulo="Termos essenciais">
				<dl className="pg-glossario">
					{espeleologia.glossario.map(({ termo, definicao }) => (
						<div key={termo}>
							<dt>{termo}</dt>
							<dd>{definicao}</dd>
						</div>
					))}
				</dl>
			</Secao>

			<Secao id="conservacao" titulo={espeleologia.conservacao.titulo}>
				<div className="pg-duas-colunas">
					<div className="pg-prosa">
						{espeleologia.conservacao.texto.map((paragrafo) => (
							<p key={paragrafo}>{paragrafo}</p>
						))}
						<p>
							Quer aprofundar? Leia as <Link href="/cartilhas" className="link-destaque">cartilhas da Comissão de Educação</Link> ou
							conheça os <Link href="/cursos" className="link-destaque">cursos do EGRIC</Link>.
						</p>
					</div>
					<div className="card">
						<p className="pg-rotulo" style={{ marginTop: 0 }}>Princípios de mínimo impacto</p>
						<ListaMarcadores itens={espeleologia.conservacao.principios} />
					</div>
				</div>
			</Secao>

			<ChamadaContato
				titulo="Ficou com vontade de ir além da leitura?"
				texto="O EGRIC ensina espeleologia na prática. Pergunte sobre os próximos cursos."
				rotulo="Perguntar sobre cursos"
			/>
		</div>
	</div>
);

export default Espeleologia;
