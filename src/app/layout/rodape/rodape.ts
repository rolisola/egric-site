import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconeSvg } from '../../shared/icone/icone';
import { ICONES } from '../../shared/icones';

@Component({
	selector: 'app-rodape',
	imports: [RouterLink, IconeSvg],
	template: `
		<footer class="footer">
			<div class="footer-main">
				<div class="footer-container">
					<div class="footer-section footer-about">
						<h3>EGRIC</h3>
						<p class="footer-description">
							Espeleo Grupo Rio Claro - Dedicado à exploração, pesquisa e conservação do patrimônio espeleológico
							brasileiro desde sua fundação.
						</p>
						<div class="footer-logo">
							<a
								routerLink="/"
								(click)="irAoTopo()"
								class="footer-logo-link"
								aria-label="Ir para a página inicial"
								title="Voltar ao início"
							>
								<img src="/img/logo_atual_branco.png" alt="EGRIC Logo" />
							</a>
						</div>
					</div>

					<div class="footer-section footer-contact">
						<h3>Contato</h3>
						<ul class="contact-list">
							<li>
								<app-icone [icone]="icones.mapa" classe="footer-icon" />
								<a
									href="https://maps.app.goo.gl/LqhKgZtp4CEbsiyk6"
									target="_blank"
									rel="noopener noreferrer"
									title="Ver no Google Maps"
								>
									Av. 24 A, 1515 - Bela Vista, Rio Claro - SP, CEP 13506-900
								</a>
							</li>
							<li>
								<app-icone [icone]="icones.envelope" classe="footer-icon" />
								<a href="mailto:egric.espeleogrupo@gmail.com">egric.espeleogrupo@gmail.com</a>
							</li>
							<li>
								<app-icone [icone]="icones.telefone" classe="footer-icon" />
								<a href="tel:+5519982641602">(19) 98264-1602</a>
							</li>
							<li>
								<app-icone [icone]="icones.whatsapp" classe="footer-icon" />
								<a href="https://wa.me/5519982641602" target="_blank" rel="noopener noreferrer">WhatsApp</a>
							</li>
						</ul>
					</div>

					<div class="footer-section footer-social">
						<h3>Redes Sociais</h3>
						<p>Acompanhe nossas expedições e atividades</p>
						<div class="social-links">
							@for (rede of redes; track rede.nome) {
								<a
									[href]="rede.url"
									target="_blank"
									rel="noopener noreferrer"
									[attr.aria-label]="rede.nome"
									[class]="'social-link ' + rede.classe"
								>
									<app-icone [icone]="rede.icone" />
								</a>
							}
						</div>
					</div>
				</div>
			</div>

			<div class="footer-bottom">
				<div class="footer-container">
					<div class="footer-bottom-content">
						<p class="copyright">
							&copy; {{ anoAtual }} EGRIC - Espeleo Grupo Rio Claro. <br class="footer-break-mobile" />
							Todos os direitos reservados.
						</p>
						<div class="footer-legal">
							<a href="#privacidade">Política de Privacidade</a>
							<span class="separator">|</span>
							<a href="#termos">Termos de Uso</a>
						</div>
					</div>
				</div>
			</div>

			<div class="footer-developer">
				<div class="footer-container">
					<div class="developer-content">
						<p class="developer-text">
							Desenvolvido com <span class="heart">♥</span> por
							<br class="developer-break-mobile" />
						</p>
						<div class="developer-info">
							<a
								href="https://github.com/rolisola"
								target="_blank"
								rel="noopener noreferrer"
								class="developer-link"
							>
								<app-icone [icone]="icones.globo" classe="dev-icon" />
								<span class="developer-name">Vitor Rolisola</span>
							</a>
							<div class="developer-social">
								<a
									href="https://github.com/rolisola"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="GitHub do Desenvolvedor"
									class="dev-social-link"
								>
									<app-icone [icone]="icones.github" />
								</a>
								<a
									href="https://linkedin.com/in/vitor-rolisola"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="LinkedIn do Desenvolvedor"
									class="dev-social-link"
								>
									<app-icone [icone]="icones.linkedin" />
								</a>
								<a
									href="mailto:dev.vitor.rolisola@gmail.com"
									aria-label="Email do Desenvolvedor"
									class="dev-social-link"
								>
									<app-icone [icone]="icones.envelope" />
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rodape {
	protected readonly icones = {
		mapa: ICONES.mapa,
		envelope: ICONES.envelope,
		telefone: ICONES.telefone,
		whatsapp: ICONES.whatsapp,
		globo: ICONES.globo,
		github: ICONES.github,
		linkedin: ICONES.linkedin,
	};

	protected readonly redes = [
		{ nome: 'Facebook', url: 'https://www.facebook.com/espeleologiaegric', classe: 'facebook', icone: ICONES.facebook },
		{ nome: 'Instagram', url: 'https://www.instagram.com/egric_sp', classe: 'instagram', icone: ICONES.instagram },
		{ nome: 'YouTube', url: 'https://www.youtube.com/@EGRICESPELEOGRUPORIOCLARO', classe: 'youtube', icone: ICONES.youtube },
		{ nome: 'WhatsApp', url: 'https://wa.me/5519982641602', classe: 'whatsapp', icone: ICONES.whatsapp },
	];

	protected readonly anoAtual = new Date().getFullYear();

	protected irAoTopo(): void {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
}
