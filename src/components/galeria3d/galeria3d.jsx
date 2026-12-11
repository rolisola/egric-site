import { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { AVISO_GALERIA, FOTOS } from './fotos';
import './galeria3d.css';

const TOTAL = FOTOS.length;

const posicaoRelativa = (indice, ativo) => {
	const distancia = (indice - ativo + TOTAL) % TOTAL;
	return distancia > TOTAL / 2 ? distancia - TOTAL : distancia;
};

const estiloDoCartao = (deslocamento) => {
	const magnitude = Math.abs(deslocamento);
	return {
		transform: `translateX(${deslocamento * 230}px) translateZ(${-magnitude * 160}px) rotateY(${-deslocamento * 32}deg)`,
		opacity: magnitude > 1 ? 0.35 : 1,
		zIndex: TOTAL - magnitude,
	};
};

const Foto = ({ foto, className = '' }) => {
	const [falhou, setFalhou] = useState(false);

	if (falhou) {
		return (
			<span role="img" aria-label={foto.alt} className={`galeria3d__falha ${className}`}>
				{foto.legenda}
			</span>
		);
	}

	return <img src={foto.src} alt={foto.alt} loading="lazy" onError={() => setFalhou(true)} className={className} />;
};

const Lightbox = ({ indice, onFechar, onNavegar }) => {
	const dialogRef = useRef(null);
	const foto = FOTOS[indice];

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog && !dialog.open) dialog.showModal();
	}, []);

	const tratarTecla = (evento) => {
		if (evento.key === 'ArrowRight') onNavegar(1);
		if (evento.key === 'ArrowLeft') onNavegar(-1);
	};

	return (
		<dialog
			ref={dialogRef}
			className="galeria3d-lightbox"
			aria-label={`Foto ampliada: ${foto.legenda}`}
			onClose={onFechar}
			onKeyDown={tratarTecla}
			onClick={(evento) => {
				if (evento.target === dialogRef.current) dialogRef.current.close();
			}}
		>
			<div className="galeria3d-lightbox__corpo">
				<button type="button" className="galeria3d-lightbox__fechar" onClick={() => dialogRef.current.close()} aria-label="Fechar">
					<FaTimes aria-hidden="true" />
				</button>
				<button type="button" className="galeria3d-lightbox__seta" onClick={() => onNavegar(-1)} aria-label="Foto anterior">
					<FaChevronLeft aria-hidden="true" />
				</button>
				<figure className="galeria3d-lightbox__figura">
					<Foto foto={foto} className="galeria3d-lightbox__imagem" />
					<figcaption>{foto.legenda}</figcaption>
				</figure>
				<button type="button" className="galeria3d-lightbox__seta" onClick={() => onNavegar(1)} aria-label="Próxima foto">
					<FaChevronRight aria-hidden="true" />
				</button>
			</div>
		</dialog>
	);
};

const Galeria3D = () => {
	const [ativo, setAtivo] = useState(0);
	const [ampliada, setAmpliada] = useState(null);

	const navegar = (passo) => setAtivo((atual) => (atual + passo + TOTAL) % TOTAL);

	const tratarTeclado = (evento) => {
		if (evento.key === 'ArrowRight') navegar(1);
		if (evento.key === 'ArrowLeft') navegar(-1);
	};

	const tratarCartao = (indice) => {
		if (indice === ativo) {
			setAmpliada(indice);
			return;
		}
		setAtivo(indice);
	};

	return (
		<div className="galeria3d">
			<div className="galeria3d__abas" role="tablist" aria-label="Categorias da galeria">
				{FOTOS.map((foto, indice) => (
					<button
						key={foto.id}
						type="button"
						role="tab"
						aria-selected={indice === ativo}
						className={`galeria3d__aba ${indice === ativo ? 'is-ativa' : ''}`}
						onClick={() => setAtivo(indice)}
					>
						{foto.categoria}
					</button>
				))}
			</div>

			<div className="galeria3d__palco" tabIndex={0} onKeyDown={tratarTeclado} aria-roledescription="carrossel" aria-label="Galeria 3D">
				<ul className="galeria3d__trilho">
					{FOTOS.map((foto, indice) => {
						const deslocamento = posicaoRelativa(indice, ativo);
						const ehAtiva = deslocamento === 0;
						return (
							<li
								key={foto.id}
								className={`galeria3d__cartao ${ehAtiva ? 'is-ativa' : ''}`}
								style={estiloDoCartao(deslocamento)}
							>
								<button
									type="button"
									className="galeria3d__botao"
									onClick={() => tratarCartao(indice)}
									aria-label={ehAtiva ? `Ampliar: ${foto.legenda}` : `Mostrar: ${foto.legenda}`}
									tabIndex={ehAtiva ? 0 : -1}
								>
									<Foto foto={foto} className="galeria3d__imagem" />
								</button>
							</li>
						);
					})}
				</ul>
			</div>

			<div className="galeria3d__controles">
				<button type="button" className="galeria3d__seta" onClick={() => navegar(-1)} aria-label="Foto anterior">
					<FaChevronLeft aria-hidden="true" />
				</button>
				<p className="galeria3d__legenda" aria-live="polite">
					{FOTOS[ativo].legenda} <span>{ativo + 1} / {TOTAL}</span>
				</p>
				<button type="button" className="galeria3d__seta" onClick={() => navegar(1)} aria-label="Próxima foto">
					<FaChevronRight aria-hidden="true" />
				</button>
			</div>

			<p className="galeria3d__aviso">{AVISO_GALERIA}</p>

			{ampliada !== null && (
				<Lightbox
					indice={ampliada}
					onFechar={() => setAmpliada(null)}
					onNavegar={(passo) => setAmpliada((atual) => (atual + passo + TOTAL) % TOTAL)}
				/>
			)}
		</div>
	);
};

export default Galeria3D;
