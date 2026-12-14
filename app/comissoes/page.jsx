import Link from 'next/link';
import { comissoes, comissoesPagina } from '../../content/paginas';
import { ChamadaContato, ListaMarcadores, PaginaAbertura } from '../../components/pagina/pagina';

export const metadata = {
	title: 'Comissões',
	description:
		'Conheça as comissões e grupos de trabalho do EGRIC: cursos, educação, marketing e técnica científica.',
	alternates: { canonical: '/comissoes' },
};

const Comissoes = () => (
	<div className="App">
		<div className="page-shell pg">
			<PaginaAbertura eyebrow={comissoesPagina.eyebrow} titulo={comissoesPagina.titulo} lead={comissoesPagina.lead} />

			<section className="pg-section container" aria-label="Comissões do EGRIC">
				<div className="pg-grid pg-grid--2">
					{comissoes.map(({ id, nome, resumo, atividades, link }) => (
						<article key={id} id={id} className="card">
							<h2 className="pg-card-titulo">{nome}</h2>
							<p>{resumo}</p>
							<p className="pg-rotulo">Atividades</p>
							<ListaMarcadores itens={atividades} />
							{link && (
								<Link href={link.href} className="pg-card-link">{link.rotulo}</Link>
							)}
						</article>
					))}
				</div>
			</section>

			<ChamadaContato titulo={comissoesPagina.participe.titulo} texto={comissoesPagina.participe.texto} rotulo="Quero participar" />
		</div>
	</div>
);

export default Comissoes;
