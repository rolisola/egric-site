import Image from 'next/image';
import Link from 'next/link';
import { LuArrowUp, LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa';
import { EMAIL, INSTAGRAM } from '../../content/paginas';
import './footer.css';

const redes = [
	['Instagram', INSTAGRAM, FaInstagram],
	['Facebook', 'https://www.facebook.com/espeleologiaegric', FaFacebook],
	['YouTube', 'https://www.youtube.com/@EGRICESPELEOGRUPORIOCLARO', FaYoutube],
	['WhatsApp', 'https://wa.me/5519982641602', FaWhatsapp],
];

export default function Footer() {
	return (
		<footer className="rodape">
			<div className="rv-wrap">
				<div className="rodape__grade">
					<div>
						<Link href="/" aria-label="EGRIC, ir para a página inicial">
							<Image src="/imagens/egric.webp" width={156} height={100} alt="Espeleo Grupo Rio Claro" unoptimized />
						</Link>
						<div className="rodape__redes">
							{redes.map(([nome, href, Icone]) => (
								<a key={nome} href={href} target="_blank" rel="noopener noreferrer" aria-label={nome}><Icone /></a>
							))}
						</div>
					</div>
					<nav aria-label="Rodapé">
						<h2>Conheça o grupo</h2>
						<Link href="/aboutus">O EGRIC</Link>
						<Link href="/#expedicoes">Expedições</Link>
						<Link href="/comissoes">Comissões</Link>
						<Link href="/acervo">Acervo histórico</Link>
						<Link href="/#participe">Como participar</Link>
					</nav>
					<div className="rodape__contato">
						<h2><Link href="/#contato">Contato</Link></h2>
						<a href="https://maps.app.goo.gl/LqhKgZtp4CEbsiyk6" target="_blank" rel="noopener noreferrer">
							<LuMapPin /> Av. 24 A, 1515, Bela Vista, Rio Claro, SP<br />CEP 13506-900
						</a>
						<a href={`mailto:${EMAIL}`}><LuMail /> {EMAIL}</a>
						<a href="tel:+5519982641602"><LuPhone /> (19) 98264-1602</a>
					</div>
					<a className="rodape__topo" href="#conteudo" aria-label="Voltar ao topo"><LuArrowUp /></a>
				</div>
				<div className="rodape__creditos">
					<div>
						<span>© {new Date().getFullYear()} EGRIC — Espeleo Grupo Rio Claro. Todos os direitos reservados.</span>
						<nav className="rodape__legal" aria-label="Informações legais">
							<Link href="/privacidade">Política de Privacidade</Link>
							<Link href="/termos">Termos de Uso</Link>
							<Link href="/cookies">Política de Cookies</Link>
						</nav>
					</div>
					<div className="rodape__dev">
						<span>Desenvolvido por</span>
						<a href="https://github.com/rolisola" target="_blank" rel="noopener noreferrer">Vitor Rolisola <FaGithub /></a>
						<a href="https://linkedin.com/in/vitor-rolisola" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Vitor Rolisola"><FaLinkedin /></a>
						<a href="mailto:dev.vitor.rolisola@gmail.com" aria-label="E-mail de Vitor Rolisola"><LuMail /></a>
					</div>
				</div>
			</div>
		</footer>
	);
}
