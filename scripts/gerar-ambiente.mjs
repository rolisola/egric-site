// Gera src/environments/ambiente.gerado.ts a partir de variáveis de ambiente do build (TURNSTILE_SITE_KEY ou VITE_TURNSTILE_SITE_KEY, a que existir).
// A site key do Turnstile é pública (vai para o navegador), por isso não é um segredo.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const destino = 'src/environments/ambiente.gerado.ts';
const siteKey = process.env.TURNSTILE_SITE_KEY ?? process.env.VITE_TURNSTILE_SITE_KEY ?? '';

mkdirSync(dirname(destino), { recursive: true });
writeFileSync(
	destino,
	`// Gerado por scripts/gerar-ambiente.mjs. Não editar.\nexport const TURNSTILE_SITE_KEY = ${JSON.stringify(siteKey)};\n`,
);
console.log(siteKey ? 'Turnstile: site key definida.' : 'Turnstile: TURNSTILE_SITE_KEY vazia; usando a chave de teste em dev.');
