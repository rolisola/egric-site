import Link from 'next/link';
import { PaginaLegal } from '../../components/pagina/pagina';
import { EMAIL } from '../../content/paginas';

export const metadata = {
	title: 'Política de Cookies',
	description: 'Para que servem os cookies de segurança e como controlar o que fica salvo no navegador.',
	alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
	return (
		<PaginaLegal titulo={metadata.title} lead={metadata.description} imagem="estalactites-santana">
			<h2>O que são cookies?</h2>
			<p>
				Cookies são pequenos registros que o navegador guarda a pedido de um site. Eles podem, por exemplo,
				indicar que você já passou por uma verificação de segurança. O EGRIC não instala cookies próprios
				para publicidade ou análise de audiência.
			</p>
			<h2>Proteção contra envios automáticos</h2>
			<p>
				O formulário de contato usa o Cloudflare Turnstile para identificar robôs. Se a pré-validação estiver
				ativa, a Cloudflare pode gravar o cookie{' '}
				<a href="https://developers.cloudflare.com/cloudflare-challenges/concepts/clearance/"><code>cf_clearance</code></a>{' '}
				para evitar verificações repetidas. A duração desse cookie depende da configuração de segurança do site.
			</p>
			<h2>Como controlar os cookies</h2>
			<p>
				Nas configurações de privacidade do navegador, procure os dados dos sites para consultar, apagar ou
				bloquear cookies. Se a verificação do formulário falhar, você pode escrever diretamente para{' '}
				<a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
			</p>
			<p>
				Ao abrir um link para uma rede social ou um mapa, valem as configurações de cookies daquele serviço.
				Para saber como o EGRIC usa os dados de contato, leia a <Link href="/privacidade">Política de Privacidade</Link>.
			</p>
		</PaginaLegal>
	);
}
