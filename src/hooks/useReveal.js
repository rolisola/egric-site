import { useEffect, useRef, useState } from 'react';

const LIMIAR_PADRAO = 0.15;

export const useReveal = (limiar = LIMIAR_PADRAO) => {
	const ref = useRef(null);
	const [visivel, setVisivel] = useState(false);

	useEffect(() => {
		const elemento = ref.current;
		if (!elemento) return undefined;
		if (typeof IntersectionObserver === 'undefined') {
			setVisivel(true);
			return undefined;
		}

		const observador = new IntersectionObserver(
			([entrada]) => {
				if (!entrada.isIntersecting) return;
				setVisivel(true);
				observador.disconnect();
			},
			{ threshold: limiar },
		);
		observador.observe(elemento);
		return () => observador.disconnect();
	}, [limiar]);

	return [ref, visivel];
};
