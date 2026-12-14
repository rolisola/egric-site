import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
	selector: 'app-manifesto',
	template: `
		<section class="rv-manifesto" aria-label="Manifesto">
			<figure class="rv-wrap rv-manifesto__grade">
				<span class="rv-manifesto__barra" aria-hidden="true"></span>
				<div>
					<blockquote>
						<p>Proteger o patrimônio espeleológico é também o que nos constitui enquanto espeleólogos e espeleólogas.</p>
					</blockquote>
					<figcaption><b>EGRIC</b>, no Dia Nacional da Espeleologia, 1º de novembro de 2026</figcaption>
				</div>
			</figure>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Manifesto {}
