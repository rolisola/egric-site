import Galeria3D from '../../components/galeria3d/galeria3d';
import Reveal from '../../components/reveal/reveal';
import './galeria.css';

const Galeria = () => {
	return (
		<div className="App">
			<main className="main-content">
				<section id="galeria" className="page-shell galeria-section">
					<div className="container">
						<Reveal className="page-header">
							<h1>Galeria</h1>
							<p className="subtitle">O mundo lá embaixo: da boca da caverna à vida na escuridão.</p>
						</Reveal>
						<Reveal>
							<Galeria3D />
						</Reveal>
					</div>
				</section>
			</main>
		</div>
	);
};

export default Galeria;
