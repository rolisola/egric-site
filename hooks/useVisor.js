'use client';

import { useState } from 'react';

export default function useVisor() {
	const [aberto, setAberto] = useState(null);

	const abrir = (indice, evento) => {
		evento?.currentTarget.focus({ preventScroll: true });
		setAberto(indice);
	};

	const fechar = () => setAberto(null);

	return { aberto, abrir, fechar };
}
