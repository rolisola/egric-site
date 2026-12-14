import Espeleologia from '../../views/espeleologia/espeleologia';
import { ESPELEOLOGIA } from '../../content/paginas';

export const metadata = {
	title: ESPELEOLOGIA.cabecalho.titulo,
	alternates: { canonical: '/espeleologia' },
};

const EspeleologiaPage = () => <Espeleologia />;

export default EspeleologiaPage;
