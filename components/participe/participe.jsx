'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import './participe.css';

const PASSOS = [
	{
		titulo: 'Venha a uma reunião',
		texto:
			'Os encontros são quinzenais, em alguma sala do bloco didático do IB (Instituto de Biociências) da UNESP, campus Rio Claro. A sala não é fixa: a pauta e o local são divulgados com antecedência, e os membros podem sugerir novos assuntos.',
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

const Participe = () => (
	<section className="rv-secao rv-participe" id="participe" aria-labelledby="rv-participe-titulo">
		<div className="rv-wrap">
			<h2 id="rv-participe-titulo">Como participar</h2>
			<p className="rv-intro">Não precisa ter experiência. O caminho começa numa reunião aberta.</p>

			<div className="rv-participe__grade">
				<div>
					<ol className="rv-participe__passos">
						{PASSOS.map((passo) => (
							<li key={passo.titulo}>
								<div>
									<h3>{passo.titulo}</h3>
									<p>{passo.texto}</p>
								</div>
							</li>
						))}
					</ol>
					<p className="rv-participe__aviso">
						Data e local podem mudar ao longo do semestre. Antes de ir, confirme a próxima reunião pelo Instagram ou por e-mail.
					</p>
					<div className="rv-participe__acoes">
						<a className="rv-botao rv-botao--claro" href="#contato">Falar com o grupo</a>
						<a className="rv-link" href="https://maps.app.goo.gl/LqhKgZtp4CEbsiyk6" target="_blank" rel="noopener noreferrer">
							Ver no mapa <FaArrowRight aria-hidden="true" />
						</a>
					</div>
				</div>

				<aside className="rv-participe__lateral" aria-label="Outras formas de participar">
					<div className="rv-caixa-info rv-caixa-info--escura">
						<h3>Curso de Introdução à Espeleologia</h3>
						<p>
							Formação de cavernas, segurança, biologia subterrânea e conservação ambiental. A edição de 2026 aconteceu
							de 10 a 12 de abril, na UNESP Rio Claro, e as inscrições da próxima turma são anunciadas no Instagram.
						</p>
						<Link className="rv-botao rv-botao--claro" href="/cursos">
							Ver cursos <FaArrowRight aria-hidden="true" />
						</Link>
					</div>
					<div className="rv-caixa-info">
						<h3>Cartilhas</h3>
						<p>Materiais didáticos sobre segurança, equipamentos e conservação para quem está começando.</p>
						<Link className="rv-botao rv-botao--contorno" href="/cartilhas">
							Ler cartilhas
						</Link>
					</div>
					<div className="rv-caixa-info">
						<h3>Camiseta do EGRIC</h3>
						<p>A camiseta oficial do grupo é feita por encomenda.</p>
						<a className="rv-botao rv-botao--contorno" href="https://linktr.ee/Egric" target="_blank" rel="noopener noreferrer">
							Encomendar camiseta
						</a>
					</div>
				</aside>
			</div>
		</div>
	</section>
);

export default Participe;
