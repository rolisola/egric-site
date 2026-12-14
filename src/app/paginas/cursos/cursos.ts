import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginaCabecalho, PaginaSecao, PaginaTexto } from '../../compartilhados/pagina/pagina';
import { CURSOS } from '../../conteudo/paginas';

@Component({
	selector: 'app-cursos',
	imports: [PaginaCabecalho, PaginaSecao, PaginaTexto],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="cursos-disponiveis" titulo="Cursos disponíveis">
				<ul class="rv-pagina__cartoes">
					@for (curso of conteudo.lista; track curso.id) {
						<li [id]="curso.id" class="rv-pagina__cartao">
							<h3>{{ curso.titulo }}</h3>
							<p>{{ curso.descricao }}</p>
							<p><strong>Conteúdo</strong></p>
							<ul class="rv-pagina__lista">
								@for (item of curso.conteudo; track item) {
									<li>{{ item }}</li>
								}
							</ul>
						</li>
					}
				</ul>
			</app-pagina-secao>

			<app-pagina-secao id="como-funciona" [titulo]="conteudo.comoFunciona.titulo" [clara]="true">
				<app-pagina-texto [paragrafos]="conteudo.comoFunciona.paragrafos" />
			</app-pagina-secao>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cursos {
	protected readonly conteudo = CURSOS;
}
