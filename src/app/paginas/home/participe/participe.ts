import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES } from '../../../shared/icones';

const PASSOS = [
	{
		titulo: 'Venha a uma reunião',
		texto:
			'Os encontros são semanais, às quartas-feiras, às 18h, na sala 6 do Bloco GII (IGCE) da UNESP, campus Rio Claro. A pauta é divulgada com antecedência e os membros podem sugerir novos assuntos.',
	},
	{
		titulo: 'Conheça o grupo',
		texto: 'Frequente as reuniões, converse com os membros e participe das atividades para conhecer o jeito de trabalhar do EGRIC.',
	},
	{
		titulo: 'Associe-se',
		texto:
			'Quando quiser seguir com o grupo, peça a ficha de inscrição à tesouraria. Ela fica disponível em todas as reuniões, junto com as orientações para novos membros.',
	},
];

@Component({
	selector: 'app-participe',
	imports: [RouterLink, IconeSvg],
	template: `
		<section class="rv-secao rv-participe" id="participe" aria-labelledby="rv-participe-titulo">
			<div class="rv-wrap">
				<h2 id="rv-participe-titulo">Como participar</h2>
				<p class="rv-intro">Não precisa ter experiência. O caminho começa numa reunião aberta.</p>

				<div class="rv-participe__grade">
					<div>
						<ol class="rv-participe__passos">
							@for (passo of passos; track passo.titulo) {
								<li>
									<div>
										<h3>{{ passo.titulo }}</h3>
										<p>{{ passo.texto }}</p>
									</div>
								</li>
							}
						</ol>
						<p class="rv-participe__aviso">
							Data e local podem mudar ao longo do semestre. Antes de ir, confirme a próxima reunião pelo Instagram ou
							por e-mail.
						</p>
					</div>

					<aside class="rv-participe__lateral" aria-label="Outras formas de participar">
						<div class="rv-caixa-info rv-caixa-info--escura">
							<h3>Curso de Introdução à Espeleologia</h3>
							<p>
								Formação de cavernas, segurança, biologia subterrânea e conservação ambiental. A edição de 2026 aconteceu
								de 10 a 12 de abril, na UNESP Rio Claro, e as inscrições da próxima turma são anunciadas no Instagram.
							</p>
							<a class="rv-botao rv-botao--claro" routerLink="/cursos">
								Ver cursos <app-icone [icone]="icones.setaDireita" />
							</a>
						</div>
						<div class="rv-caixa-info">
							<h3>Cartilhas</h3>
							<p>Materiais didáticos sobre segurança, equipamentos e conservação para quem está começando.</p>
							<a class="rv-botao rv-botao--contorno" routerLink="/cartilhas">Ler cartilhas</a>
						</div>
						<div class="rv-caixa-info">
							<h3>Camiseta do EGRIC</h3>
							<p>A camiseta oficial do grupo é feita por encomenda.</p>
							<a
								class="rv-botao rv-botao--contorno"
								href="https://linktr.ee/Egric"
								target="_blank"
								rel="noopener noreferrer"
							>
								Encomendar camiseta
							</a>
						</div>
					</aside>
				</div>
			</div>
		</section>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Participe {
	protected readonly passos = PASSOS;
	protected readonly icones = { setaDireita: ICONES.setaDireita };
}
