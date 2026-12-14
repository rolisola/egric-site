import Link from 'next/link';
import { contatoEgric, comissoes, sobre } from '../../content/paginas';
import { ChamadaContato, PaginaAbertura, Secao } from '../../components/pagina/pagina';

export const metadata = {
	title: 'Sobre o EGRIC',
	description:
		'Conheça o Espeleo Grupo Rio Claro (EGRIC), sociedade civil sem fins lucrativos fundada em 1979 em Rio Claro - SP, dedicada ao estudo e à preservação das cavernas.',
	alternates: { canonical: '/aboutus' },
};

const AboutUs = () => (
	<div className="App">
		<div className="page-shell pg">
			<PaginaAbertura eyebrow={sobre.eyebrow} titulo={sobre.titulo} lead={sobre.lead} />

			<section className="pg-section container" aria-label="O EGRIC em números">
				<ul className="pg-numeros">
					{sobre.numeros.map(({ valor, rotulo }) => (
						<li key={rotulo}>
							<strong>{valor}</strong>
							<span>{rotulo}</span>
						</li>
					))}
				</ul>
			</section>

			<Secao id="historia" titulo="Nossa história">
				<div className="pg-prosa">
					{sobre.historia.map((paragrafo) => (
						<p key={paragrafo}>{paragrafo}</p>
					))}
				</div>
			</Secao>

			<Secao id="proposito" titulo="O que nos move" intro="Quatro verbos resumem a razão de existir do grupo.">
				<ul className="pg-grid">
					{sobre.pilares.map(({ titulo, texto }) => (
						<li key={titulo} className="card">
							<h3>{titulo}</h3>
							<p>{texto}</p>
						</li>
					))}
				</ul>
			</Secao>

			<Secao id="organizacao" titulo="Como nos organizamos" intro="O trabalho do grupo é dividido em comissões.">
				<ul className="pg-grid">
					{comissoes.map(({ id, nome }) => (
						<li key={id} className="card card--interactive">
							<h3>
								<Link href={`/comissoes#${id}`} className="link-destaque">{nome}</Link>
							</h3>
						</li>
					))}
				</ul>
			</Secao>

			<Secao id="onde-estamos" titulo="Onde estamos">
				<div className="pg-duas-colunas">
					<div className="pg-prosa">
						<p>
							A sede do EGRIC fica em Rio Claro, no interior de São Paulo. Para falar com o grupo, use o formulário do
							site, o e-mail ou o telefone.
						</p>
					</div>
					<address className="pg-contato-dados">
						{contatoEgric.endereco.map((linha) => (
							<span key={linha}>{linha}</span>
						))}
						<a href={`mailto:${contatoEgric.email}`}>{contatoEgric.email}</a>
						<a href={`tel:${contatoEgric.telefoneLink}`}>{contatoEgric.telefone}</a>
					</address>
				</div>
			</Secao>

			<ChamadaContato
				titulo="Quer conhecer o grupo de perto?"
				texto="Escreva para o EGRIC e conte o que você procura: curso, expedição, parceria ou só curiosidade."
			/>
		</div>
	</div>
);

export default AboutUs;
