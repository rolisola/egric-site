import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { criarAleatorio, gerarRocha, type Aleatorio } from '../caverna';
import { MORCEGO_CORPO, MORCEGO_ORELHAS } from '../morcego';

export type CenaIlustracao = 'entrada' | 'vertical' | 'mergulho' | 'salao' | 'galeria' | 'grupo';

const LARGURA = 600;
const ALTURA = 400;
const SILHUETA = '#03141e';
const CAPACETE_AMARELO = '#f4c430';
const CAPACETE_AZUL = '#88c0eb';

interface Geometria {
	readonly tetoGrande: string;
	readonly tetoPequeno: string;
	readonly chaoAlto: string | null;
	readonly chao: string;
	readonly batX: number;
	readonly batY: number;
	readonly bolhas: readonly { cx: number; cy: number; raio: number }[];
}

/* Desenha o mesmo cenário para uma semente: a ordem das chamadas aleatórias é fixa para o desenho não mudar. */
const gerarGeometria = (cena: CenaIlustracao, semente: number): Geometria => {
	const r: Aleatorio = criarAleatorio(semente);
	const tetoGrande = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'top', base: [20, 60], tip: [90, 190], chance: 0.38, step: [18, 46] });
	const tetoPequeno = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'top', base: [6, 30], tip: [50, 120], chance: 0.3, step: [24, 60] });
	const altoChao = cena === 'salao' || cena === 'galeria';
	const chaoAlto = altoChao
		? gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'bottom', base: [85, 115], tip: [180, cena === 'salao' ? 320 : 240], chance: 0.35, step: [26, 70] })
		: null;
	const chao = gerarRocha(r, { largura: LARGURA, altura: ALTURA, lado: 'bottom', base: [68, 100], tip: [110, 160], chance: 0.25, step: [20, 56] });
	const batX = 380 + r() * 150;
	const batY = 70 + r() * 60;
	const bolhas = cena === 'mergulho'
		? Array.from({ length: 7 }, (_, i) => {
				const cx = 292 + r() * 26;
				return { cx, cy: 200 - i * 12, raio: 2 + r() * 3 };
			})
		: [];
	return { tetoGrande, tetoPequeno, chaoAlto, chao, batX, batY, bolhas };
};

/* Arte provisória de cada registro do diário: cavernas em azul, com espeleólogos e morcegos */
@Component({
	selector: 'app-ilustracao-caverna',
	imports: [NgTemplateOutlet],
	template: `
		<svg class="rv-galeria__arte" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
			<defs>
				<linearGradient [attr.id]="ids().fundo" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#06314a" />
					<stop offset="1" [attr.stop-color]="agua() ? '#0a4f73' : '#0f4a6b'" />
				</linearGradient>
				<radialGradient [attr.id]="ids().brilho" cx=".78" cy=".12" r=".55">
					<stop offset="0" stop-color="#E7F5FC" />
					<stop offset=".35" stop-color="#88C0EB" stop-opacity=".55" />
					<stop offset="1" stop-color="#88C0EB" stop-opacity="0" />
				</radialGradient>
				<linearGradient [attr.id]="ids().agua" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#0098DA" stop-opacity=".55" />
					<stop offset="1" stop-color="#003A55" stop-opacity=".9" />
				</linearGradient>
			</defs>
			<rect width="600" height="400" [attr.fill]="'url(#' + ids().fundo + ')'" />
			@if (cena() === 'entrada') {
				<rect width="600" height="400" [attr.fill]="'url(#' + ids().brilho + ')'" />
			}
			<path [attr.d]="geometria().tetoGrande" fill="#0b4a6b" />
			<path [attr.d]="geometria().tetoPequeno" fill="#03202f" />
			@if (geometria().chaoAlto; as chaoAlto) {
				<path [attr.d]="chaoAlto" fill="#1c6a94" />
			}
			<path [attr.d]="geometria().chao" fill="#03202f" />

			@switch (cena()) {
				@case ('vertical') {
					<line x1="330" y1="0" x2="330" y2="300" stroke="#f4c430" stroke-width="2.2" />
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 330, y: 205, escala: 1.25, espelhado: true, capacete: azul, luz: ids().luz }" />
				}
				@case ('mergulho') {
					<rect y="120" width="600" height="280" [attr.fill]="'url(#' + ids().agua + ')'" />
					<path d="M0 120 Q 75 113 150 120 T 300 120 T 450 120 T 600 120" stroke="#bfe6f6" stroke-width="2" fill="none" opacity=".7" />
					<g transform="translate(240 215) scale(1.3)">
						<defs>
							<linearGradient [attr.id]="ids().luz" x1="0" y1="0" x2="1" y2="0">
								<stop offset="0" stop-color="#FFF4C2" stop-opacity=".55" />
								<stop offset="1" stop-color="#FFF4C2" stop-opacity="0" />
							</linearGradient>
						</defs>
						<path d="M30 -2 L250 -70 L250 60 Z" [attr.fill]="'url(#' + ids().luz + ')'" />
						<ellipse cx="0" cy="0" rx="30" ry="8" [attr.fill]="silhueta" />
						<rect x="-18" y="-15" width="26" height="7" rx="3.5" [attr.fill]="amarelo" />
						<circle cx="31" cy="-3" r="7" [attr.fill]="silhueta" />
						<path d="M-30 0 L-52 -10 L-48 6 Z" [attr.fill]="silhueta" />
						<circle cx="36" cy="-4" r="2.2" fill="#FFF8DD" />
					</g>
					@for (bolha of geometria().bolhas; track $index) {
						<circle [attr.cx]="bolha.cx" [attr.cy]="bolha.cy" [attr.r]="bolha.raio" fill="none" stroke="#bfe6f6" stroke-width="1.3" opacity=".8" />
					}
				}
				@case ('entrada') {
					<rect width="600" height="400" [attr.fill]="'url(#' + ids().brilho + ')'" />
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 250, y: 302, escala: 1.3, espelhado: false, capacete: amarelo, luz: ids().luz }" />
				}
				@case ('salao') {
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 150, y: 304, escala: 0.7, espelhado: false, capacete: amarelo, luz: ids().luz }" />
				}
				@case ('galeria') {
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 400, y: 302, escala: 1, espelhado: true, capacete: amarelo, luz: ids().luz }" />
				}
				@case ('grupo') {
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 170, y: 300, escala: 1.1, espelhado: false, capacete: amarelo, luz: ids().luz + '-1' }" />
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 255, y: 304, escala: 1.15, espelhado: false, capacete: azul, luz: ids().luz + '-2' }" />
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 345, y: 300, escala: 1.05, espelhado: true, capacete: '#ffffff', luz: ids().luz + '-3' }" />
					<ng-container *ngTemplateOutlet="espeleologo; context: { x: 430, y: 304, escala: 1.15, espelhado: true, capacete: amarelo, luz: ids().luz + '-4' }" />
				}
			}

			<svg width="48" height="24" viewBox="0 0 100 50" overflow="visible" [attr.x]="geometria().batX.toFixed(0)" [attr.y]="geometria().batY.toFixed(0)">
				<path [attr.d]="corpoMorcego" [attr.fill]="silhueta" />
				<path [attr.d]="orelhasMorcego" [attr.fill]="silhueta" />
			</svg>

			<!-- Espeleólogo com lanterna: a luz é um cone em gradiente que se apaga ao longe -->
			<ng-template #espeleologo let-x="x" let-y="y" let-escala="escala" let-espelhado="espelhado" let-capacete="capacete" let-luz="luz">
				<g [attr.transform]="'translate(' + x + ' ' + y + ') scale(' + (espelhado ? -escala : escala) + ' ' + escala + ')'">
					<defs>
						<linearGradient [attr.id]="luz" x1="0" y1="0" x2="1" y2="0">
							<stop offset="0" stop-color="#FFF4C2" stop-opacity=".6" />
							<stop offset="1" stop-color="#FFF4C2" stop-opacity="0" />
						</linearGradient>
					</defs>
					<path d="M6 -56 L190 -120 L190 10 Z" [attr.fill]="'url(#' + luz + ')'" />
					<circle cx="0" cy="-52" r="6.5" [attr.fill]="silhueta" />
					<path d="M-7.5 -54a7.5 7.5 0 0 1 15 0z" [attr.fill]="capacete" />
					<circle cx="6.5" cy="-56" r="2.2" fill="#FFF8DD" />
					<rect x="-7.5" y="-45" width="15" height="25" rx="5" [attr.fill]="silhueta" />
					<rect x="-6.5" y="-22" width="5.5" height="22" rx="2" [attr.fill]="silhueta" />
					<rect x="1" y="-22" width="5.5" height="22" rx="2" [attr.fill]="silhueta" />
				</g>
			</ng-template>
		</svg>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IlustracaoCaverna {
	readonly cena = input.required<CenaIlustracao>();
	readonly semente = input.required<number>();

	protected readonly silhueta = SILHUETA;
	protected readonly amarelo = CAPACETE_AMARELO;
	protected readonly azul = CAPACETE_AZUL;
	protected readonly corpoMorcego = MORCEGO_CORPO;
	protected readonly orelhasMorcego = MORCEGO_ORELHAS;

	// Ids derivados da semente: são únicos por registro e iguais no HTML do servidor e no navegador
	protected readonly ids = computed(() => {
		const base = `rv-arte-${this.semente()}`;
		return { agua: `${base}-agua`, brilho: `${base}-brilho`, fundo: `${base}-fundo`, luz: `${base}-luz` };
	});
	protected readonly agua = computed(() => this.cena() === 'mergulho');
	protected readonly geometria = computed(() => gerarGeometria(this.cena(), this.semente()));
}
