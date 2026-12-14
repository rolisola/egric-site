import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Cabecalho as CabecalhoPagina } from '../../conteudo/paginas';

/** Cabeçalho de página interna: rótulo, título e resumo. */
@Component({
	selector: 'app-pagina-cabecalho',
	template: `
		<header class="rv-pagina__cabecalho">
			<div class="rv-wrap">
				<p class="rv-pagina__eyebrow">{{ cabecalho().eyebrow }}</p>
				<h1>{{ cabecalho().titulo }}</h1>
				<p class="rv-intro">{{ cabecalho().lead }}</p>
			</div>
		</header>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaCabecalho {
	readonly cabecalho = input.required<CabecalhoPagina>();
}

/** Seção com título; o conteúdo entra pela projeção (ng-content). */
@Component({
	selector: 'app-pagina-secao',
	template: `
		<section [id]="id()" [class]="classe()" [attr.aria-labelledby]="id() + '-titulo'">
			<div class="rv-wrap">
				<h2 [id]="id() + '-titulo'">{{ titulo() }}</h2>
				<ng-content />
			</div>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaSecao {
	readonly id = input.required<string>();
	readonly titulo = input.required<string>();
	readonly clara = input(false);

	protected classe(): string {
		return `rv-secao rv-pagina__secao${this.clara() ? ' rv-pagina__secao--clara' : ''}`;
	}
}

@Component({
	selector: 'app-pagina-texto',
	template: `
		<div class="rv-pagina__texto">
			@for (paragrafo of paragrafos(); track paragrafo) {
				<p>{{ paragrafo }}</p>
			}
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaTexto {
	readonly paragrafos = input.required<readonly string[]>();
}

/** Faixa de chamada para outra página (rota interna) ou link externo. */
@Component({
	selector: 'app-pagina-chamada',
	imports: [RouterLink],
	template: `
		<div class="rv-wrap">
			<aside class="rv-pagina__chamada">
				<div>
					<h2>{{ titulo() }}</h2>
					<p>{{ texto() }}</p>
				</div>
				@if (to()) {
					<a class="rv-botao rv-botao--claro" [routerLink]="to()" [fragment]="fragmento()">{{ rotulo() }}</a>
				} @else {
					<a class="rv-botao rv-botao--claro" [href]="href()" target="_blank" rel="noopener noreferrer">{{ rotulo() }}</a>
				}
			</aside>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaChamada {
	readonly titulo = input.required<string>();
	readonly texto = input.required<string>();
	readonly rotulo = input.required<string>();
	readonly to = input<string>();
	readonly fragmento = input<string>();
	readonly href = input<string>();
}
