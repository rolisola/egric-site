'use client';

import { anosDeEspeleologia } from '../../shared/caverna';
import './quem-somos.css';

const QuemSomos = () => {
	const anos = anosDeEspeleologia();

	return (
		<section className="rv-secao rv-quem-somos" id="quem-somos" aria-labelledby="rv-quem-somos-titulo">
			<div className="rv-wrap rv-quem-somos__grade">
				<div>
					<h2 id="rv-quem-somos-titulo">{anos} anos de espeleologia em Rio Claro</h2>
					<p className="rv-intro">
						Um grupo aberto, que leva para dentro das cavernas a curiosidade científica e o cuidado com o que encontra lá.
					</p>
				</div>

				<div className="rv-quem-somos__prosa">
					<p>
						O Espeleo Grupo Rio Claro foi fundado em 5 de maio de 1979. Desde então, dedica-se ao reconhecimento, à
						pesquisa e à exploração científica das cavidades naturais, sem perder de vista a preservação da natureza e
						do meio ambiente.
					</p>
					<p>
						Somos uma sociedade civil sem fins lucrativos, filiada à Sociedade Brasileira de Espeleologia (SBE). Nos
						reunimos na UNESP, campus de Rio Claro, e as reuniões são abertas: qualquer pessoa pode participar.
					</p>
					<p>
						Trabalhamos em rede com outros grupos de espeleologia, como SBAE, EPA e Espeleo Mergulho Voluntário (EMV),
						em expedições, intercâmbios técnicos e na defesa das cavernas brasileiras.
					</p>

					<figure className="rv-ficha">
						<figcaption className="rv-ficha__titulo">Ficha do grupo</figcaption>
						<dl>
							<dt>Fundação</dt>
							<dd>5 de maio de 1979</dd>
							<dt>Cidade</dt>
							<dd>Rio Claro, SP</dd>
							<dt>Natureza</dt>
							<dd>Sociedade civil sem fins lucrativos</dd>
							<dt>Filiação</dt>
							<dd>Sociedade Brasileira de Espeleologia (SBE)</dd>
							<dt>Reuniões</dt>
							<dd>Quartas-feiras, 18h, UNESP Rio Claro</dd>
							<dt>Em atividade</dt>
							<dd>{anos} anos</dd>
						</dl>
					</figure>
				</div>
			</div>
		</section>
	);
};

export default QuemSomos;
