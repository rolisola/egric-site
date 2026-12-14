import Image from 'next/image';
import { galeria } from '../../content/paginas';
import { ChamadaContato, PaginaAbertura } from '../../components/pagina/pagina';

export const metadata = {
	title: 'Galeria',
	description: 'Galeria de imagens do universo das cavernas, do EGRIC.',
	alternates: { canonical: '/galeria' },
};

const rotuloDoTipo = { ilustracao: 'Ilustração IA', foto: 'Foto' };

const Galeria = () => (
	<div className="App">
		<div className="page-shell pg">
			<PaginaAbertura eyebrow={galeria.eyebrow} titulo={galeria.titulo} lead={galeria.lead} />

			<section className="pg-section container" aria-label="Imagens">
				<p className="pg-aviso" role="note">{galeria.aviso}</p>

				<ul className="pg-galeria">
					{galeria.itens.map(({ arquivo, titulo, largura, altura, tipo }) => (
						<li key={arquivo}>
							<figure className="pg-galeria__item">
								<Image
									src={`/galeria/${arquivo}`}
									alt={tipo === 'ilustracao' ? `Ilustração gerada por IA: ${titulo}` : titulo}
									width={largura}
									height={altura}
									sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
								/>
								<figcaption>
									<span>{titulo}</span>
									<span className="pg-galeria__selo">{rotuloDoTipo[tipo]}</span>
								</figcaption>
							</figure>
						</li>
					))}
				</ul>
			</section>

			<ChamadaContato
				titulo="Tem fotos de expedições do EGRIC?"
				texto="Se você participou de atividades do grupo e quer ver suas fotos aqui, escreva para a Comissão de Marketing."
				rotulo="Enviar fotos"
			/>
		</div>
	</div>
);

export default Galeria;
