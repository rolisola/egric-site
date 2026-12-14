import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Icone } from '../icones';

/** Ícone SVG decorativo (o texto ao redor é que dá significado). */
@Component({
	selector: 'app-icone',
	template: `
		<svg
			[attr.class]="classe() || null"
			[attr.viewBox]="icone().viewBox"
			width="1em"
			height="1em"
			fill="currentColor"
			aria-hidden="true"
			focusable="false"
		>
			@for (caminho of icone().paths; track $index) {
				<path [attr.d]="caminho" />
			}
		</svg>
	`,
	styles: `
		:host {
			display: contents;
		}
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconeSvg {
	readonly icone = input.required<Icone>();
	readonly classe = input<string>('');
}
