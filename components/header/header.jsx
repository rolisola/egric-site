'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';
import './header.css';

const paginas = [
	['/', 'Início'],
	['/aboutus', 'O EGRIC'],
	['/espeleologia', 'Espeleologia'],
	['/cursos', 'Cursos'],
	['/cartilhas', 'Cartilhas'],
	['/galeria', 'Galeria'],
	['/acervo', 'Acervo'],
	['/comissoes', 'Comissões'],
];

const Header = () => {
	const caminho = usePathname();
	const [aberto, setAberto] = useState(false);
	const alternador = useRef(null);
	const [rolou, setRolou] = useState(false);

	// Tamanho fixo em todas as páginas; só o fundo muda ao sair do topo.
	useEffect(() => {
		const aoRolar = () => setRolou(window.scrollY > 0);
		aoRolar();
		window.addEventListener('scroll', aoRolar, { passive: true });
		return () => window.removeEventListener('scroll', aoRolar);
	}, []);

	useEffect(() => {
		if (!aberto) return;
		const telaMovel = window.matchMedia('(max-width: 1000px)');
		const aoMudarLayout = () => setAberto(false);
		telaMovel.addEventListener('change', aoMudarLayout);
		return () => telaMovel.removeEventListener('change', aoMudarLayout);
	}, [aberto]);

	const fechar = () => setAberto(false);

	// Na própria página, o clique só volta ao topo e limpa a âncora; em outra página segue o link normal.
	const irPara = (url, evento) => {
		fechar();
		if (caminho !== url) return;
		evento.preventDefault();
		if (window.location.hash) window.history.replaceState(null, '', url);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const aoTeclar = (evento) => {
		if (aberto && evento.key === 'Escape') {
			fechar();
			alternador.current.focus();
		}
	};

	return (
		<header
			className={['header', rolou && 'header--scrolled', aberto && 'header--menu-open'].filter(Boolean).join(' ')}
			onKeyDown={aoTeclar}
			onBlur={(evento) => {
				if (!evento.currentTarget.contains(evento.relatedTarget)) fechar();
			}}
		>
			<div className="header-container">
				<Link href="/" onClick={(evento) => irPara('/', evento)} aria-label="EGRIC, início" className="logo">
					<Image src="/imagens/egric.webp" unoptimized alt="Espeleo Grupo Rio Claro" width={330} height={211} />
				</Link>
				<button type="button" className="mobile-menu-toggle" ref={alternador}
					onClick={(evento) => {
						evento.currentTarget.focus({ preventScroll: true });
						setAberto(!aberto);
					}} aria-expanded={aberto}
					aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-controls="menu-principal">
					{aberto ? <LuX /> : <LuMenu />}
				</button>
				<nav id="menu-principal" aria-label="Principal" className="navbar">
					{paginas.map(([url, nome]) => (
						<Link key={url} href={url}
							className="nav-link" onClick={(evento) => irPara(url, evento)} aria-current={caminho === url ? 'page' : undefined}>
							{nome}
						</Link>
					))}
					<Link href="/#contato" onClick={fechar} className="nav-link nav-link--contato">Contato</Link>
				</nav>
				<Link href="/#participe" className="header-participe" onClick={fechar}>
					Participe <LuArrowUpRight aria-hidden="true" />
				</Link>
			</div>
			{aberto && <div className="header-fundo" onClick={fechar} aria-hidden="true" />}
		</header>
	);
};

export default Header;
