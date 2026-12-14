import { Routes } from '@angular/router';
import { Home } from './paginas/home/home';
import { Sobre } from './paginas/sobre/sobre';
import { Espeleologia } from './paginas/espeleologia/espeleologia';
import { Cursos } from './paginas/cursos/cursos';
import { Cartilhas } from './paginas/cartilhas/cartilhas';
import { Galeria } from './paginas/galeria/galeria';
import { Comissoes } from './paginas/comissoes/comissoes';

export const routes: Routes = [
	{ path: '', component: Home, title: 'EGRIC - Espeleo Grupo Rio Claro' },
	{ path: 'aboutus', component: Sobre, title: 'Sobre o EGRIC · EGRIC' },
	{ path: 'espeleologia', component: Espeleologia, title: 'Espeleologia · EGRIC' },
	{ path: 'cursos', component: Cursos, title: 'Cursos · EGRIC' },
	{ path: 'cartilhas', component: Cartilhas, title: 'Cartilhas educativas · EGRIC' },
	{ path: 'galeria', component: Galeria, title: 'Galeria · EGRIC' },
	{ path: 'comissoes', component: Comissoes, title: 'Comissões · EGRIC' },
	{ path: '**', redirectTo: '' },
];
