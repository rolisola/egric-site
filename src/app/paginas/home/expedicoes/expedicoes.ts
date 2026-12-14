import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	computed,
	ElementRef,
	HostListener,
	inject,
	Injector,
	signal,
	viewChild,
} from '@angular/core';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES } from '../../../shared/icones';

type TipoTrabalho = 'exploracao' | 'formacao';

interface Trabalho {
	readonly tipo: TipoTrabalho;
	readonly data: string;
	readonly quando: string;
	readonly titulo: string;
	readonly local: string;
	readonly texto: string;
}

const TRABALHOS: readonly Trabalho[] = [
	{ tipo: 'exploracao', data: '2026-02', quando: 'Fevereiro', titulo: 'Parque Estadual Intervales', local: 'Vale do Ribeira, SP', texto: 'Atividades de campo em cavernas do parque.' },
	{ tipo: 'formacao', data: '2026-03-10', quando: '10 de março', titulo: 'Lançamento do Projeto Arapongas', local: 'Biblioteca da UNESP, Rio Claro', texto: 'Apresentação de “Arapongas: uma nova fronteira de exploração espeleológica”, com exposição especial no saguão da biblioteca.' },
	{ tipo: 'formacao', data: '2026-04-10', quando: '10 a 12 de abril', titulo: 'Curso de Introdução à Espeleologia', local: 'UNESP, Rio Claro', texto: 'Três dias sobre formação de cavernas, segurança, biologia subterrânea e conservação ambiental.' },
	{ tipo: 'exploracao', data: '2026-05', quando: 'Maio', titulo: 'Primeiro campo do Projeto Arapongas', local: 'Edital Ampliando Rotas', texto: 'Prospecção de cavidades e atividades verticais no Abismo do Suíno, na primeira expedição do projeto.' },
	{ tipo: 'exploracao', data: '2026-09', quando: 'Setembro', titulo: 'Expedição subaquática', local: 'Minas Gerais', texto: 'Espeleomergulho ao lado de parceiros do Espeleo Mergulho Voluntário (EMV).' },
	{ tipo: 'exploracao', data: '2026', quando: '2026', titulo: 'PETAR', local: 'Vale do Ribeira, SP', texto: 'Trabalhos no Parque Estadual Turístico do Alto Ribeira.' },
	{ tipo: 'exploracao', data: '2026', quando: '2026', titulo: 'Intercâmbio técnico', local: 'Bahia', texto: 'Troca de técnicas e experiências com espeleólogos baianos.' },
];

const FILTROS: readonly { id: 'todos' | TipoTrabalho; rotulo: string }[] = [
	{ id: 'todos', rotulo: 'Todos' },
	{ id: 'exploracao', rotulo: 'Exploração' },
	{ id: 'formacao', rotulo: 'Formação e eventos' },
];

/* Linha do tempo de 2026 com filtro por tipo e setas para rolar no celular. */
@Component({
	selector: 'app-expedicoes',
	imports: [IconeSvg],
	template: `
		<section class="rv-secao rv-expedicoes" id="expedicoes" aria-labelledby="rv-expedicoes-titulo">
			<div class="rv-wrap">
				<div class="rv-expedicoes__cabecalho">
					<div>
						<h2 id="rv-expedicoes-titulo">Nosso ano em campo</h2>
						<p class="rv-intro">Os trabalhos de 2026, de Rio Claro ao Vale do Ribeira, de Minas Gerais à Bahia.</p>
					</div>
					<div class="rv-expedicoes__filtros" role="group" aria-label="Filtrar trabalhos">
						@for (opcao of filtros; track opcao.id) {
							<button type="button" class="rv-chip" [attr.aria-pressed]="filtro() === opcao.id" (click)="filtrar(opcao.id)">
								{{ opcao.rotulo }}
							</button>
						}
					</div>
				</div>

				<div class="rv-expedicoes__linha">
					<ol
						class="rv-expedicoes__lista"
						#lista
						(scroll)="atualizarSetas()"
						tabindex="0"
						aria-label="Trabalhos de 2026, em ordem"
					>
						@for (trabalho of visiveis(); track trabalho.data + trabalho.titulo) {
							<li>
								<span class="rv-expedicoes__no" aria-hidden="true"></span>
								<time [attr.datetime]="trabalho.data">{{ trabalho.quando }}</time>
								<h3>{{ trabalho.titulo }}</h3>
								<p class="rv-expedicoes__local">
									<app-icone [icone]="icones.mapa" />
									{{ trabalho.local }}
								</p>
								<p>{{ trabalho.texto }}</p>
							</li>
						}
					</ol>

					<div class="rv-expedicoes__navegacao">
						<button type="button" class="rv-redondo" (click)="rolar(-1)" [disabled]="!podeVoltar()" aria-label="Trabalhos anteriores">
							<app-icone [icone]="icones.esquerda" />
						</button>
						<button type="button" class="rv-redondo" (click)="rolar(1)" [disabled]="!podeAvancar()" aria-label="Próximos trabalhos">
							<app-icone [icone]="icones.direita" />
						</button>
						<p class="rv-expedicoes__contagem" aria-live="polite">
							{{ visiveis().length }} {{ visiveis().length === 1 ? 'trabalho' : 'trabalhos' }}
						</p>
					</div>
				</div>
			</div>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expedicoes {
	protected readonly filtros = FILTROS;
	protected readonly icones = {
		mapa: ICONES.mapa,
		esquerda: ICONES.chevronEsquerda,
		direita: ICONES.chevronDireita,
	};

	protected readonly filtro = signal<'todos' | TipoTrabalho>('todos');
	protected readonly podeVoltar = signal(false);
	protected readonly podeAvancar = signal(true);
	protected readonly visiveis = computed(() =>
		TRABALHOS.filter((trabalho) => this.filtro() === 'todos' || trabalho.tipo === this.filtro()),
	);

	private readonly listaRef = viewChild.required<ElementRef<HTMLOListElement>>('lista');
	private readonly injector = inject(Injector);

	constructor() {
		afterNextRender(() => this.agendarAtualizacao());
	}

	@HostListener('window:resize')
	protected aoRedimensionar(): void {
		this.atualizarSetas();
	}

	protected filtrar(id: 'todos' | TipoTrabalho): void {
		this.filtro.set(id);
		afterNextRender(
			() => {
				this.listaRef().nativeElement.scrollTo({ left: 0 });
				this.agendarAtualizacao();
			},
			{ injector: this.injector },
		);
	}

	protected atualizarSetas(): void {
		const lista = this.listaRef().nativeElement;
		const maximo = lista.scrollWidth - lista.clientWidth - 2;
		this.podeVoltar.set(lista.scrollLeft > 2);
		this.podeAvancar.set(lista.scrollLeft < maximo);
	}

	protected rolar(direcao: number): void {
		const lista = this.listaRef().nativeElement;
		const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		lista.scrollBy({ left: direcao * lista.clientWidth * 0.8, behavior: reduzir ? 'auto' : 'smooth' });
	}

	// Depois da troca de filtro o layout muda: a atualização espera a rolagem assentar
	private agendarAtualizacao(): void {
		setTimeout(() => this.atualizarSetas(), 350);
	}
}
