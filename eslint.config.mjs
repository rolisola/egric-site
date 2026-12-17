import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
	globalIgnores(['.claude/**', '.next/**', '.yarn/**', '.cloudflare/**', '.vinext/**', 'dist/**', 'out/**', 'build/**', 'next-env.d.ts']),
	...nextVitals,
]);
