import { describe, expect, it } from 'vitest';
import { anosDeEspeleologia, criarAleatorio, gerarRocha } from '../shared/caverna';
import { REGISTROS } from '../content/diario';

describe('anosDeEspeleologia', () => {
	it('não conta o ano antes do aniversário (5 de maio)', () => {
		expect(anosDeEspeleologia(new Date(2026, 4, 4))).toBe(46);
		expect(anosDeEspeleologia(new Date(2026, 4, 5))).toBe(47);
	});
});

describe('gerador de caverna', () => {
	const forma = { largura: 1440, altura: 900, lado: 'top', base: [70, 150], tip: [220, 400], chance: 0.3, step: [28, 80] };

	// Evita erro de hidratação: servidor e navegador precisam gerar exatamente o mesmo desenho.
	it('é determinístico para a mesma semente', () => {
		expect(gerarRocha(criarAleatorio(3), forma)).toBe(gerarRocha(criarAleatorio(3), forma));
		expect(gerarRocha(criarAleatorio(3), forma)).not.toBe(gerarRocha(criarAleatorio(4), forma));
	});
});

describe('diário de campo', () => {
	it('tem registros com título único e cena', () => {
		const titulos = REGISTROS.map((registro) => registro.titulo);
		expect(new Set(titulos).size).toBe(titulos.length);
		for (const registro of REGISTROS) expect(registro.cena).toBeTruthy();
	});
});
