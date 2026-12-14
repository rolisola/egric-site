import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChildren } from '@angular/core';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES, type Icone } from '../../../shared/icones';

interface Frente {
	readonly id: string;
	readonly titulo: string;
	readonly icone: Icone;
	readonly destaque: string;
	readonly texto: string;
	readonly itens: readonly string[];
}

const FRENTES: readonly Frente[] = [
	{
		id: 'pesquisa',
		titulo: 'Pesquisa',
		icone: ICONES.microscopio,
		destaque: 'Estudar o que se esconde debaixo da terra',
		texto:
			'Investigamos as cavidades naturais: como se formam, que vida abrigam e como se relacionam com a paisagem ao redor. A pesquisa caminha junto com a universidade e com a rede de grupos de espeleologia do país.',
		itens: ['Formação de cavernas', 'Biologia subterrânea', 'Reconhecimento de cavidades'],
	},
	{
		id: 'exploracao',
		titulo: 'Exploração',
		icone: ICONES.montanha,
		destaque: 'Chegar onde ninguém mapeou ainda',
		texto:
			'Prospecção de novas cavidades, técnicas verticais e espeleomergulho, sempre com planejamento e segurança. Em 2026, o Projeto Arapongas abriu uma nova frente de exploração para o grupo.',
		itens: ['Prospecção', 'Técnicas verticais', 'Espeleomergulho', 'Projeto Arapongas'],
	},
	{
		id: 'conservacao',
		titulo: 'Conservação',
		icone: ICONES.escudo,
		destaque: 'Proteger um patrimônio que não se refaz',
		texto:
			'Cavernas são ambientes frágeis e insubstituíveis. Defendemos o patrimônio espeleológico brasileiro, praticamos uma exploração responsável e nos posicionamos publicamente sempre que ele está em risco.',
		itens: ['Patrimônio espeleológico', 'Exploração responsável', 'Meio ambiente'],
	},
	{
		id: 'educacao',
		titulo: 'Educação',
		icone: ICONES.formatura,
		destaque: 'Abrir as cavernas para mais gente',
		texto:
			'O Curso de Introdução à Espeleologia é a porta de entrada para quem quer começar. Também produzimos exposições, cartilhas didáticas e conteúdo em vídeo para aproximar o público do mundo subterrâneo.',
		itens: ['Curso de introdução', 'Exposições', 'Cartilhas didáticas', 'Vídeos no YouTube'],
	},
];

const TECLAS_DE_AVANCO: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/* Quatro frentes de atuação em abas (padrão WAI-ARIA: setas, Home e End trocam de aba). */
@Component({
	selector: 'app-atuacao',
	imports: [IconeSvg],
	template: `
		<section class="rv-secao rv-atuacao" id="atuacao" aria-labelledby="rv-atuacao-titulo">
			<div class="rv-wrap">
				<h2 id="rv-atuacao-titulo">O que fazemos</h2>
				<p class="rv-intro">
					Quatro frentes que se completam: entender as cavernas, chegar até elas com segurança, protegê-las e
					compartilhar o que aprendemos.
				</p>

				<div class="rv-atuacao__abas">
					<div class="rv-atuacao__lista" role="tablist" aria-label="Frentes de atuação">
						@for (item of frentes; track item.id; let indice = $index) {
							<button
								#aba
								type="button"
								class="rv-atuacao__aba"
								role="tab"
								[id]="'rv-aba-' + item.id"
								[attr.aria-controls]="'rv-painel-' + item.id"
								[attr.aria-selected]="indice === ativa()"
								[attr.tabindex]="indice === ativa() ? 0 : -1"
								(click)="selecionar(indice)"
								(keydown)="aoTeclar($event, indice)"
							>
								<app-icone [icone]="item.icone" />
								{{ item.titulo }}
							</button>
						}
					</div>

					@let frente = frenteAtiva();
					<article
						class="rv-atuacao__painel"
						role="tabpanel"
						[id]="'rv-painel-' + frente.id"
						[attr.aria-labelledby]="'rv-aba-' + frente.id"
						tabindex="0"
					>
						<h3>{{ frente.destaque }}</h3>
						<p>{{ frente.texto }}</p>
						<ul>
							@for (texto of frente.itens; track texto) {
								<li>{{ texto }}</li>
							}
						</ul>
						<app-icone [icone]="asaMorcego" classe="rv-atuacao__arte" />
					</article>
				</div>
			</div>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Atuacao {
	protected readonly frentes = FRENTES;
	protected readonly asaMorcego = ICONES.asaMorcego;
	protected readonly ativa = signal(0);
	protected readonly frenteAtiva = computed(() => FRENTES[this.ativa()]);

	private readonly abas = viewChildren<ElementRef<HTMLButtonElement>>('aba');

	protected selecionar(indice: number, focar = false): void {
		this.ativa.set(indice);
		if (focar) this.abas()[indice]?.nativeElement.focus();
	}

	protected aoTeclar(evento: KeyboardEvent, indice: number): void {
		const avanco = TECLAS_DE_AVANCO[evento.key];
		if (avanco) {
			evento.preventDefault();
			this.selecionar((indice + avanco + FRENTES.length) % FRENTES.length, true);
		} else if (evento.key === 'Home') {
			evento.preventDefault();
			this.selecionar(0, true);
		} else if (evento.key === 'End') {
			evento.preventDefault();
			this.selecionar(FRENTES.length - 1, true);
		}
	}
}
