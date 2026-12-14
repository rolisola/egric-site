import { cursos } from '../../content/paginas';
import { ChamadaContato, ListaMarcadores, PaginaAbertura, Secao } from '../../components/pagina/pagina';

export const metadata = {
	title: 'Cursos',
	description:
		'Cursos de introdução à espeleologia e de topografia de cavernas, ministrados pelo EGRIC em Rio Claro - SP.',
	alternates: { canonical: '/cursos' },
};

const Cursos = () => (
	<div className="App">
		<div className="page-shell pg">
			<PaginaAbertura eyebrow={cursos.eyebrow} titulo={cursos.titulo} lead={cursos.lead} />

			<section className="pg-section container" aria-label="Cursos oferecidos">
				<div className="pg-grid pg-grid--2">
					{cursos.lista.map(({ id, etapa, nome, resumo, conteudo }) => (
						<article key={id} id={id} className="card">
							<span className="pg-eyebrow">{etapa}</span>
							<h2 className="pg-card-titulo">{nome}</h2>
							<p>{resumo}</p>
							<p className="pg-rotulo">O que você vê no curso</p>
							<ListaMarcadores itens={conteudo} />
						</article>
					))}
				</div>
			</section>

			<Secao id="como-funciona" titulo="Como funcionam os cursos">
				<ul className="pg-grid">
					{cursos.comoFunciona.map(({ titulo, texto }) => (
						<li key={titulo} className="card">
							<h3>{titulo}</h3>
							<p>{texto}</p>
						</li>
					))}
				</ul>
			</Secao>

			<ChamadaContato
				titulo="Quer fazer um curso?"
				texto="Datas, inscrições e valores são confirmados diretamente com o grupo. Mande uma mensagem e o EGRIC responde pelo e-mail informado."
				rotulo="Falar com o EGRIC"
			/>
		</div>
	</div>
);

export default Cursos;
