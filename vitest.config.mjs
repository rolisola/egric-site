import { defineConfig } from 'vitest/config';

// Config separada do vite.config.ts (que carrega vinext e o plugin da Cloudflare, desnecessários nos testes).
export default defineConfig({
	test: {
		environment: 'node',
		include: ['tests/**/*.test.js'],
	},
});
