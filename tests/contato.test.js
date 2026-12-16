import { describe, expect, it } from 'vitest';
import { LIMITES, mascararTelefone, normalizar, validar } from '../lib/contato';

const valido = {
	nome: 'Maria da Silva',
	email: 'maria@exemplo.com',
	telefone: '(19) 98264-1602',
	mensagem: 'Gostaria de participar da próxima reunião.',
};

describe('normalizar', () => {
	it('remove caracteres invisíveis e normaliza espaços e e-mail', () => {
		const dados = normalizar({ ...valido, nome: '  Maria\u200B   da  Silva ', email: ' MARIA@Exemplo.COM ' });
		expect(dados.nome).toBe('Maria da Silva');
		expect(dados.email).toBe('maria@exemplo.com');
	});

	it('trata valores que não são texto como vazio', () => {
		expect(normalizar({ nome: 1, email: null, telefone: {}, mensagem: [] })).toEqual({
			nome: '',
			email: '',
			telefone: '',
			mensagem: '',
		});
	});
});

describe('validar', () => {
	it('aceita dados válidos', () => {
		expect(validar(normalizar(valido))).toEqual({});
	});

	it.each([
		['nome curto', { nome: 'A' }, 'nome'],
		['nome com números', { nome: 'Maria 123' }, 'nome'],
		['e-mail inválido', { email: 'maria@' }, 'email'],
		['telefone curto', { telefone: '123' }, 'telefone'],
		['telefone com letras', { telefone: '(19) abcde-fghi' }, 'telefone'],
		['mensagem curta', { mensagem: 'oi' }, 'mensagem'],
		['mensagem longa demais', { mensagem: 'a'.repeat(LIMITES.mensagem.max + 1) }, 'mensagem'],
		['links demais', { mensagem: 'veja http://a.com http://b.com http://c.com agora' }, 'mensagem'],
	])('recusa %s', (_descricao, alteracao, campo) => {
		expect(validar(normalizar({ ...valido, ...alteracao }))).toHaveProperty(campo);
	});
});

describe('mascararTelefone', () => {
	it.each([
		['', ''],
		['19', '(19'],
		['1998264', '(19) 9826-4'],
		['1998264160', '(19) 9826-4160'],
		['19982641602', '(19) 98264-1602'],
		['1998264160299', '(19) 98264-1602'],
	])('formata %s como %s', (entrada, esperado) => {
		expect(mascararTelefone(entrada)).toBe(esperado);
	});
});
