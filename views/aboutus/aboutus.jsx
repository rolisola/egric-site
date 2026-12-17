'use client';

import Link from 'next/link';
import { PaginaCabecalho, PaginaChamada, PaginaSecao, PaginaTexto } from '../../components/pagina/pagina';
import { FotoDeCampo } from '../../components/diario-de-campo/foto-de-campo';
import { SOBRE } from '../../content/paginas';

const AboutUs = () => (
	<div className="rv-pagina rv-sobre">
		<PaginaCabecalho {...SOBRE.cabecalho} />

		<PaginaSecao id="historia" titulo={SOBRE.historia.titulo}>
			<FotoDeCampo cena="santana-1981" legenda="Caverna Santana · 1981" />
			<div className="rv-pagina__texto">
				<PaginaTexto paragrafos={SOBRE.historia.paragrafos} />
				<p className="rv-pagina__nota">
					{SOBRE.historia.fonteExterna.texto}{' '}
					<a className="rv-link" href={SOBRE.historia.fonteExterna.url} target="_blank" rel="noopener noreferrer">
						{SOBRE.historia.fonteExterna.rotulo}
					</a>
					.
				</p>
			</div>
		</PaginaSecao>

		<PaginaSecao id="objetivos" titulo={SOBRE.objetivos.titulo} clara>
			<ul className="rv-pagina__lista">
				{SOBRE.objetivos.itens.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</PaginaSecao>

		<PaginaSecao id="rede" titulo={SOBRE.rede.titulo}>
			<PaginaTexto paragrafos={SOBRE.rede.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="encontros" titulo={SOBRE.encontros.titulo} clara>
			<PaginaTexto paragrafos={SOBRE.encontros.paragrafos} />
		</PaginaSecao>

		<PaginaSecao id="historico" titulo={SOBRE.historico.titulo}>
			<div className="rv-pagina__texto">
				<p>{SOBRE.historico.reunioesAntigas}</p>
				<p>
					<Link className="rv-link" href="/acervo">Explorar o acervo histórico (2011–2015)</Link>
				</p>
			</div>
			<ul className="rv-pagina__cartoes">
				<li className="rv-pagina__cartao">
					<h3>{SOBRE.historico.diretoriaAtual.gestao}</h3>
					<p>{SOBRE.historico.diretoriaAtual.eleicao}</p>
					<ul className="rv-pagina__lista">
						{SOBRE.historico.diretoriaAtual.membros.map((membro) => (
							<li key={membro}>{membro}</li>
						))}
					</ul>
					<p className="rv-pagina__nota">
						Fonte:{' '}
						<a className="rv-link" href={SOBRE.historico.diretoriaAtual.fonte} target="_blank" rel="noopener noreferrer">
							Instagram do EGRIC
						</a>
					</p>
				</li>
			</ul>
			<h3>Gestões anteriores</h3>
			<ul className="rv-pagina__cartoes rv-pagina__cartoes--dupla">
				{SOBRE.historico.diretorias.map((dir) => (
					<li key={dir.gestao} className="rv-pagina__cartao">
						<h3>{dir.gestao}</h3>
						<ul className="rv-pagina__lista">
							{dir.membros.map((membro) => (
								<li key={membro}>{membro}</li>
							))}
						</ul>
						{dir.fonte && (
							<p className="rv-pagina__nota">
								Fonte:{' '}
								<a className="rv-link" href={dir.fonte} target="_blank" rel="noopener noreferrer">
									Beautiful Brazil
								</a>
							</p>
						)}
					</li>
				))}
			</ul>
		</PaginaSecao>

		<section className="rv-secao rv-pagina__secao rv-pagina__secao--clara">
			<PaginaChamada titulo="Venha a uma reunião" texto="As reuniões são abertas. Você pode começar mesmo sem experiência em campo." to="/#participe" rotulo="Como participar" />
		</section>
	</div>
);

export default AboutUs;
