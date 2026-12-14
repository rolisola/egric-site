import Galeria from '../../views/galeria/galeria';
import { GALERIA } from '../../content/paginas';

export const metadata = {
	title: GALERIA.cabecalho.titulo,
	alternates: { canonical: '/galeria' },
};

const GaleriaPage = () => <Galeria />;

export default GaleriaPage;
