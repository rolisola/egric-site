'use client';

import Image from 'next/image';
import { LuMaximize2 } from 'react-icons/lu';
import useVisor from '../../hooks/useVisor';
import { Visor } from './visor';
import './grade-de-fotos.css';

export const GradeDeFotos = ({ fotos, rotulo, completa = true }) => {
	const { aberto, abrir, fechar } = useVisor();

	return (
		<>
			<div className={`rv-galeria${completa ? ' rv-galeria--completa' : ''}`}>
				{fotos.map((foto, indice) => (
					<button
						key={foto.chave}
						type="button"
						className="rv-galeria__item"
						onClick={(evento) => abrir(indice, evento)}
						aria-label={`Ampliar ${foto.titulo}`}
						aria-haspopup="dialog"
					>
						<Image src={foto.src} alt={foto.alt || foto.titulo} unoptimized fill />
						<LuMaximize2 className="rv-foto__ampliar" aria-hidden="true" />
						<span className="rv-galeria__legenda">
							{foto.detalhe && <span>{foto.detalhe}</span>}
							<b>{foto.titulo}</b>
						</span>
					</button>
				))}
			</div>
			{aberto !== null && <Visor fotos={fotos} inicial={aberto} aoFechar={fechar} rotulo={rotulo} />}
		</>
	);
};
