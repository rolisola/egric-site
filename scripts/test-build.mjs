// Roda os testes da saída do build (.next e .cloudflare). Rode depois de `yarn build` e `yarn build:vinext`.
import { spawnSync } from 'node:child_process';

const { status } = spawnSync('yarn', ['vitest', 'run', 'tests/build.test.js'], {
	stdio: 'inherit',
	shell: true,
	env: { ...process.env, CHECK_BUILD: '1' },
});
process.exit(status ?? 1);
