import AboutUs from '../../views/aboutus/aboutus';
import { SOBRE } from '../../content/paginas';

export const metadata = {
	title: SOBRE.cabecalho.titulo,
	alternates: { canonical: '/aboutus' },
};

const AboutUsPage = () => <AboutUs />;

export default AboutUsPage;
