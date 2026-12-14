import Header from '../components/header/header';
import Footer from '../components/footer/footer';
import { siteUrl } from '../lib/site';

// Todo o CSS é global, como era no site Vite (que carregava todas as rotas juntas).
// A ordem abaixo é a mesma da cascata anterior: base, componentes e páginas, e por último styles.css.
import './globals.css';
import '../components/header/header.css';
import '../components/contato/contato.css';
import './home.css';
import '../components/reveal/reveal.css';
import './aboutus/aboutus.css';
import './espeleologia/espeleologia.css';
import './cartilhas/cartilhas.css';
import './cursos/cursos.css';
import './comissoes/comissoes.css';
import '../components/underconstruction/underconstruction.css';
import '../components/footer/footer.css';
import './paginas.css';
import './styles.css';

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
	<html lang="pt-BR">
		<body>
			<Header />
			<main>{children}</main>
			<Footer />
		</body>
	</html>
);

export default RootLayout;
