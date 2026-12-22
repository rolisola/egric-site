'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ACERVO } from '../../content/diario';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuCamera, LuFlashlight, LuPlus, LuX } from 'react-icons/lu';
import { MORCEGO_CORPO, MORCEGO_ORELHAS } from '../../shared/morcego';
import './exploracao.css';

const pontos = [
	{
		nome: 'Estalactites', cena: 'estalactites-santana', x: 57, y: 29,
		texto: 'Olhe para o teto. A água que se infiltra pelas fissuras da rocha deposita minerais, gota a gota. Com o tempo, essas formações crescem em direção ao chão.',
	},
	{
		nome: 'Morcegos', cena: 'morcegos', x: 72, y: 31,
		texto: 'A caverna serve de abrigo para os morcegos. Ao sair para buscar alimento, eles podem trazer nutrientes de volta para os pequenos organismos que vivem aqui.',
	},
	{
		nome: 'Luz do capacete', cena: 'caderno', x: 74, y: 54,
		texto: 'A luz acompanha o olhar de quem explora e deixa as mãos livres. No campo, o grupo observa a rocha, mede distâncias e desenha mapas das galerias.',
	},
	{
		nome: 'Rio subterrâneo', cena: 'caverna-do-diabo', x: 65, y: 81,
		texto: 'A água abre caminhos na rocha calcária e ajuda a formar as cavernas. O que acontece na superfície também afeta esses rios e a vida que depende deles.',
	},
];

export default function Exploracao({ ref }) {
	const cenaRef = useRef(null);
	const [indice, setIndice] = useState(0);
	const [mostrarFoto, setMostrarFoto] = useState(false);
	const atual = pontos[indice];
	const registro = ACERVO[atual.cena];

	const iluminar = (evento) => {
		const cena = evento.currentTarget;
		const area = cena.getBoundingClientRect();
		cena.style.setProperty('--luz-x', (evento.clientX - area.left) + 'px');
		cena.style.setProperty('--luz-y', (evento.clientY - area.top) + 'px');
	};
	const centralizar = () => {
		const cena = cenaRef.current;
		cena.style.removeProperty('--luz-x');
		cena.style.removeProperty('--luz-y');
	};
	const selecionar = (novo) => {
		centralizar();
		setIndice((novo + pontos.length) % pontos.length);
	};
	const aoTeclar = (evento) => {
		if (evento.key === 'ArrowRight') selecionar(indice + 1);
		if (evento.key === 'ArrowLeft') selecionar(indice - 1);
	};

	return (
		<dialog ref={ref} className="exploracao" aria-label="Explorar a caverna"
			onKeyDown={aoTeclar} onClose={() => { selecionar(0); setMostrarFoto(false); }}>
			<button className="exploracao__sair" type="button" onClick={() => ref.current.close()}>
				Sair <LuX aria-hidden="true" />
			</button>
			<div className="exploracao__panorama">
				{mostrarFoto && (
					<figure className="exploracao__foto">
						<Image key={registro.cena} unoptimized src={registro.foto} alt={registro.descricao} width={900} height={720} />
						<figcaption>
							<a href={registro.fonte} target="_blank" rel="noopener noreferrer">
								{registro.titulo} · {registro.credito} <LuArrowUpRight aria-hidden="true" />
							</a>
						</figcaption>
					</figure>
				)}
				<div hidden={mostrarFoto} ref={cenaRef} className="exploracao__cena"
					style={{ '--alvo-x': atual.x + '%', '--alvo-y': atual.y + '%' }}
					onPointerMove={iluminar} onPointerDown={iluminar} onPointerLeave={centralizar}>
					{pontos.map((ponto, i) => (
						<button key={ponto.nome} type="button"
							aria-label={ponto.nome} aria-pressed={indice === i}
							className="exploracao__ponto" style={{ left: ponto.x + '%', top: ponto.y + '%' }}
							onClick={() => selecionar(i)}>
							<LuPlus aria-hidden="true" />
						</button>
					))}
					{atual.nome === 'Morcegos' && [0, 1, 2].map(i => (
						<svg key={i} viewBox="0 0 100 50" className="exploracao__voo" aria-hidden="true"
							style={{ animationDelay: i * .25 + 's', top: 32 + i * 4 + '%' }}>
							<path d={MORCEGO_CORPO} /><path d={MORCEGO_ORELHAS} />
						</svg>
					))}
				</div>
			</div>
			<div className="exploracao__guia">
				<p className="exploracao__ajuda">
					{mostrarFoto ? <><LuCamera aria-hidden="true" /> Diário de campo · {registro.ano}</> :
						<><LuFlashlight aria-hidden="true" /> Mova a luz e escolha um ponto</>}
				</p>
				<div aria-live="polite" aria-atomic="true">
					<h2>{atual.nome}</h2>
					<p>{atual.texto}</p>
				</div>
				<button type="button" className="exploracao__alternar" onClick={() => setMostrarFoto(!mostrarFoto)}>
					{mostrarFoto ? <><LuFlashlight aria-hidden="true" /> Voltar à lanterna</> :
						<><LuCamera aria-hidden="true" /> Ver foto de campo</>}
				</button>
				<div className="exploracao__acoes">
					<button type="button" aria-label="Ponto anterior" onClick={() => selecionar(indice - 1)}><LuArrowLeft /></button>
					<span>{indice + 1} de {pontos.length}</span>
					<button type="button" aria-label="Próximo ponto" onClick={() => selecionar(indice + 1)}><LuArrowRight /></button>
				</div>
			</div>
		</dialog>
	);
}
