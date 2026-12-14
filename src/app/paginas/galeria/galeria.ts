import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginaCabecalho, PaginaChamada, PaginaSecao } from '../../compartilhados/pagina/pagina';
import { IlustracaoCaverna } from '../../shared/ilustracao-caverna/ilustracao-caverna';
import { REGISTROS } from '../../conteudo/diario';
import { GALERIA, INSTAGRAM } from '../../conteudo/paginas';

@Component({
	selector: 'app-galeria',
	imports: [PaginaCabecalho, PaginaChamada, PaginaSecao, IlustracaoCaverna],
	template: `
		<div class="rv-pagina">
			<app-pagina-cabecalho [cabecalho]="conteudo.cabecalho" />

			<app-pagina-secao id="registros" titulo="Registros de campo">
				<ul class="rv-pagina__galeria">
					@for (registro of registros; track registro.titulo; let indice = $index) {
						<li>
							<figure class="rv-pagina__registro">
								@if (registro.foto) {
									<img [src]="registro.foto" [alt]="registro.titulo + '. ' + registro.descricao" loading="lazy" />
								} @else {
									<app-ilustracao-caverna [cena]="registro.cena" [semente]="101 + indice * 37" />
								}
								<figcaption>
									<strong>{{ registro.titulo }}</strong>
									<span>{{ registro.descricao }}</span>
									@if (!registro.foto) {
										<br />
										<small>Ilustração provisória, a foto entra em breve.</small>
									}
								</figcaption>
							</figure>
						</li>
					}
				</ul>
				<p class="rv-pagina__nota">{{ conteudo.nota }}</p>
			</app-pagina-secao>

			<section class="rv-secao rv-pagina__secao rv-pagina__secao--clara">
				<app-pagina-chamada
					titulo="Acompanhe no Instagram"
					texto="Novidades, cursos e expedições são publicados por lá, com fotos de campo."
					rotulo="Abrir o Instagram"
					[href]="instagram"
				/>
			</section>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Galeria {
	protected readonly conteudo = GALERIA;
	protected readonly registros = REGISTROS;
	protected readonly instagram = INSTAGRAM;
}
