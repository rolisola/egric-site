import Comissoes from '../../views/comissoes/comissoes';
import { COMISSOES } from '../../content/paginas';

export const metadata = {
	title: COMISSOES.cabecalho.titulo,
	alternates: { canonical: '/comissoes' },
};

const ComissoesPage = () => <Comissoes />;

export default ComissoesPage;
