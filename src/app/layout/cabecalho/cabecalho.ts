import { afterNextRender, ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

const DESLOCAMENTO_MINIMO = 8;
const LIMITE_TOPO = 40;

/*
 * Cabeçalho fixo. Ao rolar para baixo fica mais baixo (compacto); ao rolar para cima volta ao normal.
 * Fora do topo o fundo fica translúcido, exceto com o menu mobile aberto.
 */
@Component({
	selector: 'app-cabecalho',
	imports: [RouterLink],
	template: `
		<header
			class="header"
			[class.header--compact]="compacto()"
			[class.header--scrolled]="rolado()"
			[class.header--menu-open]="menuAberto()"
		>
			<div class="header-container">
				<div class="logo">
					<a routerLink="/" (click)="fecharMenu()">
						<img src="/img/logo_atual_branco.png" alt="EGRIC Logo" />
					</a>
				</div>

				<button
					type="button"
					class="mobile-menu-toggle"
					[class.active]="menuAberto()"
					(click)="alternarMenu()"
					aria-label="Toggle menu"
				>
					<span></span>
					<span></span>
					<span></span>
				</button>

				<nav class="navbar" [class.mobile-open]="menuAberto()">
					@for (item of itens; track item.to) {
						<a [routerLink]="item.to" class="nav-link" (click)="fecharMenu()">{{ item.rotulo }}</a>
					}
				</nav>
			</div>
		</header>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cabecalho {
	protected readonly itens = [
		{ to: '/', rotulo: 'INÍCIO' },
		{ to: '/aboutus', rotulo: 'EGRIC' },
		{ to: '/espeleologia', rotulo: 'ESPELEOLOGIA' },
		{ to: '/cursos', rotulo: 'CURSOS' },
		{ to: '/cartilhas', rotulo: 'CARTILHAS' },
		{ to: '/galeria', rotulo: 'GALERIA' },
		{ to: '/comissoes', rotulo: 'COMISSÕES' },
	] as const;

	protected readonly compacto = signal(false);
	protected readonly rolado = signal(false);
	protected readonly menuAberto = signal(false);

	private ultimoY = 0;
	private atualizacaoPendente = false;

	constructor() {
		afterNextRender(() => {
			this.ultimoY = Math.max(window.scrollY, 0);
			this.rolado.set(this.ultimoY > 0);
		});
	}

	@HostListener('window:scroll')
	protected aoRolar(): void {
		if (this.atualizacaoPendente) return;
		this.atualizacaoPendente = true;
		requestAnimationFrame(() => this.atualizarEstado());
	}

	protected alternarMenu(): void {
		this.menuAberto.update((aberto) => !aberto);
	}

	protected fecharMenu(): void {
		if (!this.menuAberto()) return;
		this.menuAberto.set(false);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	private atualizarEstado(): void {
		this.atualizacaoPendente = false;
		const y = Math.max(window.scrollY, 0);
		const delta = y - this.ultimoY;

		this.rolado.set(y > 0);

		if (this.menuAberto()) {
			this.ultimoY = y;
		} else if (y <= LIMITE_TOPO) {
			this.compacto.set(false);
			this.ultimoY = y;
		} else if (Math.abs(delta) >= DESLOCAMENTO_MINIMO) {
			this.compacto.set(delta > 0);
			this.ultimoY = y;
		}
	}
}
