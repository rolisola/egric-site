import Link from 'next/link';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { PaginaCabecalho, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { GradeDeFotos } from '../../components/visor/grade-de-fotos';
import { fotoDeImagem } from '../../lib/fotos';

const AcervoPost = ({ post }) => (
	<article className="rv-pagina">
		<PaginaCabecalho
			eyebrow={`Acervo · ${post.dataFormatada}`}
			titulo={post.titulo}
			lead={post.lugares ? `Locais: ${post.lugares}` : 'Registro histórico do antigo blog do EGRIC (2011–2015).'}
			imagem="santana-1981"
		/>

		<PaginaSecao id="conteudo-registro" titulo="Registro original">
			<div className="rv-pagina__texto">
				<p className="rv-pagina__nota">
					Publicado em {post.dataFormatada} · Tema: {post.tema}
					{post.categorias.length > 0 && ` · Categorias: ${post.categorias.join(', ')}`}
				</p>
				{post.paragrafos.length > 0 ? (
					<PaginaTexto paragrafos={post.paragrafos} />
				) : (
					<p>{post.resumo}</p>
				)}
			</div>

			{post.links.length > 0 && (
				<div style={{ marginTop: '2rem' }}>
					<h3>Links referenciados</h3>
					<ul className="rv-pagina__lista" style={{ marginTop: '.75rem' }}>
						{post.links.map((item) => (
							<li key={item.url}>
								<a className="rv-link" href={item.url} target="_blank" rel="noopener noreferrer">
									{item.rotulo} <LuArrowUpRight aria-hidden="true" />
								</a>
							</li>
						))}
					</ul>
				</div>
			)}

			<p className="rv-pagina__nota" style={{ marginTop: '2rem' }}>
				<Link className="rv-link" href="/acervo">
					<LuArrowLeft aria-hidden="true" /> Voltar para o acervo histórico
				</Link>
				{' · '}
				<a className="rv-link" href={post.urlOriginal} target="_blank" rel="noopener noreferrer">
					Ver publicação original no WordPress <LuArrowUpRight aria-hidden="true" />
				</a>
			</p>
		</PaginaSecao>

		{post.imagens.length > 0 && (
			<PaginaSecao id="fotos-registro" titulo={`Fotografias (${post.imagens.length})`} clara>
				<GradeDeFotos
					fotos={post.imagens.map((img) => fotoDeImagem(img, { detalhe: post.dataFormatada }))}
					rotulo={post.titulo}
				/>
			</PaginaSecao>
		)}
	</article>
);

export default AcervoPost;
