import Cartilhas from '../../views/cartilhas/cartilhas';
import { CARTILHAS } from '../../content/paginas';

export const metadata = {
	title: CARTILHAS.cabecalho.titulo,
	alternates: { canonical: '/cartilhas' },
};

const CartilhasPage = () => <Cartilhas />;

export default CartilhasPage;
