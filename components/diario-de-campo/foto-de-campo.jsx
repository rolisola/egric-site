'use client';

import Image from 'next/image';
import { LuMaximize2 } from 'react-icons/lu';
import { ACERVO } from '../../content/diario';
import { fotoDeRegistro } from '../../lib/fotos';
import useVisor from '../../hooks/useVisor';
import { Visor } from '../visor/visor';
import './foto-de-campo.css';

export const FotoDeCampo = ({ cena, legenda }) => {
	const { aberto, abrir, fechar } = useVisor();
	const registro = ACERVO[cena];
	const foto = fotoDeRegistro(registro);

	return (
		<>
			<button
				type="button"
				className="rv-foto"
				aria-label={`Ver foto · ${registro.titulo}`}
				aria-haspopup="dialog"
				onClick={(evento) => abrir(0, evento)}
			>
				<Image src={registro.foto} width={800} height={600} alt={registro.descricao} unoptimized />
				<LuMaximize2 className="rv-foto__ampliar" aria-hidden="true" />
				{legenda && <span className="rv-foto__legenda">{legenda}</span>}
			</button>
			{aberto !== null && <Visor fotos={[foto]} inicial={aberto} aoFechar={fechar} rotulo={registro.titulo} />}
		</>
	);
};
