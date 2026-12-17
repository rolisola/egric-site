'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuX } from 'react-icons/lu';
import './visor.css';

const limitarAmpliacao = ({ currentTarget: foto }) => {
	foto.style.maxWidth = `${foto.naturalWidth * 1.5}px`;
	foto.style.maxHeight = `${foto.naturalHeight * 1.5}px`;
};

export const Visor = ({ fotos, inicial, aoFechar, rotulo = 'Visualizador de fotos' }) => {
	const [indice, setIndice] = useState(inicial);
	const caixa = useRef(null);
	const legenda = useRef(null);
	const toque = useRef(null);
	const foto = fotos[indice];

	const mudar = (passo) => {
		if (fotos.length === 1) return;
		legenda.current.scrollTop = 0;
		setIndice((atual) => (atual + passo + fotos.length) % fotos.length);
	};

	useEffect(() => {
		caixa.current.showModal();
	}, []);

	const aoTeclar = (evento) => {
		if (evento.key === 'ArrowRight') mudar(1);
		if (evento.key === 'ArrowLeft') mudar(-1);
	};

	const aoDeslizar = (evento) => {
		if (!toque.current) return;
		const dx = evento.changedTouches[0].clientX - toque.current.clientX;
		const dy = evento.changedTouches[0].clientY - toque.current.clientY;
		if (Math.abs(dx) > Math.max(48, Math.abs(dy))) mudar(dx < 0 ? 1 : -1);
		toque.current = null;
	};

	const temDetalhe = foto.detalhe !== undefined && foto.detalhe !== null && foto.detalhe !== '';
	const mostrarDetalhe = temDetalhe && !foto.titulo.includes(String(foto.detalhe));

	return (
		<dialog ref={caixa} className="rv-caixa" aria-label={rotulo} onClose={aoFechar}
			onClick={(evento) => { if (evento.target === caixa.current) caixa.current.close(); }}
			onKeyDown={aoTeclar}>
			<button type="button" className="rv-redondo rv-caixa__fechar"
				onClick={() => caixa.current.close()} aria-label="Fechar"><LuX /></button>
			<div className="rv-caixa__conteudo"
				onTouchStart={(evento) => { toque.current = evento.touches.length === 1 ? evento.touches[0] : null; }}
				onTouchEnd={aoDeslizar}>
				<Image key={foto.chave} src={foto.src} alt={foto.alt || foto.titulo} unoptimized onLoad={limitarAmpliacao}
					loading="eager" width={1024} height={768} />
				<div className="rv-caixa__barra">
					<div ref={legenda} className="rv-caixa__legenda" role="region" aria-label="Legenda e autoria"
						tabIndex={0} aria-live="polite" aria-atomic="true">
						<h3>
							{foto.titulo}
							{mostrarDetalhe && <span> · {foto.detalhe}</span>}
						</h3>
						{foto.descricao && <p>{foto.descricao}</p>}
						{foto.credito && (
							foto.fonte ? (
								<a href={foto.fonte} target="_blank" rel="noopener noreferrer">
									{foto.credito} <LuArrowUpRight aria-hidden="true" />
								</a>
							) : (
								<span className="rv-caixa__credito">{foto.credito}</span>
							)
						)}
					</div>
					{fotos.length > 1 && (
						<div className="rv-caixa__controles">
							<button type="button" className="rv-redondo" onClick={() => mudar(-1)} aria-label="Foto anterior"><LuArrowLeft /></button>
							<span>{indice + 1} / {fotos.length}</span>
							<button type="button" className="rv-redondo" onClick={() => mudar(1)} aria-label="Próxima foto"><LuArrowRight /></button>
						</div>
					)}
				</div>
			</div>
		</dialog>
	);
};
