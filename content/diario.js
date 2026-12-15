/*
 * Registros do diário de campo, usados na home e na galeria.
 * `foto` recebe o caminho de uma foto real de campo (ex.: "/galeria/abismo.jpg").
 * `imagem` recebe uma imagem ilustrativa gerada por IA; nunca é apresentada como foto de expedição.
 * Sem `foto` nem `imagem`, cada registro mostra uma arte provisória.
 */
export const REGISTROS = [
	{ titulo: 'Abismo do Suíno', descricao: 'Atividades verticais na primeira expedição do Projeto Arapongas, maio de 2026.', cena: 'vertical', foto: '', imagem: '/imagens/caverna-vertical.png', credito: 'Yolanda Portella' },
	{ titulo: 'Projeto Arapongas', descricao: 'Primeiro campo de prospecção, edital Ampliando Rotas, maio de 2026.', cena: 'entrada', foto: '', imagem: '/imagens/entrada-caverna.png', credito: '' },
	{ titulo: 'Espeleomergulho', descricao: 'Expedição subaquática em Minas Gerais, setembro de 2026.', cena: 'mergulho', foto: '', imagem: '/imagens/espeleomergulho.png', credito: '' },
	{ titulo: 'PETAR', descricao: 'Parque Estadual Turístico do Alto Ribeira, São Paulo.', cena: 'salao', foto: '', imagem: '/imagens/salao.png', credito: '' },
	{ titulo: 'Parque Estadual Intervales', descricao: 'Campo no Vale do Ribeira, fevereiro de 2026.', cena: 'galeria', foto: '', imagem: '/imagens/galeria-caverna.png', credito: 'Yolanda Portella' },
	{ titulo: 'Curso de Introdução', descricao: 'Curso de Introdução à Espeleologia, UNESP Rio Claro, abril de 2026.', cena: 'grupo', foto: '', imagem: '/imagens/topografia.png', credito: '' },
];
