import Cursos from '../../views/cursos/cursos';
import { CURSOS } from '../../content/paginas';

export const metadata = {
	title: CURSOS.cabecalho.titulo,
	alternates: { canonical: '/cursos' },
};

const CursosPage = () => <Cursos />;

export default CursosPage;
