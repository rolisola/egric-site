import Header from '../components/header/header';
import Footer from '../components/footer/footer';
import ScrollToHash from '../components/scrolltohash/scrolltohash';
import { siteUrl } from '../lib/site';

// Estilos globais, na mesma ordem de cascata do site Vite anterior.
// Como no site Vite, o CSS das páginas é global. Sem isso, o Next carrega o CSS de cada página
// só na navegação interna e a página aberta direto (F5) perde o layout.
import './globals.css';
import '../styles/fonts.css';
import '../styles/tokens.css';
import '../components/pagina/pagina.css';
import '../views/home/home.css';
import '../styles/styles.css';

const descricao =
	'Site oficial do Espeleo Grupo Rio Claro - Espeleologia, exploração de cavernas e pesquisas científicas.';

export const metadata = {
	metadataBase: new URL(siteUrl),
	applicationName: 'EGRIC',
	title: {
		default: 'EGRIC - Espeleo Grupo Rio Claro',
		template: '%s | EGRIC',
	},
	description: descricao,
	manifest: '/manifest.json',
	icons: { icon: '/favicon.png' },
	openGraph: {
		type: 'website',
		locale: 'pt_BR',
		siteName: 'EGRIC - Espeleo Grupo Rio Claro',
		title: 'EGRIC - Espeleo Grupo Rio Claro',
		description: descricao,
		url: '/',
	},
};

export const viewport = {
	width: 'device-width',
	initialScale: 1,
};

const RootLayout = ({ children }) => (
	<html lang="pt-BR" data-scroll-behavior="smooth">
		<body>
			<a className="pular-menu" href="#conteudo">Pular para o conteúdo</a>
			<ScrollToHash />
			<Header />
			<main id="conteudo">{children}</main>
			<Footer />
		</body>
	</html>
);

export default RootLayout;
