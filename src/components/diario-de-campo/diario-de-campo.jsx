import { useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import IlustracaoCaverna from './ilustracao-caverna';
import './diario-de-campo.css';

/*
 * Fotos ainda não estão no repositório: cada registro mostra uma arte provisória.
 * Para publicar uma foto, preencha `foto` com o caminho em public/ (ex.: "/galeria/abismo.jpg").
 */
const REGISTROS = [
	{ titulo: 'Abismo do Suíno', descricao: 'Atividades verticais na primeira expedição do Projeto Arapongas, maio de 2026.', cena: 'vertical', foto: '', credito: 'Yolanda Portella' },
	{ titulo: 'Projeto Arapongas', descricao: 'Primeiro campo de prospecção, edital Ampliando Rotas, maio de 2026.', cena: 'entrada', foto: '', credito: '' },
	{ titulo: 'Espeleomergulho', descricao: 'Expedição subaquática em Minas Gerais, setembro de 2026.', cena: 'mergulho', foto: '', credito: '' },
	{ titulo: 'PETAR', descricao: 'Parque Estadual Turístico do Alto Ribeira, São Paulo.', cena: 'salao', foto: '', credito: '' },
	{ titulo: 'Parque Estadual Intervales', descricao: 'Campo no Vale do Ribeira, fevereiro de 2026.', cena: 'galeria', foto: '', credito: 'Yolanda Portella' },
	{ titulo: 'Curso de Introdução', descricao: 'Curso de Introdução à Espeleologia, UNESP Rio Claro, abril de 2026.', cena: 'grupo', foto: '', credito: '' },
];

const legendaDoRegistro = (registro) => {
	if (registro.foto && registro.credito) return `${registro.descricao} Foto: ${registro.credito}.`;
	if (registro.foto) return registro.descricao;
	return `${registro.descricao} Ilustração provisória, a foto entra em breve.`;
};

const Arte = ({ registro, indice }) => {
	if (registro.foto) return <img src={registro.foto} alt={`${registro.titulo}. ${registro.descricao}`} loading="lazy" />;
	return <IlustracaoCaverna cena={registro.cena} semente={101 + indice * 37} />;
};

const DiarioDeCampo = () => {
	const [aberto, setAberto] = useState(null);
	const caixaRef = useRef(null);

	const abrir = (indice) => {
		setAberto(indice);
		caixaRef.current?.showModal();
	};

	const fechar = () => caixaRef.current?.close();

	const mudar = (passo) => setAberto((atual) => (atual + passo + REGISTROS.length) % REGISTROS.length);

	const aoTeclar = (evento) => {
		if (evento.key === 'ArrowRight') mudar(1);
		if (evento.key === 'ArrowLeft') mudar(-1);
	};

	const aoClicarNoFundo = (evento) => {
		if (evento.target === caixaRef.current) fechar();
	};

	const registroAberto = aberto === null ? null : REGISTROS[aberto];

	return (
		<section className="rv-secao rv-diario" id="galeria" aria-labelledby="rv-diario-titulo">
			<div className="rv-wrap">
				<h2 id="rv-diario-titulo">Diário de campo</h2>
				<p className="rv-intro">Registros das atividades do grupo. Toque em um registro para ampliar.</p>

				<div className="rv-galeria">
					{REGISTROS.map((registro, indice) => (
						<button
							key={registro.titulo}
							type="button"
							className={`rv-galeria__item${indice === 0 ? ' rv-galeria__item--destaque' : ''}`}
							onClick={() => abrir(indice)}
							aria-label={`Ampliar: ${registro.titulo}`}
						>
							<span className="rv-galeria__midia">
								<Arte registro={registro} indice={indice} />
							</span>
							{registro.foto ? null : <span className="rv-galeria__selo">Ilustração</span>}
							<span className="rv-galeria__legenda">
								<b>{registro.titulo}</b>
								{indice === 0 ? <span>{registro.descricao}</span> : null}
							</span>
						</button>
					))}
				</div>
			</div>

			<dialog
				ref={caixaRef}
				className="rv-caixa"
				aria-labelledby="rv-caixa-titulo"
				onClick={aoClicarNoFundo}
				onKeyDown={aoTeclar}
				onClose={() => setAberto(null)}
			>
				{registroAberto ? (
					<div className="rv-caixa__conteudo">
						<div className="rv-caixa__midia">
							<Arte registro={registroAberto} indice={aberto} />
						</div>
						<div className="rv-caixa__barra">
							<div>
								<h3 id="rv-caixa-titulo">{registroAberto.titulo}</h3>
								<p>{legendaDoRegistro(registroAberto)}</p>
							</div>
							<div className="rv-caixa__controles">
								<button type="button" className="rv-redondo rv-redondo--claro" onClick={() => mudar(-1)} aria-label="Registro anterior">
									<FaChevronLeft aria-hidden="true" />
								</button>
								<button type="button" className="rv-redondo rv-redondo--claro" onClick={() => mudar(1)} aria-label="Próximo registro">
									<FaChevronRight aria-hidden="true" />
								</button>
								<button type="button" className="rv-redondo rv-redondo--claro" onClick={fechar} aria-label="Fechar">
									<FaTimes aria-hidden="true" />
								</button>
							</div>
						</div>
					</div>
				) : null}
			</dialog>
		</section>
	);
};

export default DiarioDeCampo;
