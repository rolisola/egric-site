import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES, type Icone } from '../../../shared/icones';
import { EMAIL } from '../../../conteudo/paginas';

interface Canal {
	readonly nome: string;
	readonly descricao: string;
	readonly url: string;
	readonly icone: Icone;
}

const CANAIS: readonly Canal[] = [
	{ nome: 'Instagram', descricao: '@egric_sp, novidades, cursos e expedições', url: 'https://www.instagram.com/egric_sp/', icone: ICONES.instagram },
	{ nome: 'Facebook', descricao: 'EGRIC, Espeleo Grupo Rio Claro', url: 'https://www.facebook.com/espeleologiaegric/', icone: ICONES.facebookF },
	{ nome: 'YouTube', descricao: 'Vídeos do grupo', url: 'https://www.youtube.com/channel/UC6KR8Aue2iU_RJ6Zy5ploCQ', icone: ICONES.youtube },
	{ nome: 'Todos os links', descricao: 'Formulários, camiseta e redes no Linktree', url: 'https://linktr.ee/Egric', icone: ICONES.link },
];

@Component({
	selector: 'app-canais',
	imports: [IconeSvg],
	template: `
		<div class="rv-canais">
			<div class="rv-canais__email">
				<a [href]="'mailto:' + email">{{ email }}</a>
				<button type="button" class="rv-botao rv-botao--contorno" (click)="copiarEmail()">
					<app-icone [icone]="icones.copiar" /> Copiar e-mail
				</button>
			</div>
			<p class="rv-canais__situacao" aria-live="polite">{{ situacao() }}</p>

			<p class="rv-canais__endereco">
				<app-icone [icone]="icones.mapa" />
				<span>
					UNESP, campus Rio Claro
					<br />
					Av. 24 A, 1515, Bela Vista, Rio Claro, SP
				</span>
			</p>

			<ul class="rv-canais__lista">
				@for (canal of canais; track canal.nome) {
					<li>
						<a [href]="canal.url" target="_blank" rel="noopener noreferrer">
							<app-icone [icone]="canal.icone" />
							<span>
								<b>{{ canal.nome }}</b>
								{{ canal.descricao }}
							</span>
						</a>
					</li>
				}
			</ul>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Canais {
	protected readonly email = EMAIL;
	protected readonly canais = CANAIS;
	protected readonly icones = { copiar: ICONES.copiar, mapa: ICONES.mapa };
	protected readonly situacao = signal('');

	protected async copiarEmail(): Promise<void> {
		try {
			await navigator.clipboard.writeText(EMAIL);
			this.situacao.set('E-mail copiado.');
		} catch {
			this.situacao.set('Não foi possível copiar. Selecione o endereço acima.');
		}
		setTimeout(() => this.situacao.set(''), 3500);
	}
}
