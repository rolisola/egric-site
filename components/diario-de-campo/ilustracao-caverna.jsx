'use client';

import { useId } from 'react';
import { criarAleatorio, gerarRocha } from '../../shared/caverna';
import { MORCEGO_CORPO, MORCEGO_ORELHAS } from '../../shared/morcego';

const LARGURA = 600;
const ALTURA = 400;
const SILHUETA = '#03141e';
const CAPACETE_AMARELO = '#f4c430';
const CAPACETE_AZUL = '#88c0eb';

const Morcego = ({ x, y, largura, altura, cor }) => (
	<svg x={x} y={y} width={largura} height={altura} viewBox="0 0 100 50" overflow="visible">
		<path d={MORCEGO_CORPO} fill={cor} />
		<path d={MORCEGO_ORELHAS} fill={cor} />
	</svg>
);

/* Espeleólogo com lanterna: a luz é um cone em gradiente que se apaga ao longe */
const Espeleologo = ({ x, y, escala, espelhado = false, capacete = CAPACETE_AMARELO, idLuz }) => (
	<g transform={`translate(${x} ${y}) scale(${espelhado ? -escala : escala} ${escala})`}>
		<defs>
			<linearGradient id={idLuz} x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stopColor="#FFF4C2" stopOpacity=".6" />
				<stop offset="1" stopColor="#FFF4C2" stopOpacity="0" />
			</linearGradient>
		</defs>
		<path d="M6 -56 L190 -120 L190 10 Z" fill={`url(#${idLuz})`} />
		<circle cx="0" cy="-52" r="6.5" fill={SILHUETA} />
		<path d="M-7.5 -54a7.5 7.5 0 0 1 15 0z" fill={capacete} />
		<circle cx="6.5" cy="-56" r="2.2" fill="#FFF8DD" />
		<rect x="-7.5" y="-45" width="15" height="25" rx="5" fill={SILHUETA} />
		<rect x="-6.5" y="-22" width="5.5" height="22" rx="2" fill={SILHUETA} />
		<rect x="1" y="-22" width="5.5" height="22" rx="2" fill={SILHUETA} />
	</g>
);

const cenaVertical = (ids) => (
	<>
		<line x1="330" y1="0" x2="330" y2="300" stroke={CAPACETE_AMARELO} strokeWidth="2.2" />
		<Espeleologo x={330} y={205} escala={1.25} espelhado capacete={CAPACETE_AZUL} idLuz={ids.luz} />
	</>
);

const cenaMergulho = (ids, r) => (
	<>
		<rect y="120" width={LARGURA} height="280" fill={`url(#${ids.agua})`} />
		<path d="M0 120 Q 75 113 150 120 T 300 120 T 450 120 T 600 120" stroke="#bfe6f6" strokeWidth="2" fill="none" opacity=".7" />
		<g transform="translate(240 215) scale(1.3)">
			<defs>
				<linearGradient id={ids.luz} x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stopColor="#FFF4C2" stopOpacity=".55" />
					<stop offset="1" stopColor="#FFF4C2" stopOpacity="0" />
				</linearGradient>
			</defs>
			<path d="M30 -2 L250 -70 L250 60 Z" fill={`url(#${ids.luz})`} />
			<ellipse cx="0" cy="0" rx="30" ry="8" fill={SILHUETA} />
			<rect x="-18" y="-15" width="26" height="7" rx="3.5" fill={CAPACETE_AMARELO} />
			<circle cx="31" cy="-3" r="7" fill={SILHUETA} />
			<path d="M-30 0 L-52 -10 L-48 6 Z" fill={SILHUETA} />
			<circle cx="36" cy="-4" r="2.2" fill="#FFF8DD" />
		</g>
		{Array.from({ length: 7 }, (_, i) => (
			<circle key={i} cx={292 + r() * 26} cy={200 - i * 12} r={2 + r() * 3} fill="none" stroke="#bfe6f6" strokeWidth="1.3" opacity=".8" />
		))}
	</>
);

const CENAS = {
	entrada: (ids) => (
		<>
			<rect width={LARGURA} height={ALTURA} fill={`url(#${ids.brilho})`} />
			<Espeleologo x={250} y={302} escala={1.3} idLuz={ids.luz} />
		</>
	),
	salao: (ids) => <Espeleologo x={150} y={304} escala={0.7} idLuz={ids.luz} />,
	galeria: (ids) => <Espeleologo x={400} y={302} escala={1} espelhado idLuz={ids.luz} />,
	grupo: (ids) => (
		<>
			<Espeleologo x={170} y={300} escala={1.1} capacete={CAPACETE_AMARELO} idLuz={`${ids.luz}-1`} />
			<Espeleologo x={255} y={304} escala={1.15} capacete={CAPACETE_AZUL} idLuz={`${ids.luz}-2`} />
			<Espeleologo x={345} y={300} escala={1.05} espelhado capacete="#ffffff" idLuz={`${ids.luz}-3`} />
			<Espeleologo x={430} y={304} escala={1.15} espelhado capacete={CAPACETE_AMARELO} idLuz={`${ids.luz}-4`} />
		</>
	),
};

/* Arte provisória de cada registro do diário: cavernas em azul, com espeleólogos e morcegos */
const IlustracaoCaverna = ({ cena, semente }) => {
	const base = useId().replace(/:/g, '');
	const ids = { agua: `${base}-agua`, brilho: `${base}-brilho`, fundo: `${base}-fundo`, luz: `${base}-luz` };
	const r = criarAleatorio(semente);
	const agua = cena === 'mergulho';
	const altoChao = cena === 'salao' || cena === 'galeria';

	const tetoGrande = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'top', base: [20, 60], tip: [90, 190], chance: 0.38, step: [18, 46] });
	const tetoPequeno = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'top', base: [6, 30], tip: [50, 120], chance: 0.3, step: [24, 60] });
	const chaoAlto = altoChao
		? gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'bottom', base: [85, 115], tip: [180, cena === 'salao' ? 320 : 240], chance: 0.35, step: [26, 70] })
		: null;
	const chao = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'bottom', base: [68, 100], tip: [110, 160], chance: 0.25, step: [20, 56] });
	const batX = 380 + r() * 150;
	const batY = 70 + r() * 60;

	const cenaAtual = cena === 'vertical' ? cenaVertical(ids) : cena === 'mergulho' ? cenaMergulho(ids, r) : CENAS[cena]?.(ids);

	return (
		<svg className="rv-galeria__arte" viewBox={`0 0 ${LARGURA} ${ALTURA}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
			<defs>
				<linearGradient id={ids.fundo} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#06314a" />
					<stop offset="1" stopColor={agua ? '#0a4f73' : '#0f4a6b'} />
				</linearGradient>
				<radialGradient id={ids.brilho} cx=".78" cy=".12" r=".55">
					<stop offset="0" stopColor="#E7F5FC" />
					<stop offset=".35" stopColor="#88C0EB" stopOpacity=".55" />
					<stop offset="1" stopColor="#88C0EB" stopOpacity="0" />
				</radialGradient>
				<linearGradient id={ids.agua} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0098DA" stopOpacity=".55" />
					<stop offset="1" stopColor="#003A55" stopOpacity=".9" />
				</linearGradient>
			</defs>
			<rect width={LARGURA} height={ALTURA} fill={`url(#${ids.fundo})`} />
			{cena === 'entrada' ? <rect width={LARGURA} height={ALTURA} fill={`url(#${ids.brilho})`} /> : null}
			<path d={tetoGrande} fill="#0b4a6b" />
			<path d={tetoPequeno} fill="#03202f" />
			{chaoAlto ? <path d={chaoAlto} fill="#1c6a94" /> : null}
			<path d={chao} fill="#03202f" />
			{cenaAtual}
			<Morcego x={batX.toFixed(0)} y={batY.toFixed(0)} largura={48} altura={24} cor={SILHUETA} />
		</svg>
	);
};

export default IlustracaoCaverna;
