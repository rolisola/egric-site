import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contato } from './contato/contato';
import { HeroCaverna } from './hero-caverna/hero-caverna';
import { QuemSomos } from './quem-somos/quem-somos';
import { Atuacao } from './atuacao/atuacao';
import { Expedicoes } from './expedicoes/expedicoes';
import { Manifesto } from './manifesto/manifesto';
import { DiarioDeCampo } from './diario-de-campo/diario-de-campo';
import { Participe } from './participe/participe';
import { Canais } from './canais/canais';

@Component({
	selector: 'app-home',
	imports: [HeroCaverna, QuemSomos, Atuacao, Expedicoes, Manifesto, DiarioDeCampo, Participe, Canais, Contato],
	template: `
		<div class="rv-home">
			<app-hero-caverna />
			<app-quem-somos />
			<app-atuacao />
			<app-expedicoes />
			<app-manifesto />
			<app-diario-de-campo />
			<app-participe />

			<section class="rv-secao rv-contato" id="contato" aria-labelledby="rv-contato-titulo">
				<div class="rv-wrap rv-contato__grade">
					<div>
						<h2 id="rv-contato-titulo">Fale com o EGRIC</h2>
						<p class="rv-intro">
							Parcerias, imprensa, pesquisa ou dúvidas sobre como participar: escreva para o grupo ou use o formulário.
						</p>
						<app-canais />
					</div>
					<div>
						<app-contato />
					</div>
				</div>
			</section>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
