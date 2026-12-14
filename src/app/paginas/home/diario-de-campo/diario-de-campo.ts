import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { IconeSvg } from '../../../shared/icone/icone';
import { IlustracaoCaverna } from '../../../shared/ilustracao-caverna/ilustracao-caverna';
import { ICONES } from '../../../shared/icones';
import { REGISTROS, type Registro } from '../../../conteudo/diario';

const legendaDoRegistro = (registro: Registro): string => {
	if (registro.foto && registro.credito) return `${registro.descricao} Foto: ${registro.credito}.`;
	if (registro.foto) return registro.descricao;
	return `${registro.descricao} Ilustração provisória, a foto entra em breve.`;
};

/* Galeria de registros com caixa ampliada (dialog nativo: foco e tecla Esc já vêm prontos). */
@Component({
	selector: 'app-diario-de-campo',
	imports: [IconeSvg, IlustracaoCaverna],
	template: `
		<section class="rv-secao rv-diario" id="galeria" aria-labelledby="rv-diario-titulo">
			<div class="rv-wrap">
				<h2 id="rv-diario-titulo">Diário de campo</h2>
				<p class="rv-intro">Registros das atividades do grupo. Toque em um registro para ampliar.</p>

				<div class="rv-galeria">
					@for (registro of registros; track registro.titulo; let indice = $index) {
						<button
							type="button"
							class="rv-galeria__item"
							[class.rv-galeria__item--destaque]="indice === 0"
							(click)="abrir(indice)"
							[attr.aria-label]="'Ampliar: ' + registro.titulo"
						>
							<span class="rv-galeria__midia">
								@if (registro.foto) {
									<img [src]="registro.foto" [alt]="registro.titulo + '. ' + registro.descricao" loading="lazy" />
								} @else {
									<app-ilustracao-caverna [cena]="registro.cena" [semente]="101 + indice * 37" />
								}
							</span>
							@if (!registro.foto) {
								<span class="rv-galeria__selo">Ilustração</span>
							}
							<span class="rv-galeria__legenda">
								<b>{{ registro.titulo }}</b>
								@if (indice === 0) {
									<span>{{ registro.descricao }}</span>
								}
							</span>
						</button>
					}
				</div>
			</div>

			<dialog
				#caixa
				class="rv-caixa"
				aria-labelledby="rv-caixa-titulo"
				(click)="aoClicarNoFundo($event)"
				(keydown)="aoTeclar($event)"
				(close)="aberto.set(null)"
			>
				@if (registroAberto(); as registro) {
					<div class="rv-caixa__conteudo">
						<div class="rv-caixa__midia">
							@if (registro.foto) {
								<img [src]="registro.foto" [alt]="registro.titulo + '. ' + registro.descricao" />
							} @else {
								<app-ilustracao-caverna [cena]="registro.cena" [semente]="101 + aberto()! * 37" />
							}
						</div>
						<div class="rv-caixa__barra">
							<div>
								<h3 id="rv-caixa-titulo">{{ registro.titulo }}</h3>
								<p>{{ legenda(registro) }}</p>
							</div>
							<div class="rv-caixa__controles">
								<button type="button" class="rv-redondo rv-redondo--claro" (click)="mudar(-1)" aria-label="Registro anterior">
									<app-icone [icone]="icones.esquerda" />
								</button>
								<button type="button" class="rv-redondo rv-redondo--claro" (click)="mudar(1)" aria-label="Próximo registro">
									<app-icone [icone]="icones.direita" />
								</button>
								<button type="button" class="rv-redondo rv-redondo--claro" (click)="fechar()" aria-label="Fechar">
									<app-icone [icone]="icones.fechar" />
								</button>
							</div>
						</div>
					</div>
				}
			</dialog>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiarioDeCampo {
	protected readonly registros = REGISTROS;
	protected readonly icones = {
		esquerda: ICONES.chevronEsquerda,
		direita: ICONES.chevronDireita,
		fechar: ICONES.fechar,
	};

	protected readonly aberto = signal<number | null>(null);
	protected readonly registroAberto = computed(() => {
		const indice = this.aberto();
		return indice === null ? null : REGISTROS[indice];
	});

	private readonly caixa = viewChild.required<ElementRef<HTMLDialogElement>>('caixa');

	protected legenda(registro: Registro): string {
		return legendaDoRegistro(registro);
	}

	protected abrir(indice: number): void {
		this.aberto.set(indice);
		this.caixa().nativeElement.showModal();
	}

	protected fechar(): void {
		this.caixa().nativeElement.close();
	}

	protected mudar(passo: number): void {
		this.aberto.update((atual) => ((atual ?? 0) + passo + REGISTROS.length) % REGISTROS.length);
	}

	protected aoTeclar(evento: KeyboardEvent): void {
		if (evento.key === 'ArrowRight') this.mudar(1);
		if (evento.key === 'ArrowLeft') this.mudar(-1);
	}

	protected aoClicarNoFundo(evento: MouseEvent): void {
		if (evento.target === this.caixa().nativeElement) this.fechar();
	}
}
