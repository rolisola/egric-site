import { useEffect, useRef } from 'react';
import { Link } from '../../shared/link';
import { FaArrowRight, FaBookOpen } from 'react-icons/fa';
import { criarAleatorio, gerarRocha } from '../../shared/caverna';
import {
	MORCEGO_CORPO,
	MORCEGO_ORELHAS,
	MORCEGO_PENDURADO_CORPO,
	MORCEGO_PENDURADO_FIOS,
	MORCEGO_PENDURADO_PES,
} from '../../shared/morcego';
import './hero-caverna.css';

const LARGURA = 1440;
const ALTURA = 900;

const FORMAS = {
	teto_1: { semente: 3, lado: 'top', base: [70, 150], tip: [220, 400], chance: 0.32, step: [28, 80] },
	teto_2: { semente: 7, lado: 'top', base: [18, 70], tip: [130, 300], chance: 0.28, step: [36, 110] },
	chao_1: { semente: 11, lado: 'bottom', base: [70, 140], tip: [170, 300], chance: 0.3, step: [30, 90] },
	chao_2: { semente: 19, lado: 'bottom', base: [20, 70], tip: [200, 470], chance: 0.12, step: [40, 120], bias: 0.45 },
};

const CAMINHOS = Object.fromEntries(
	Object.entries(FORMAS).map(([nome, { semente, ...forma }]) => [
		nome,
		gerarRocha(criarAleatorio(semente), { largura: LARGURA, altura: ALTURA, ...forma }),
	]),
);

const ESCURO = { fundo: '#03202f', teto_1: '#06314a', teto_2: '#0a3d5a', chao_1: '#084a6e', chao_2: '#0b5b85' };
const ILUMINADO = {
	fundo: 'url(#rv-caverna-fundo)',
	teto_1: 'url(#rv-caverna-teto-1)',
	teto_2: 'url(#rv-caverna-teto-2)',
	chao_1: 'url(#rv-caverna-chao-1)',
	chao_2: 'url(#rv-caverna-chao-2)',
};

const desenharCamadas = (cores) => (
	<>
		<rect width={LARGURA} height={ALTURA} fill={cores.fundo} />
		{['teto_1', 'chao_1', 'teto_2', 'chao_2'].map((nome) => (
			<path key={nome} d={CAMINHOS[nome]} fill={cores[nome]} />
		))}
	</>
);

const POSICAO_INICIAL = { x: 0.72, y: 0.4 };

/* Morcegos pendurados no teto: acordam quando a lanterna passa perto e voam para longe */
const POUSOS = [
	[0.56, 0.09],
	[0.64, 0.17],
	[0.72, 0.07],
	[0.81, 0.15],
	[0.9, 0.06],
	[0.95, 0.2],
	[0.43, 0.05],
];
// Semente fixa: servidor e navegador precisam gerar os mesmos atrasos (hidratação).
const sortearAtraso = criarAleatorio(41);
const ATRASOS_BALANCO = POUSOS.map(() => -sortearAtraso() * 6);
const DISTANCIA_DESPERTAR = 75;
const TEMPO_ACORDADO_MS = 9000;

const sortearVoo = () => {
	const angulo = ((-150 + Math.random() * 120) * Math.PI) / 180;
	return {
		dx: `${Math.round(Math.cos(angulo) * 420)}px`,
		dy: `${Math.round(Math.sin(angulo) * 260 + 60)}px`,
	};
};

const MorcegoPendurado = () => (
	<svg className="rv-hero__pouso" viewBox="0 0 22 44" aria-hidden="true">
		<path d={MORCEGO_PENDURADO_FIOS} fill="none" stroke="currentColor" strokeWidth="1.6" />
		<path d={MORCEGO_PENDURADO_CORPO} fill="currentColor" />
		<path d={MORCEGO_PENDURADO_PES} fill="currentColor" />
	</svg>
);

const MorcegoVoando = () => (
	<svg viewBox="0 0 100 50" aria-hidden="true">
		<path d={MORCEGO_CORPO} fill="currentColor" />
		<path d={MORCEGO_ORELHAS} fill="currentColor" />
	</svg>
);

const HeroCaverna = () => {
	const heroRef = useRef(null);
	const caveRef = useRef(null);
	const dicaRef = useRef(null);

	useEffect(() => {
		const hero = heroRef.current;
		const cave = caveRef.current;
		const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const toqueFino = window.matchMedia('(hover: none)').matches;
		const inicio = performance.now();

		let atual = { ...POSICAO_INICIAL };
		let alvo = { ...POSICAO_INICIAL };
		let ultimoToque = -Infinity;
		let dentro = false;
		let visivel = true;
		let quadro = null;

		const morcegos = POUSOS.map(([x, y], indice) => {
			const elemento = hero.querySelector(`[data-morcego="${indice}"]`);
			return { elemento, x, y, acordado: false, temporizador: null };
		});

		const acordar = (morcego) => {
			if (morcego.acordado || reduzir || !morcego.elemento) return;
			morcego.acordado = true;
			const { dx, dy } = sortearVoo();
			morcego.elemento.style.setProperty('--dx', dx);
			morcego.elemento.style.setProperty('--dy', dy);
			morcego.elemento.classList.add('rv-hero__morcego--acordado');
			morcego.temporizador = setTimeout(() => {
				morcego.elemento.classList.remove('rv-hero__morcego--acordado');
				morcego.acordado = false;
			}, TEMPO_ACORDADO_MS);
		};

		const verificarMorcegos = () => {
			const larg = hero.clientWidth;
			const alt = hero.clientHeight;
			for (const morcego of morcegos) {
				const dx = morcego.x * larg - atual.x * larg;
				const dy = morcego.y * alt + 18 - atual.y * alt;
				if (dx * dx + dy * dy < DISTANCIA_DESPERTAR * DISTANCIA_DESPERTAR) acordar(morcego);
			}
		};

		const aplicar = () => {
			cave.style.setProperty('--x', `${(atual.x * 100).toFixed(2)}%`);
			cave.style.setProperty('--y', `${(atual.y * 100).toFixed(2)}%`);
			verificarMorcegos();
		};

		const passo = (agora) => {
			quadro = null;
			if (!visivel) return;
			if (!dentro && agora - ultimoToque > 2600 && !reduzir) {
				const t = (agora - inicio) / 1000;
				alvo = {
					x: 0.66 + 0.22 * Math.sin(t * 0.33),
					y: 0.36 + 0.2 * Math.sin(t * 0.51 + 1.3),
				};
			}
			atual = {
				x: atual.x + (alvo.x - atual.x) * 0.12,
				y: atual.y + (alvo.y - atual.y) * 0.12,
			};
			aplicar();
			quadro = requestAnimationFrame(passo);
		};

		const iniciar = () => {
			if (quadro === null && !reduzir) quadro = requestAnimationFrame(passo);
		};

		const aoMover = (evento) => {
			const retangulo = hero.getBoundingClientRect();
			alvo = {
				x: (evento.clientX - retangulo.left) / retangulo.width,
				y: (evento.clientY - retangulo.top) / retangulo.height,
			};
			ultimoToque = performance.now();
			dicaRef.current?.classList.add('rv-hero__dica--oculta');
			if (reduzir) {
				atual = { ...alvo };
				aplicar();
			}
		};

		const aoEntrar = (evento) => {
			if (evento.pointerType === 'mouse') dentro = true;
		};
		const aoSair = () => {
			dentro = false;
			ultimoToque = performance.now();
		};

		if (toqueFino && dicaRef.current) {
			dicaRef.current.querySelector('[data-dica]').textContent = 'Toque na caverna para iluminar';
		}

		const observador = new IntersectionObserver(([entrada]) => {
			visivel = entrada.isIntersecting;
			if (visivel) iniciar();
		});

		aplicar();
		observador.observe(hero);
		hero.addEventListener('pointermove', aoMover);
		hero.addEventListener('pointerdown', aoMover);
		hero.addEventListener('pointerenter', aoEntrar);
		hero.addEventListener('pointerleave', aoSair);
		iniciar();

		return () => {
			observador.disconnect();
			hero.removeEventListener('pointermove', aoMover);
			hero.removeEventListener('pointerdown', aoMover);
			hero.removeEventListener('pointerenter', aoEntrar);
			hero.removeEventListener('pointerleave', aoSair);
			if (quadro !== null) cancelAnimationFrame(quadro);
			morcegos.forEach((morcego) => clearTimeout(morcego.temporizador));
		};
	}, []);

	return (
		<section className="rv-hero" id="topo" aria-labelledby="rv-hero-titulo" ref={heroRef}>
			<div className="rv-hero__caverna" ref={caveRef} aria-hidden="true">
				<svg className="rv-hero__camada" viewBox={`0 0 ${LARGURA} ${ALTURA}`} preserveAspectRatio="xMidYMid slice">
					{desenharCamadas(ESCURO)}
				</svg>
				<svg className="rv-hero__camada rv-hero__camada--iluminada" viewBox={`0 0 ${LARGURA} ${ALTURA}`} preserveAspectRatio="xMidYMid slice">
					<defs>
						<linearGradient id="rv-caverna-fundo" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#4f4f56" />
							<stop offset=".5" stopColor="#6e7c8c" />
							<stop offset="1" stopColor="#8cc6de" />
						</linearGradient>
						<linearGradient id="rv-caverna-teto-1" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#7d8592" />
							<stop offset="1" stopColor="#b9c3cf" />
						</linearGradient>
						<linearGradient id="rv-caverna-teto-2" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#c9d1da" />
							<stop offset="1" stopColor="#ffffff" />
						</linearGradient>
						<linearGradient id="rv-caverna-chao-1" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#7fc6e6" />
							<stop offset="1" stopColor="#3f8fb8" />
						</linearGradient>
						<linearGradient id="rv-caverna-chao-2" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#e6f6fd" />
							<stop offset=".35" stopColor="#71C5EA" />
							<stop offset="1" stopColor="#5DBDE5" />
						</linearGradient>
					</defs>
					{desenharCamadas(ILUMINADO)}
				</svg>
				<div className="rv-hero__luz" />
				<div className="rv-hero__morcegos">
					{POUSOS.map(([x, y], indice) => (
						<div
							key={indice}
							className="rv-hero__morcego"
							data-morcego={indice}
							style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
						>
							<div className="rv-hero__pouso-caixa" style={{ animationDelay: `${ATRASOS_BALANCO[indice].toFixed(2)}s` }}>
								<MorcegoPendurado />
							</div>
							<div className="rv-hero__voo">
								<MorcegoVoando />
							</div>
						</div>
					))}
				</div>
				<div className="rv-hero__lampada" />
			</div>
			<div className="rv-hero__veu" aria-hidden="true" />

			<div className="rv-wrap rv-hero__conteudo">
				<h1 id="rv-hero-titulo">Explorando, estudando e protegendo cavernas desde 1979</h1>
				<p className="rv-hero__lead">
					O Espeleo Grupo Rio Claro é uma sociedade civil sem fins lucrativos dedicada à pesquisa, à exploração
					científica e esportiva das cavernas e à conservação do patrimônio espeleológico.
				</p>
				<div className="rv-acoes">
					<a className="rv-botao rv-botao--claro" href="#participe">
						Venha a uma reunião <FaArrowRight aria-hidden="true" />
					</a>
					<Link className="rv-botao rv-botao--fantasma" to="/cartilhas">
						<FaBookOpen aria-hidden="true" /> Cartilhas
					</Link>
				</div>
			</div>

			<p className="rv-hero__dica" ref={dicaRef} aria-hidden="true">
				<span data-dica>Mova o cursor para iluminar a caverna</span>
			</p>
			<div className="rv-faixa" />
		</section>
	);
};

export default HeroCaverna;
