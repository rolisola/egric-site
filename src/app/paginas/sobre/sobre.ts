import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginaCabecalho, PaginaSecao, PaginaTexto } from '../../compartilhados/pagina/pagina';
import { SOBRE } from '../../conteudo/paginas';

@Component({
	selector: 'app-sobre',
	imports: [PaginaCabecalho, PaginaSecao, PaginaTexto],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="historia" [titulo]="conteudo.historia.titulo">
				<app-pagina-texto [paragrafos]="conteudo.historia.paragrafos" />
			</app-pagina-secao>

			<app-pagina-secao id="objetivos" [titulo]="conteudo.objetivos.titulo" [clara]="true">
				<ul class="rv-pagina__lista">
					@for (item of conteudo.objetivos.itens; track item) {
						<li>{{ item }}</li>
					}
				</ul>
			</app-pagina-secao>

			<app-pagina-secao id="rede" [titulo]="conteudo.rede.titulo">
				<app-pagina-texto [paragrafos]="conteudo.rede.paragrafos" />
			</app-pagina-secao>

			<app-pagina-secao id="encontros" [titulo]="conteudo.encontros.titulo" [clara]="true">
				<app-pagina-texto [paragrafos]="conteudo.encontros.paragrafos" />
			</app-pagina-secao>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sobre {
	protected readonly conteudo = SOBRE;
}
