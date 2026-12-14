import { useEffect, useState } from 'react';
import { FaCopy, FaFacebookF, FaInstagram, FaLink, FaMapMarkerAlt, FaYoutube } from 'react-icons/fa';
import './canais.css';

const EMAIL = 'egric.espeleogrupo@gmail.com';

const CANAIS = [
	{ nome: 'Instagram', descricao: '@egric_sp, novidades, cursos e expedições', url: 'https://www.instagram.com/egric_sp/', Icone: FaInstagram },
	{ nome: 'Facebook', descricao: 'EGRIC, Espeleo Grupo Rio Claro', url: 'https://www.facebook.com/espeleologiaegric/', Icone: FaFacebookF },
	{ nome: 'YouTube', descricao: 'Vídeos do grupo', url: 'https://www.youtube.com/channel/UC6KR8Aue2iU_RJ6Zy5ploCQ', Icone: FaYoutube },
	{ nome: 'Todos os links', descricao: 'Formulários, camiseta e redes no Linktree', url: 'https://linktr.ee/Egric', Icone: FaLink },
];

const Canais = () => {
	const [situacao, setSituacao] = useState('');

	useEffect(() => {
		if (!situacao) return undefined;
		const temporizador = setTimeout(() => setSituacao(''), 3500);
		return () => clearTimeout(temporizador);
	}, [situacao]);

	const copiarEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setSituacao('E-mail copiado.');
		} catch {
			setSituacao('Não foi possível copiar. Selecione o endereço acima.');
		}
	};

	return (
		<div className="rv-canais">
			<div className="rv-canais__email">
				<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
				<button type="button" className="rv-botao rv-botao--contorno" onClick={copiarEmail}>
					<FaCopy aria-hidden="true" /> Copiar e-mail
				</button>
			</div>
			<p className="rv-canais__situacao" aria-live="polite">
				{situacao}
			</p>

			<p className="rv-canais__endereco">
				<FaMapMarkerAlt aria-hidden="true" />
				<span>
					UNESP, campus Rio Claro
					<br />
					Av. 24 A, 1515, Bela Vista, Rio Claro, SP
				</span>
			</p>

			<ul className="rv-canais__lista">
				{CANAIS.map((canal) => {
					const Icone = canal.Icone;
					return (
						<li key={canal.nome}>
							<a href={canal.url} target="_blank" rel="noopener noreferrer">
								<Icone aria-hidden="true" />
								<span>
									<b>{canal.nome}</b>
									{canal.descricao}
								</span>
							</a>
						</li>
					);
				})}
			</ul>
		</div>
	);
};

export default Canais;
