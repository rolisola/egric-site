'use client';

import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { CHAVE_TEMA } from '../../lib/tema';

const aplicarTema = (tema) => {
	const raiz = document.documentElement;
	raiz.dataset.theme = tema;
	raiz.style.colorScheme = tema;
};

const salvarEscolha = (tema) => {
	try {
		localStorage.setItem(CHAVE_TEMA, tema);
	} catch {
		// Sem armazenamento (modo privado, por exemplo): o tema vale só nesta visita.
	}
};

const temEscolhaSalva = () => {
	try {
		return localStorage.getItem(CHAVE_TEMA) !== null;
	} catch {
		return false;
	}
};

const ThemeToggle = () => {
	// Começa com o tema que o script inline já aplicou; o estado só lê o <html> depois da montagem.
	const [tema, setTema] = useState('dark');

	useEffect(() => {
		setTema(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

		// Sem escolha salva, acompanha a troca de tema do navegador/sistema em tempo real.
		const preferencia = window.matchMedia('(prefers-color-scheme: light)');
		const acompanharNavegador = () => {
			if (temEscolhaSalva()) return;
			const novo = preferencia.matches ? 'light' : 'dark';
			aplicarTema(novo);
			setTema(novo);
		};

		preferencia.addEventListener('change', acompanharNavegador);
		return () => preferencia.removeEventListener('change', acompanharNavegador);
	}, []);

	const alternarTema = () => {
		const proximo = tema === 'light' ? 'dark' : 'light';
		aplicarTema(proximo);
		salvarEscolha(proximo);
		setTema(proximo);
	};

	const nomeDoProximo = tema === 'light' ? 'escuro' : 'claro';
	const Icone = tema === 'light' ? FaMoon : FaSun;

	return (
		<button
			type="button"
			className="tema-toggle"
			onClick={alternarTema}
			aria-label={`Ativar tema ${nomeDoProximo}`}
			title={`Tema ${nomeDoProximo}`}
		>
			<Icone aria-hidden="true" />
		</button>
	);
};

export default ThemeToggle;
