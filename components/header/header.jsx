'use client';

import Link from 'next/link';
import { useState } from 'react';
import useCompactOnScroll from '../../hooks/useCompactOnScroll';
import ThemeToggle from '../tema-toggle/tema-toggle';
import logoBranco from "../../assets/img/logo_atual_branco.png";
import './header.css';

const Header = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	// compact: ao rolar para baixo o header fica mais baixo; ao rolar para cima volta ao normal.
	// scrolled: fora do topo o fundo fica translúcido (exceto com o menu mobile aberto).
	// As alturas ficam no CSS (--header-height / --header-height-compact).
	const { compact, scrolled } = useCompactOnScroll({
		offset: 40,
		disabled: mobileMenuOpen,
	});

	const toggleMobileMenu = () => {
		setMobileMenuOpen(!mobileMenuOpen);
	};

	const closeMobileMenu = () => {
		setMobileMenuOpen(false);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	return (
		<header
			className={[
				'header',
				compact && 'header--compact',
				scrolled && 'header--scrolled',
				mobileMenuOpen && 'header--menu-open',
			].filter(Boolean).join(' ')}
		>
			<div className="header-container">
				<div className="logo">
					<Link href="/" onClick={closeMobileMenu}>
						<img src={logoBranco.src} alt="EGRIC Logo" width={logoBranco.width} height={logoBranco.height} />
					</Link>
				</div>

				{/* Botão hambúrguer para mobile */}
				<button 
					className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
					onClick={toggleMobileMenu}
					aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
					aria-expanded={mobileMenuOpen}
					aria-controls="menu-principal"
					type="button"
				>
					<span></span>
					<span></span>
					<span></span>
				</button>

				{/* Menu de navegação */}
				<nav id="menu-principal" aria-label="Principal" className={`navbar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
					<Link href="/" className="nav-link" onClick={closeMobileMenu}>INÍCIO</Link>
					<Link href="/aboutus" className="nav-link" onClick={closeMobileMenu}>EGRIC</Link>
					<Link href="/espeleologia" className="nav-link" onClick={closeMobileMenu}>ESPELEOLOGIA</Link>
					<Link href="/cursos" className="nav-link" onClick={closeMobileMenu}>CURSOS</Link>
					<Link href="/cartilhas" className="nav-link" onClick={closeMobileMenu}>CARTILHAS</Link>
					<Link href="/galeria" className="nav-link" onClick={closeMobileMenu}>GALERIA</Link>
					<Link href="/comissoes" className="nav-link" onClick={closeMobileMenu}>COMISSÕES</Link>
					<ThemeToggle />
				</nav>
			</div>
		</header>
	);
}

export default Header;
