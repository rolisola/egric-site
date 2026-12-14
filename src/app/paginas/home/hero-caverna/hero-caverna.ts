import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	ElementRef,
	inject,
	signal,
	viewChild,
	viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { criarAleatorio, gerarRocha, type FormaRocha } from '../../../shared/caverna';
import { MORCEGO_CORPO, MORCEGO_ORELHAS, MORCEGO_PENDURADO_CORPO, MORCEGO_PENDURADO_FIOS, MORCEGO_PENDURADO_PES } from '../../../shared/morcego';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES } from '../../../shared/icones';

const LARGURA = 1440;
const ALTURA = 900;

const FORMAS: Record<'teto_1' | 'teto_2' | 'chao_1' | 'chao_2', { semente: number } & Omit<FormaRocha, 'largura' | 'altura'>> = {
	teto_1: { semente: 3, lado: 'top', base: [70, 150], tip: [220, 400], chance: 0.32, step: [28, 80] },
	teto_2: { semente: 7, lado: 'top', base: [18, 70], tip: [130, 300], chance: 0.28, step: [36, 110] },
	chao_1: { semente: 11, lado: 'bottom', base: [70, 140], tip: [170, 300], chance: 0.3, step: [30, 90] },
	chao_2: { semente: 19, lado: 'bottom', base: [20, 70], tip: [200, 470], chance: 0.12, step: [40, 120], bias: 0.45 },
};

type Camada = keyof typeof FORMAS;

const CAMADAS: readonly Camada[] = ['teto_1', 'chao_1', 'teto_2', 'chao_2'];

const CAMINHOS = Object.fromEntries(
	CAMADAS.map((nome) => {
		const { semente, ...forma } = FORMAS[nome];
		return [nome, gerarRocha(criarAleatorio(semente), { largura: LARGURA, altura: ALTURA, ...forma })];
	}),
) as Record<Camada, string>;

const ESCURO: Record<'fundo' | Camada, string> = {
	fundo: '#03202f',
	teto_1: '#06314a',
	teto_2: '#0a3d5a',
	chao_1: '#084a6e',
	chao_2: '#0b5b85',
};

const ILUMINADO: Record<'fundo' | Camada, string> = {
	fundo: 'url(#rv-caverna-fundo)',
	teto_1: 'url(#rv-caverna-teto-1)',
	teto_2: 'url(#rv-caverna-teto-2)',
	chao_1: 'url(#rv-caverna-chao-1)',
	chao_2: 'url(#rv-caverna-chao-2)',
};

const POSICAO_INICIAL = { x: 0.72, y: 0.4 };

/* Morcegos pendurados no teto: acordam quando a lanterna passa perto e voam para longe */
const POUSOS: readonly (readonly [number, number])[] = [
	[0.56, 0.09],
	[0.64, 0.17],
	[0.72, 0.07],
	[0.81, 0.15],
	[0.9, 0.06],
	[0.95, 0.2],
	[0.43, 0.05],
];
// Atrasos fixos (e não aleatórios) para o HTML do servidor e o do navegador baterem
const ATRASOS_BALANCO = POUSOS.map((_, indice) => -((indice * 1.7) % 6));
const DISTANCIA_DESPERTAR = 75;
const TEMPO_ACORDADO_MS = 9000;

const sortearVoo = () => {
	const angulo = ((-150 + Math.random() * 120) * Math.PI) / 180;
	return {
		dx: `${Math.round(Math.cos(angulo) * 420)}px`,
		dy: `${Math.round(Math.sin(angulo) * 260 + 60)}px`,
	};
};

interface Morcego {
	readonly elemento: HTMLElement;
	readonly x: number;
	readonly y: number;
	acordado: boolean;
	temporizador: ReturnType<typeof setTimeout> | null;
}

/*
 * Caverna interativa: a lanterna segue o cursor (ou fica passeando sozinha quando ninguém mexe),
 * e os morcegos acordam quando ela passa perto. Com prefers-reduced-motion nada se move sozinho.
 */
@Component({
	selector: 'app-hero-caverna',
	imports: [RouterLink, IconeSvg],
	template: `
		<section class="rv-hero" id="topo" aria-labelledby="rv-hero-titulo" #hero>
			<div class="rv-hero__caverna" #caverna aria-hidden="true">
				<svg class="rv-hero__camada" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
					<rect width="1440" height="900" [attr.fill]="escuro.fundo" />
					@for (nome of camadas; track nome) {
						<path [attr.d]="caminhos[nome]" [attr.fill]="escuro[nome]" />
					}
				</svg>
				<svg class="rv-hero__camada rv-hero__camada--iluminada" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
					<defs>
						<linearGradient id="rv-caverna-fundo" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#4f4f56" />
							<stop offset=".5" stop-color="#6e7c8c" />
							<stop offset="1" stop-color="#8cc6de" />
						</linearGradient>
						<linearGradient id="rv-caverna-teto-1" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#7d8592" />
							<stop offset="1" stop-color="#b9c3cf" />
						</linearGradient>
						<linearGradient id="rv-caverna-teto-2" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#c9d1da" />
							<stop offset="1" stop-color="#ffffff" />
						</linearGradient>
						<linearGradient id="rv-caverna-chao-1" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#7fc6e6" />
							<stop offset="1" stop-color="#3f8fb8" />
						</linearGradient>
						<linearGradient id="rv-caverna-chao-2" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#e6f6fd" />
							<stop offset=".35" stop-color="#71C5EA" />
							<stop offset="1" stop-color="#5DBDE5" />
						</linearGradient>
					</defs>
					<rect width="1440" height="900" [attr.fill]="iluminado.fundo" />
					@for (nome of camadas; track nome) {
						<path [attr.d]="caminhos[nome]" [attr.fill]="iluminado[nome]" />
					}
				</svg>
				<div class="rv-hero__luz"></div>
				<div class="rv-hero__morcegos">
					@for (pouso of pousos; track $index; let indice = $index) {
						<div
							#morcego
							class="rv-hero__morcego"
							[style.left.%]="pouso[0] * 100"
							[style.top.%]="pouso[1] * 100"
						>
							<div class="rv-hero__pouso-caixa" [style.animation-delay]="atrasos[indice] + 's'">
								<svg class="rv-hero__pouso" viewBox="0 0 22 44">
									<path [attr.d]="fios" fill="none" stroke="currentColor" stroke-width="1.6" />
									<path [attr.d]="pendurado" fill="currentColor" />
									<path [attr.d]="pes" fill="currentColor" />
								</svg>
							</div>
							<div class="rv-hero__voo">
								<svg viewBox="0 0 100 50">
									<path [attr.d]="corpo" fill="currentColor" />
									<path [attr.d]="orelhas" fill="currentColor" />
								</svg>
							</div>
						</div>
					}
				</div>
				<div class="rv-hero__lampada"></div>
			</div>
			<div class="rv-hero__veu" aria-hidden="true"></div>

			<div class="rv-wrap rv-hero__conteudo">
				<h1 id="rv-hero-titulo">Explorando, estudando e protegendo cavernas desde 1979</h1>
				<p class="rv-hero__lead">
					O Espeleo Grupo Rio Claro é uma sociedade civil sem fins lucrativos dedicada à pesquisa, à exploração
					científica e esportiva das cavernas e à conservação do patrimônio espeleológico.
				</p>
				<div class="rv-acoes">
					<a class="rv-botao rv-botao--claro" routerLink="/" fragment="participe">
						Venha a uma reunião <app-icone [icone]="icones.setaDireita" />
					</a>
					<a class="rv-botao rv-botao--fantasma" routerLink="/cartilhas">
						<app-icone [icone]="icones.livro" /> Cartilhas
					</a>
				</div>
			</div>

			<p class="rv-hero__dica" [class.rv-hero__dica--oculta]="dicaOculta()" aria-hidden="true">
				<span>{{ textoDica() }}</span>
			</p>
			<div class="rv-faixa"></div>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCaverna {
	protected readonly camadas = CAMADAS;
	protected readonly caminhos = CAMINHOS;
	protected readonly escuro = ESCURO;
	protected readonly iluminado = ILUMINADO;
	protected readonly pousos = POUSOS;
	protected readonly atrasos = ATRASOS_BALANCO;
	protected readonly corpo = MORCEGO_CORPO;
	protected readonly orelhas = MORCEGO_ORELHAS;
	protected readonly fios = MORCEGO_PENDURADO_FIOS;
	protected readonly pendurado = MORCEGO_PENDURADO_CORPO;
	protected readonly pes = MORCEGO_PENDURADO_PES;
	protected readonly icones = { setaDireita: ICONES.setaDireita, livro: ICONES.livro };

	protected readonly textoDica = signal('Mova o cursor para iluminar a caverna');
	protected readonly dicaOculta = signal(false);

	private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
	private readonly caverna = viewChild.required<ElementRef<HTMLElement>>('caverna');
	private readonly morcegosRef = viewChildren<ElementRef<HTMLElement>>('morcego');
	private readonly destruir = inject(DestroyRef);

	constructor() {
		afterNextRender(() => this.iniciarAnimacao());
	}

	private iniciarAnimacao(): void {
		const hero = this.hero().nativeElement;
		const caverna = this.caverna().nativeElement;
		const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const toqueFino = window.matchMedia('(hover: none)').matches;
		const inicio = performance.now();

		if (toqueFino) this.textoDica.set('Toque na caverna para iluminar');

		let atual = { ...POSICAO_INICIAL };
		let alvo = { ...POSICAO_INICIAL };
		let ultimoToque = -Infinity;
		let dentro = false;
		let visivel = true;
		let quadro: number | null = null;

		const morcegos: Morcego[] = this.morcegosRef().map((ref, indice) => ({
			elemento: ref.nativeElement,
			x: POUSOS[indice][0],
			y: POUSOS[indice][1],
			acordado: false,
			temporizador: null,
		}));

		const acordar = (morcego: Morcego) => {
			if (morcego.acordado || reduzir) return;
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
			caverna.style.setProperty('--x', `${(atual.x * 100).toFixed(2)}%`);
			caverna.style.setProperty('--y', `${(atual.y * 100).toFixed(2)}%`);
			verificarMorcegos();
		};

		const passo = (agora: number) => {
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

		const aoMover = (evento: PointerEvent) => {
			const retangulo = hero.getBoundingClientRect();
			alvo = {
				x: (evento.clientX - retangulo.left) / retangulo.width,
				y: (evento.clientY - retangulo.top) / retangulo.height,
			};
			ultimoToque = performance.now();
			this.dicaOculta.set(true);
			if (reduzir) {
				atual = { ...alvo };
				aplicar();
			}
		};

		const aoEntrar = (evento: PointerEvent) => {
			if (evento.pointerType === 'mouse') dentro = true;
		};
		const aoSair = () => {
			dentro = false;
			ultimoToque = performance.now();
		};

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

		this.destruir.onDestroy(() => {
			observador.disconnect();
			hero.removeEventListener('pointermove', aoMover);
			hero.removeEventListener('pointerdown', aoMover);
			hero.removeEventListener('pointerenter', aoEntrar);
			hero.removeEventListener('pointerleave', aoSair);
			if (quadro !== null) cancelAnimationFrame(quadro);
			morcegos.forEach((morcego) => {
				if (morcego.temporizador !== null) clearTimeout(morcego.temporizador);
			});
		});
	}
}
