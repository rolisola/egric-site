'use client';

import Contato from '../../components/contato/contato';
import HeroCaverna from '../../components/hero-caverna/hero-caverna';
import QuemSomos from '../../components/quem-somos/quem-somos';
import Atuacao from '../../components/atuacao/atuacao';
import Expedicoes from '../../components/expedicoes/expedicoes';
import Manifesto from '../../components/manifesto/manifesto';
import DiarioDeCampo from '../../components/diario-de-campo/diario-de-campo';
import Participe from '../../components/participe/participe';
import Canais from '../../components/canais/canais';
import '../../styles/fonts.css';
import './home.css';

const Home = () => {
	return (
		<div className="rv-home">
			<HeroCaverna />
			<QuemSomos />
			<Atuacao />
			<Expedicoes />
			<Manifesto />
			<DiarioDeCampo />
			<Participe />

			<section className="rv-secao rv-contato" id="contato" aria-labelledby="rv-contato-titulo">
				<div className="rv-wrap rv-contato__grade">
					<div>
						<h2 id="rv-contato-titulo">Fale com o EGRIC</h2>
						<p className="rv-intro">
							Parcerias, imprensa, pesquisa ou dúvidas sobre como participar: escreva para o grupo ou use o formulário.
						</p>
						<Canais />
					</div>
					<div>
						<Contato />
					</div>
				</div>
			</section>
		</div>
	);
};

export default Home;
