// Tema claro/escuro do site. O padrão segue a preferência do navegador (prefers-color-scheme);
// a escolha do visitante fica salva no localStorage e tem prioridade sobre o navegador.

export const CHAVE_TEMA = 'egric-tema';

export const TEMAS = /** @type {const} */ (['light', 'dark']);

// Script inline no <head>: roda antes do primeiro paint, então a página nunca aparece no tema errado.
export const scriptTema = `(function(){var r=document.documentElement;var t=null;try{t=localStorage.getItem('${CHAVE_TEMA}');}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}r.dataset.theme=t;r.style.colorScheme=t;})();`;
