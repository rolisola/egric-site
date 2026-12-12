/*
 * Geração determinística da "rocha" das ilustrações de caverna (hero e galeria).
 * Mesma semente, mesmo desenho: o resultado não muda entre renderizações.
 */

export const criarAleatorio = (semente) => {
	let estado = semente >>> 0;
	return () => {
		estado = (estado * 1664525 + 1013904223) >>> 0;
		return estado / 4294967296;
	};
};

const sortear = (aleatorio, [minimo, maximo]) => minimo + aleatorio() * (maximo - minimo);

/**
 * Devolve o atributo `d` de um contorno irregular ancorado no topo ou no chão.
 * `base` e `tip` são faixas de altura; `step` é a largura dos trechos; `chance` define
 * a probabilidade de um pico. `bias` aumenta a chance da direita para a esquerda.
 */
export const gerarRocha = (aleatorio, { largura, altura, lado, base, tip, chance, step, bias = 0 }) => {
	const y = (valor) => (lado === 'top' ? valor : altura - valor);
	let x = 0;
	let caminho = `M0 ${y(0)} L0 ${y(sortear(aleatorio, base)).toFixed(1)}`;

	while (x < largura) {
		const largura_trecho = sortear(aleatorio, step);
		if (aleatorio() < chance + bias * (x / largura)) {
			const ponta_x = x + largura_trecho * (0.35 + aleatorio() * 0.3);
			caminho += ` L${ponta_x.toFixed(1)} ${y(sortear(aleatorio, tip)).toFixed(1)}`;
		}
		x += largura_trecho;
		caminho += ` L${Math.min(x, largura).toFixed(1)} ${y(sortear(aleatorio, base)).toFixed(1)}`;
	}

	return `${caminho} L${largura} ${y(0)} Z`;
};

/** Anos desde a fundação (5 de maio de 1979), sem contar o ano antes do aniversário. */
export const anosDeEspeleologia = (hoje = new Date()) => {
	const anos = hoje.getFullYear() - 1979;
	return hoje < new Date(hoje.getFullYear(), 4, 5) ? anos - 1 : anos;
};
