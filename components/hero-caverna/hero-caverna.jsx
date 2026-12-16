'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { LuArrowRight, LuFlashlight, LuMouse } from 'react-icons/lu';
import Exploracao from './exploracao';
import SomAmbiente from './som-ambiente';
import './hero-caverna.css';

const RosaDosVentos = () => (
	<svg width="34" height="34" viewBox="0 0 40 40" fill="none" stroke="currentColor" aria-hidden="true">
		<circle cx="20" cy="20" r="13.5" />
		<path d="M8 8 32 32M32 8 8 32" />
		<path d="M20 0 23 17 40 20 23 23 20 40 17 23 0 20 17 17Z" fill="currentColor" stroke="none" />
		<path d="M20 5V20H35L22 18ZM5 20H20V35L18 22Z" fill="#09293b" stroke="none" />
	</svg>
);

const moverLuz = (evento) => {
	if (evento.pointerType !== 'mouse') return;
	const cena = evento.currentTarget;
	if (evento.target.closest('dialog')) return;
	const area = cena.getBoundingClientRect();
	cena.style.setProperty('--facho-x', evento.clientX - area.left + 'px');
	cena.style.setProperty('--facho-y', evento.clientY - area.top + 'px');
};

const HeroCaverna = () => {
	const exploracao = useRef(null);
	return (
		<section className="rv-hero" id="topo" onPointerMove={moverLuz} aria-labelledby="rv-hero-titulo">
			<Image className="rv-hero__paisagem" src="/imagens/grande-salao.webp" alt="" fill preload unoptimized />
			<div className="rv-hero__luz" aria-hidden="true" />
			<div className="rv-hero__conteudo">
				<div className="rv-hero__grupo">
					<RosaDosVentos />
					Espeleo Grupo Rio Claro
				</div>
				<h1 id="rv-hero-titulo">Explore o mundo<br /> subterrâneo.</h1>
				<p className="rv-hero__lead">
					Desde 1979, unimos pesquisa, exploração e conservação para proteger as cavernas brasileiras.
				</p>
				<div className="rv-hero__acoes">
					<a className="rv-botao rv-botao--claro" href="#quem-somos">
						Conheça o grupo <LuArrowRight aria-hidden="true" />
					</a>
					<button className="rv-botao rv-botao--fantasma" type="button"
						aria-haspopup="dialog" onClick={(evento) => {
							evento.currentTarget.focus({ preventScroll: true });
							exploracao.current.showModal();
						}}>
						<LuFlashlight aria-hidden="true" /> Explorar a caverna
					</button>
				</div>
			</div>
			<div className="rv-hero__base">
				<a href="#quem-somos"><LuMouse aria-hidden="true" /> Role para descobrir</a>
				<SomAmbiente />
			</div>
			<Exploracao ref={exploracao} />
		</section>
	);
};

export default HeroCaverna;
