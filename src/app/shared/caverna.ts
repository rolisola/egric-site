/*
 * Geração determinística da "rocha" das ilustrações de caverna (hero e galeria).
 * Mesma semente, mesmo desenho: o resultado não muda entre renderizações.
 */

export type Aleatorio = () => number;
export type Intervalo = readonly [number, number];
export type LadoRocha = 'top' | 'bottom';

export interface FormaRocha {
	largura: number;
	altura: number;
	lado: LadoRocha;
	base: Intervalo;
	tip: Intervalo;
	chance: number;
	step: Intervalo;
	/** Aumenta a chance de pico da direita para a esquerda (0 a 1). */
	bias?: number;
}

export const criarAleatorio = (semente: number): Aleatorio => {
	let estado = semente >>> 0;
	return () => {
		estado = (estado * 1664525 + 1013904223) >>> 0;
		return estado / 4294967296;
	};
};

const sortear = (aleatorio: Aleatorio, [minimo, maximo]: Intervalo): number => minimo + aleatorio() * (maximo - minimo);

/**
 * Devolve o atributo `d` de um contorno irregular ancorado no topo ou no chão.
 * `base` e `tip` são faixas de altura; `step` é a largura dos trechos; `chance` define
 * a probabilidade de um pico.
 */
export const gerarRocha = (aleatorio: Aleatorio, { largura, altura, lado, base, tip, chance, step, bias = 0 }: FormaRocha): string => {
	const y = (valor: number) => (lado === 'top' ? valor : altura - valor);
	let x = 0;
	let caminho = `M0 ${y(0)} L0 ${y(sortear(aleatorio, base)).toFixed(1)}`;

	while (x < largura) {
		const larguraTrecho = sortear(aleatorio, step);
		if (aleatorio() < chance + bias * (x / largura)) {
			const pontaX = x + larguraTrecho * (0.35 + aleatorio() * 0.3);
			caminho += ` L${pontaX.toFixed(1)} ${y(sortear(aleatorio, tip)).toFixed(1)}`;
		}
		x += larguraTrecho;
		caminho += ` L${Math.min(x, largura).toFixed(1)} ${y(sortear(aleatorio, base)).toFixed(1)}`;
	}

	return `${caminho} L${largura} ${y(0)} Z`;
};

/** Anos desde a fundação (5 de maio de 1979), sem contar o ano antes do aniversário. */
export const anosDeEspeleologia = (hoje: Date = new Date()): number => {
	const anos = hoje.getFullYear() - 1979;
	return hoje < new Date(hoje.getFullYear(), 4, 5) ? anos - 1 : anos;
};
