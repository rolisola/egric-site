import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginaCabecalho, PaginaSecao } from '../../compartilhados/pagina/pagina';
import { CARTILHAS } from '../../conteudo/paginas';

@Component({
	selector: 'app-cartilhas',
	imports: [PaginaCabecalho, PaginaSecao],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="lista-cartilhas" titulo="Leia e baixe">
				<ul class="rv-pagina__cartoes">
					@for (cartilha of conteudo.lista; track cartilha.id; let indice = $index) {
						<li [id]="'cartilha-' + cartilha.id" class="rv-pagina__cartao">
							<span class="rv-pagina__numero" aria-hidden="true">{{ numero(indice) }}</span>
							<h3>{{ cartilha.titulo }}</h3>
							<p>{{ cartilha.descricao }}</p>
							<div class="rv-pagina__acoes">
								<a class="rv-botao rv-botao--contorno" [href]="cartilha.pdf" target="_blank" rel="noopener noreferrer">
									Ler online
								</a>
								<a class="rv-botao rv-botao--contorno" [href]="cartilha.pdf" download>Baixar PDF</a>
							</div>
						</li>
					}
				</ul>
				<p class="rv-pagina__nota">{{ conteudo.nota }}</p>
			</app-pagina-secao>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cartilhas {
	protected readonly conteudo = CARTILHAS;

	protected numero(indice: number): string {
		return String(indice + 1).padStart(2, '0');
	}
}
