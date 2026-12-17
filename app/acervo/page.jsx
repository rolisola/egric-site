import Acervo from '../../views/acervo/acervo';
import { ACERVO_HISTORICO } from '../../content/acervo';

export const metadata = {
	title: ACERVO_HISTORICO.cabecalho.titulo,
	alternates: { canonical: '/acervo' },
};

const AcervoPage = () => <Acervo />;

export default AcervoPage;
