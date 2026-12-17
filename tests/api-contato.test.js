import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../app/api/contato/route';

const ORIGEM = 'https://egric.test';
let contadorIp = 0;

const corpoValido = () => ({
	nome: 'Maria da Silva',
	email: 'maria@exemplo.com',
	telefone: '(19) 98264-1602',
	mensagem: 'Gostaria de participar da próxima reunião.',
	website: '',
	tempoPreenchimento: 10_000,
	turnstileToken: 'token-ok',
});

// Cada teste usa um IP próprio para não esbarrar no limite de envios por IP (memória do módulo).
const enviar = (corpo, { origem = ORIGEM, tipo = 'application/json', bruto } = {}) => {
	const headers = { 'Content-Type': tipo, 'cf-connecting-ip': `10.0.0.${++contadorIp}` };
	if (origem) headers.Origin = origem;
	return POST(new Request(`${ORIGEM}/api/contato`, { method: 'POST', headers, body: bruto ?? JSON.stringify(corpo) }));
};

beforeEach(() => {
	vi.stubEnv('TURNSTILE_SECRET_KEY', 'segredo');
	vi.stubEnv('CONTATO_ENVIAR_EMAIL', 'false');
	vi.stubEnv('ALLOWED_ORIGINS', ORIGEM);
	vi.stubGlobal('fetch', vi.fn(async () => Response.json({ success: true })));
	vi.spyOn(console, 'info').mockImplementation(() => {});
	vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('POST /api/contato', () => {
	it('aceita um envio válido (modo teste, sem enviar e-mail)', async () => {
		const resposta = await enviar(corpoValido());
		expect(resposta.status).toBe(200);
		expect(await resposta.json()).toEqual({ ok: true });
		expect(resposta.headers.get('Cache-Control')).toBe('no-store');
		// só a verificação do Turnstile; nada vai para o Resend
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(fetch.mock.calls[0][0]).toContain('turnstile');
	});

	it('recusa origem não permitida ou ausente', async () => {
		expect((await enviar(corpoValido(), { origem: 'https://outro.site' })).status).toBe(403);
		expect((await enviar(corpoValido(), { origem: null })).status).toBe(403);
	});

	it('recusa Content-Type que não é JSON', async () => {
		expect((await enviar(corpoValido(), { tipo: 'text/plain' })).status).toBe(415);
	});

	it('recusa JSON inválido e corpo grande demais', async () => {
		expect((await enviar(null, { bruto: '{nao-e-json' })).status).toBe(400);
		expect((await enviar(null, { bruto: JSON.stringify({ lixo: 'x'.repeat(11 * 1024) }) })).status).toBe(413);
	});

	it('finge sucesso quando o honeypot é preenchido, sem validar o Turnstile', async () => {
		const resposta = await enviar({ ...corpoValido(), website: 'http://spam.com' });
		expect(resposta.status).toBe(200);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('recusa envio rápido demais e formulário expirado', async () => {
		expect((await enviar({ ...corpoValido(), tempoPreenchimento: 500 })).status).toBe(400);
		expect((await enviar({ ...corpoValido(), tempoPreenchimento: 25 * 60 * 60 * 1000 })).status).toBe(400);
	});

	it('recusa quando o Turnstile reprova', async () => {
		fetch.mockResolvedValueOnce(Response.json({ success: false }));
		expect((await enviar(corpoValido())).status).toBe(403);
	});

	it('recusa o envio em produção sem TURNSTILE_SECRET_KEY', async () => {
		vi.stubEnv('TURNSTILE_SECRET_KEY', '');
		expect((await enviar(corpoValido())).status).toBe(403);
	});

	it('devolve os erros por campo quando os dados são inválidos', async () => {
		const resposta = await enviar({ ...corpoValido(), email: 'invalido' });
		expect(resposta.status).toBe(400);
		expect((await resposta.json()).campos).toHaveProperty('email');
	});

	it('limita a 5 envios por hora por IP', async () => {
		const ip = '10.9.9.9';
		const requisicao = () =>
			POST(
				new Request(`${ORIGEM}/api/contato`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json', Origin: ORIGEM, 'cf-connecting-ip': ip },
					body: JSON.stringify(corpoValido()),
				}),
			);
		for (let i = 0; i < 5; i++) expect((await requisicao()).status).toBe(200);
		const bloqueada = await requisicao();
		expect(bloqueada.status).toBe(429);
		expect(Number(bloqueada.headers.get('Retry-After'))).toBeGreaterThan(0);
	});

	it('envia o e-mail pelo Resend quando ativado, com o visitante em reply_to', async () => {
		vi.stubEnv('CONTATO_ENVIAR_EMAIL', 'true');
		vi.stubEnv('RESEND_API_KEY', 're_teste');
		vi.stubEnv('CONTATO_EMAIL_REMETENTE', 'Site EGRIC <contato@egric.test>');
		fetch.mockResolvedValueOnce(Response.json({ success: true })).mockResolvedValueOnce(Response.json({ id: '1' }));

		const resposta = await enviar(corpoValido());
		expect(resposta.status).toBe(200);
		const [url, init] = fetch.mock.calls[1];
		expect(url).toBe('https://api.resend.com/emails');
		const corpo = JSON.parse(init.body);
		expect(corpo.reply_to).toBe('maria@exemplo.com');
		expect(corpo.from).toBe('Site EGRIC <contato@egric.test>');
	});

	it('responde 502 quando o Resend falha', async () => {
		vi.stubEnv('CONTATO_ENVIAR_EMAIL', 'true');
		vi.stubEnv('RESEND_API_KEY', 're_teste');
		vi.stubEnv('CONTATO_EMAIL_REMETENTE', 'contato@egric.test');
		fetch.mockResolvedValueOnce(Response.json({ success: true })).mockResolvedValueOnce(new Response('erro', { status: 500 }));
		expect((await enviar(corpoValido())).status).toBe(502);
	});
});
