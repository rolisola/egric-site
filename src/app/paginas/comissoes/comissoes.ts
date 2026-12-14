import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../compartilhados/pagina/pagina';
import { COMISSOES } from '../../conteudo/paginas';

@Component({
	selector: 'app-comissoes',
	imports: [RouterLink, PaginaCabecalho, PaginaChamada, PaginaSecao],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="lista-comissoes" titulo="Frentes de trabalho">
				<ul class="rv-pagina__cartoes">
					@for (comissao of conteudo.lista; track comissao.id) {
						<li [id]="comissao.id" class="rv-pagina__cartao">
							<h3>{{ comissao.titulo }}</h3>
							<p>{{ comissao.descricao }}</p>
							<p><strong>Atividades:</strong> {{ comissao.atividades }}</p>
							@if (comissao.link; as link) {
								<div class="rv-pagina__acoes">
									<a class="rv-botao rv-botao--contorno" [routerLink]="link.to">{{ link.rotulo }}</a>
								</div>
							}
						</li>
					}
				</ul>
			</app-pagina-secao>

			<section class="rv-secao rv-pagina__secao rv-pagina__secao--clara">
				<app-pagina-chamada
					[titulo]="conteudo.chamada.titulo"
					[texto]="conteudo.chamada.texto"
					[rotulo]="conteudo.chamada.rotulo"
					[to]="conteudo.chamada.to"
					[fragmento]="conteudo.chamada.fragmento"
				/>
			</section>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Comissoes {
	protected readonly conteudo = COMISSOES;
}
