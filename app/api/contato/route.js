/*
 * POST /api/contato — Route Handler do formulário de contato (substitui a antiga Pages Function).
 *
 * Camadas de proteção (na ordem em que são checadas):
 *  1. Só aceita POST com JSON, vindo do próprio site (header Origin).
 *  2. Limite de tamanho do corpo da requisição.
 *  3. Limite de envios por IP (memória desta instância; veja a seção "Formulário de contato" do README).
 *  4. Honeypot: campo invisível que só robôs preenchem.
 *  5. Tempo mínimo de preenchimento.
 *  6. Cloudflare Turnstile (captcha invisível/gerenciado), verificado no servidor.
 *  7. Validação e limpeza de todos os campos (mesmas regras do navegador).
 *  8. E-mail enviado só como texto puro, com o visitante em reply-to (nunca no "from").
 *
 * Variáveis de ambiente: veja .env.example e a seção "Formulário de contato" do README.
 */

import { LIMITES, TEMPO_MAXIMO_MS, TEMPO_MINIMO_MS, normalizar, validar } from '../../../lib/contato';

const MAX_BYTES = 10 * 1024;
const LIMITE_ENVIOS = 5;
const JANELA_MS = 60 * 60 * 1000;
const EMAIL_PADRAO_DESTINO = 'egric.espeleogrupo@gmail.com';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
// Chave secreta de TESTE do Turnstile (sempre aprova) — usada só em desenvolvimento
const TURNSTILE_SECRET_TESTE = '1x0000000000000000000000000000000AA';

const emDesenvolvimento = process.env.NODE_ENV !== 'production';
const envios = new Map();

function responder(status, corpo, extras = {}) {
	return Response.json(corpo, {
		status,
		headers: {
			'Cache-Control': 'no-store',
			'X-Content-Type-Options': 'nosniff',
			...extras,
		},
	});
}

const falha = (status, erro, extras) => responder(status, { ok: false, erro }, extras);

function origemPermitida(request) {
	const origem = request.headers.get('Origin');
	if (!origem) return false;
	const permitidas = process.env.ALLOWED_ORIGINS
		? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
		: [new URL(request.url).origin];
	return permitidas.includes(origem);
}

function ipDoVisitante(request) {
	// Cloudflare define cf-connecting-ip e o visitante não consegue forjá-lo; x-forwarded-for pode vir
	// preenchido pelo próprio cliente, então só é usado quando o cabeçalho acima não existe (ex.: Vercel).
	const cloudflare = request.headers.get('cf-connecting-ip');
	if (cloudflare) return cloudflare.trim();
	const encaminhado = request.headers.get('x-forwarded-for') || '';
	return encaminhado.split(',')[0].trim() || request.headers.get('x-real-ip') || '';
}

/** Retorna os segundos a esperar quando o limite foi atingido; 0 quando o envio pode seguir. */
function esperarSegundos(ip) {
	const chave = `contato:${ip || 'desconhecido'}`;
	const agora = Date.now();

	for (const [k, v] of envios) if (v.reset <= agora) envios.delete(k);
	const registro = envios.get(chave) ?? { count: 0, reset: agora + JANELA_MS };
	if (registro.count >= LIMITE_ENVIOS) return Math.ceil((registro.reset - agora) / 1000);
	registro.count += 1;
	envios.set(chave, registro);
	return 0;
}

async function turnstileValido(token, ip) {
	if (typeof token !== 'string' || !token || token.length > 2048) return false;

	// A chave de teste só entra quando o ambiente é explicitamente "development":
	// se NODE_ENV vier ausente ou diferente em produção, ela aprovaria qualquer captcha.
	const emModoDesenvolvimento = process.env.NODE_ENV === 'development';
	const secreta = process.env.TURNSTILE_SECRET_KEY || (emModoDesenvolvimento ? TURNSTILE_SECRET_TESTE : '');
	if (!secreta) {
		console.error('[contato] TURNSTILE_SECRET_KEY não configurada — recusando envio.');
		return false;
	}

	try {
		const corpo = new FormData();
		corpo.append('secret', secreta);
		corpo.append('response', token);
		if (ip) corpo.append('remoteip', ip);
		const resposta = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body: corpo });
		const resultado = await resposta.json();
		return resultado.success === true;
	} catch (erro) {
		console.error('[contato] Falha ao verificar o Turnstile:', erro);
		return false;
	}
}

function montarEmail({ nome, email, telefone, mensagem }, ip) {
	return {
		assunto: `[Site EGRIC] Contato de ${nome}`,
		texto: [
			'Nova mensagem recebida pelo formulário de contato do site.',
			'',
			`Nome: ${nome}`,
			`E-mail: ${email}`,
			`Telefone: ${telefone}`,
			'',
			'Mensagem:',
			mensagem,
			'',
			'---',
			`Enviado em ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}${ip ? ` · IP ${ip}` : ''}`,
			'Responda este e-mail para falar diretamente com o visitante.',
		].join('\n'),
	};
}

async function enviarEmail(dados, ip) {
	const { assunto, texto } = montarEmail(dados, ip);

	if (process.env.CONTATO_ENVIAR_EMAIL !== 'true') {
		// Modo de teste: nada é enviado.
		if (emDesenvolvimento) {
			console.info(`\n[contato] MODO TESTE — e-mail NÃO enviado\nAssunto: ${assunto}\n${texto}\n`);
		} else {
			console.info('[contato] MODO TESTE — e-mail NÃO enviado', {
				nomeChars: dados.nome.length,
				mensagemChars: dados.mensagem.length,
			});
		}
		return true;
	}

	if (!process.env.RESEND_API_KEY || !process.env.CONTATO_EMAIL_REMETENTE) {
		console.error('[contato] Envio ativado, mas RESEND_API_KEY ou CONTATO_EMAIL_REMETENTE não configurados.');
		return false;
	}

	try {
		const resposta = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				from: process.env.CONTATO_EMAIL_REMETENTE,
				to: [process.env.CONTATO_EMAIL_DESTINO || EMAIL_PADRAO_DESTINO],
				reply_to: dados.email,
				subject: assunto,
				text: texto,
			}),
		});
		if (!resposta.ok) {
			console.error('[contato] Resend respondeu', resposta.status, await resposta.text());
			return false;
		}
		return true;
	} catch (erro) {
		console.error('[contato] Falha ao enviar e-mail:', erro);
		return false;
	}
}

export async function POST(request) {
	if (!origemPermitida(request)) return falha(403, 'Origem não permitida.');

	if (!(request.headers.get('Content-Type') || '').toLowerCase().startsWith('application/json')) {
		return falha(415, 'Formato inválido.');
	}

	const declarado = Number(request.headers.get('Content-Length') || 0);
	if (declarado > MAX_BYTES) return falha(413, 'Mensagem muito grande.');
	const bruto = await request.text();
	if (new TextEncoder().encode(bruto).length > MAX_BYTES) return falha(413, 'Mensagem muito grande.');

	let corpo;
	try {
		corpo = JSON.parse(bruto);
	} catch {
		return falha(400, 'Formato inválido.');
	}
	if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) return falha(400, 'Formato inválido.');

	const ip = ipDoVisitante(request);
	const esperar = esperarSegundos(ip);
	if (esperar) {
		return falha(429, 'Muitas mensagens enviadas. Tente novamente mais tarde.', { 'Retry-After': String(esperar) });
	}

	// Honeypot preenchido: finge sucesso para não dar pistas ao robô.
	if (typeof corpo.website === 'string' && corpo.website.trim() !== '') return responder(200, { ok: true });

	const tempo = Number(corpo.tempoPreenchimento);
	if (!Number.isFinite(tempo) || tempo < TEMPO_MINIMO_MS) {
		return falha(400, 'Envio muito rápido. Aguarde alguns segundos e tente novamente.');
	}
	if (tempo > TEMPO_MAXIMO_MS) return falha(400, 'O formulário expirou. Recarregue a página e tente novamente.');

	if (!(await turnstileValido(corpo.turnstileToken, ip))) {
		return falha(403, 'Não foi possível confirmar que você não é um robô. Tente novamente.');
	}

	// Rejeita campos que não são texto ou que chegam absurdamente grandes antes de normalizar
	for (const campo of ['nome', 'email', 'telefone', 'mensagem']) {
		if (typeof corpo[campo] !== 'string' || corpo[campo].length > LIMITES.mensagem.max * 2) {
			return falha(400, 'Dados inválidos.');
		}
	}

	const dados = normalizar(corpo);
	const erros = validar(dados);
	if (Object.keys(erros).length) return responder(400, { ok: false, erro: 'Verifique os campos destacados.', campos: erros });

	if (!(await enviarEmail(dados, ip))) {
		return falha(502, 'Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.');
	}

	return responder(200, { ok: true });
}
