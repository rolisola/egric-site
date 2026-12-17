import Link from 'next/link';
import { LuArrowUpRight, LuPlay } from 'react-icons/lu';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../components/pagina/pagina';
import DiarioDeCampo from '../../components/diario-de-campo/diario-de-campo';
import { GradeDeFotos } from '../../components/visor/grade-de-fotos';
import { fotoDeImagem } from '../../lib/fotos';
import { GALERIA, INSTAGRAM } from '../../content/paginas';
import { REELS } from '../../content/diario';
import './galeria.css';

const VIDEOS = [...REELS, ...GALERIA.videosAcervo];

const Galeria = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...GALERIA.cabecalho} />
		<DiarioDeCampo completo />
		<PaginaSecao id="arquivo-fotos" titulo={GALERIA.fotosAntigas.titulo} clara>
			<p className="rv-intro">{GALERIA.fotosAntigas.descricao}</p>
			<GradeDeFotos
				fotos={GALERIA.fotosAntigas.itens.map((img) => fotoDeImagem(img, { detalhe: img.credito }))}
				rotulo={GALERIA.fotosAntigas.titulo}
			/>
			<p className="rv-pagina__nota">
				Veja todos os 39 registros completos de expedições e cursos no{' '}
				<Link className="rv-link" href="/acervo">Acervo histórico (2011–2015)</Link>.
			</p>
		</PaginaSecao>
		<PaginaSecao id="videos" titulo="Vídeos de campo, sede e EGRIC TV">
			<p className="rv-intro">Escolha um vídeo para assistir no Instagram, no YouTube ou no acervo.</p>
			<ul className="rv-videos">
				{VIDEOS.map(({ titulo, descricao, perfil, data, fonte }) => (
					<li key={fonte}>
						<a href={fonte} target="_blank" rel="noopener noreferrer">
							<LuPlay aria-hidden="true" />
							<span>
								<small>{perfil} · {data}</small>
								<strong>{titulo}</strong>
								{descricao}
							</span>
							<LuArrowUpRight aria-hidden="true" />
						</a>
					</li>
				))}
			</ul>
		</PaginaSecao>
		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
			<PaginaChamada
				titulo="Acompanhe no Instagram"
				texto="Publicamos fotos de campo, novidades e datas dos cursos no nosso perfil."
				rotulo="Abrir o Instagram"
				href={INSTAGRAM}
			/>
		</section>
	</div>
);

export default Galeria;
