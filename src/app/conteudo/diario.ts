/*
 * Registros do diário de campo, usados na home e na galeria.
 * Fotos ainda não estão no repositório: cada registro mostra uma arte provisória.
 * Para publicar uma foto, preencha `foto` com o caminho em public/ (ex.: "/galeria/abismo.jpg").
 */
import type { CenaIlustracao } from '../shared/ilustracao-caverna/ilustracao-caverna';

export interface Registro {
	readonly titulo: string;
	readonly descricao: string;
	readonly cena: CenaIlustracao;
	readonly foto: string;
	readonly credito: string;
}

export const REGISTROS: readonly Registro[] = [
	{ titulo: 'Abismo do Suíno', descricao: 'Atividades verticais na primeira expedição do Projeto Arapongas, maio de 2026.', cena: 'vertical', foto: '', credito: 'Yolanda Portella' },
	{ titulo: 'Projeto Arapongas', descricao: 'Primeiro campo de prospecção, edital Ampliando Rotas, maio de 2026.', cena: 'entrada', foto: '', credito: '' },
	{ titulo: 'Espeleomergulho', descricao: 'Expedição subaquática em Minas Gerais, setembro de 2026.', cena: 'mergulho', foto: '', credito: '' },
	{ titulo: 'PETAR', descricao: 'Parque Estadual Turístico do Alto Ribeira, São Paulo.', cena: 'salao', foto: '', credito: '' },
	{ titulo: 'Parque Estadual Intervales', descricao: 'Campo no Vale do Ribeira, fevereiro de 2026.', cena: 'galeria', foto: '', credito: 'Yolanda Portella' },
	{ titulo: 'Curso de Introdução', descricao: 'Curso de Introdução à Espeleologia, UNESP Rio Claro, abril de 2026.', cena: 'grupo', foto: '', credito: '' },
];
