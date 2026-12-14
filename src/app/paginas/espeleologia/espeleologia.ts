import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../compartilhados/pagina/pagina';
import { ESPELEOLOGIA } from '../../conteudo/paginas';

@Component({
	selector: 'app-espeleologia',
	imports: [PaginaCabecalho, PaginaChamada, PaginaSecao],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="o-que-e" titulo="O que é">
				<div class="rv-pagina__texto">
					<p>{{ conteudo.definicao }}</p>
				</div>
			</app-pagina-secao>

			<app-pagina-secao id="frentes" titulo="Frentes de trabalho" [clara]="true">
				<ul class="rv-pagina__cartoes">
					@for (frente of conteudo.frentes; track frente.titulo) {
						<li class="rv-pagina__cartao">
							<h3>{{ frente.titulo }}</h3>
							<p>{{ frente.texto }}</p>
						</li>
					}
				</ul>
			</app-pagina-secao>

			<app-pagina-secao id="glossario" [titulo]="conteudo.glossario.titulo">
				<dl class="rv-pagina__glossario">
					@for (item of conteudo.glossario.itens; track item.termo) {
						<div>
							<dt>{{ item.termo }}</dt>
							<dd>{{ item.definicao }}</dd>
						</div>
					}
				</dl>
			</app-pagina-secao>

			<section class="rv-secao rv-pagina__secao rv-pagina__secao--clara">
				<app-pagina-chamada
					[titulo]="conteudo.chamada.titulo"
					[texto]="conteudo.chamada.texto"
					[rotulo]="conteudo.chamada.rotulo"
					[to]="conteudo.chamada.to"
				/>
			</section>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Espeleologia {
	protected readonly conteudo = ESPELEOLOGIA;
}
