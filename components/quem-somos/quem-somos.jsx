import { FotoDeCampo } from '../diario-de-campo/foto-de-campo';
import Link from 'next/link';
import { LuArrowUpRight, LuChevronDown, LuMapPin } from 'react-icons/lu';
import { anosDeEspeleologia } from '../../shared/caverna';
import './quem-somos.css';

const QuemSomos = () => (
	<section className="rv-secao rv-quem-somos" id="quem-somos" aria-labelledby="rv-quem-somos-titulo">
		<div className="rv-wrap rv-quem-somos__grade">
			<FotoDeCampo cena="arapongas" legenda={<><LuMapPin aria-hidden="true" /> Projeto Arapongas · Vale do Ribeira, 2026</>} />
			<div>
				<h2 id="rv-quem-somos-titulo">{anosDeEspeleologia()} anos de espeleologia em Rio Claro</h2>
				<p className="rv-intro">No Espeleo Grupo Rio Claro, a curiosidade pelas cavernas nos leva do campus da UNESP ao trabalho de campo.</p>
				<p>
					Desde 5 de maio de 1979, exploramos e estudamos cavidades naturais. Somos uma sociedade civil sem fins
					lucrativos, filiada à Sociedade Brasileira de Espeleologia (SBE).
				</p>
				<details>
					<summary>Quem pode participar? <LuChevronDown aria-hidden="true" /></summary>
					<p>Qualquer pessoa, mesmo sem experiência. Nossas <a href="#participe">reuniões abertas</a> acontecem às quartas-feiras, às 18h, na UNESP de Rio Claro.</p>
				</details>
				<details>
					<summary>Com quem trabalhamos? <LuChevronDown aria-hidden="true" /></summary>
					<p>Organizamos expedições e intercâmbios técnicos com outros grupos, como SBAE, EPA e Espeleo Mergulho Voluntário (EMV), em defesa das cavernas brasileiras.</p>
				</details>
				<Link href="/aboutus" className="rv-link">Nossa história <LuArrowUpRight aria-hidden="true" /></Link>
			</div>
		</div>
	</section>
);

export default QuemSomos;
