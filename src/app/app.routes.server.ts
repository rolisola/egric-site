import { RenderMode, ServerRoute } from '@angular/ssr';

// Todas as páginas são pré-renderizadas (HTML pronto para buscadores e para o primeiro carregamento).
export const serverRoutes: ServerRoute[] = [
	{
		path: '**',
		renderMode: RenderMode.Prerender,
	},
];
