import Header from '../components/header/header';
import Footer from '../components/footer/footer';
import ScrollToHash from '../components/scrolltohash/scrolltohash';
import { siteUrl } from '../lib/site';
import { scriptTema } from '../lib/tema';

// Estilos globais, na mesma ordem de cascata do site Vite anterior.
import './globals.css';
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
	<html lang="pt-BR" suppressHydrationWarning>
		<head>
			<script dangerouslySetInnerHTML={{ __html: scriptTema }} />
		</head>
		<body>
			<ScrollToHash />
			<Header />
			<main>{children}</main>
			<Footer />
		</body>
	</html>
);

export default RootLayout;
