'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PaginaCabecalho, PaginaSecao } from '../../components/pagina/pagina';
import { LuBookOpen, LuDownload } from 'react-icons/lu';
import { CARTILHAS, EMAIL } from '../../content/paginas';

// Os PDFs ficam fora do Git. Consulta apenas os cabeçalhos, sem baixar os arquivos.
const Arquivo = ({ pdf, titulo }) => {
	const [tamanho, setTamanho] = useState(null);
	const [ausente, setAusente] = useState(false);

	useEffect(() => {
		const controle = new AbortController();
		fetch(pdf, { method: 'HEAD', signal: controle.signal })
			.then((resposta) => {
				if (resposta.status === 404 || resposta.headers.get('content-type')?.includes('text/html')) {
					setAusente(true);
				} else if (resposta.ok && Number(resposta.headers.get('content-length')) > 0) {
					setTamanho(Number(resposta.headers.get('content-length')) / 1e6);
				}
			})
			.catch(() => { /* Sem suporte a HEAD, preserva os links diretos. */ });
		return () => controle.abort();
	}, [pdf]);

	if (ausente) {
		return <a className="rv-link" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Cartilha — ' + titulo)}`}>Solicitar PDF por e-mail</a>;
	}
	return (
		<div className="rv-pagina__acoes">
			<a className="rv-botao rv-botao--claro" href={pdf} target="_blank" rel="noopener noreferrer">
				<LuBookOpen aria-hidden="true" /> Ler online
			</a>
			<a className="rv-link" href={pdf} download>
				<LuDownload aria-hidden="true" /> Baixar PDF
			</a>
			{tamanho && <small>{tamanho.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB</small>}
		</div>
	);
};

// Capa da cartilha; se o arquivo não existir, mostra o template.
const Capa = ({ src }) => {
	const [atual, setAtual] = useState(src);
	return <img className="rv-pagina__capa" src={atual} alt="" loading="lazy" onError={() => setAtual('/cartilhas/capas/template.webp')} />;
};

const Cartilhas = () => (
	<div className="rv-pagina">
		<PaginaCabecalho {...CARTILHAS.cabecalho} />

		<PaginaSecao id="lista-cartilhas" titulo="Leia e baixe">
			<ul className="rv-pagina__cartoes">
				{CARTILHAS.lista.map((cartilha, indice) => (
					<li key={cartilha.id} id={`cartilha-${cartilha.id}`} className="rv-pagina__cartao">
						<span className="rv-pagina__numero" aria-hidden="true">
							{String(indice + 1).padStart(2, '0')}
						</span>
						<Capa src={cartilha.capa} />
						<h3>{cartilha.titulo}</h3>
						<p>{cartilha.descricao}</p>
						<Arquivo pdf={cartilha.pdf} titulo={cartilha.titulo} />
					</li>
				))}
			</ul>
			<p className="rv-pagina__nota">{CARTILHAS.nota}</p>
		</PaginaSecao>

		<PaginaSecao id="apostilas-acervo" titulo={CARTILHAS.apostilas.titulo} clara>
			<p className="rv-intro">{CARTILHAS.apostilas.descricao}</p>
			<ul className="rv-pagina__cartoes">
				{CARTILHAS.apostilas.itens.map((apostila) => (
					<li key={apostila.id} className="rv-pagina__cartao">
						<Image src={apostila.capa} alt={apostila.alt} width={451} height={633} unoptimized style={{ width: '100%', maxWidth: '220px', height: 'auto', borderRadius: '8px' }} />
						<h3>{apostila.titulo}</h3>
						<div className="rv-pagina__acoes">
							<a className="rv-link" href={`mailto:${EMAIL}?subject=${encodeURIComponent(apostila.titulo)}`}>
								Solicitar por e-mail
							</a>
						</div>
					</li>
				))}
			</ul>
			<p className="rv-pagina__nota">
				Publicações e registros históricos de eventos também podem ser consultados no{' '}
				<Link className="rv-link" href="/acervo">Acervo histórico (2011–2015)</Link>.
			</p>
		</PaginaSecao>
	</div>
);

export default Cartilhas;
