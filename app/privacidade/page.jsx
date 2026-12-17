import Link from 'next/link';
import { PaginaLegal } from '../../components/pagina/pagina';
import { EMAIL } from '../../content/paginas';

export const metadata = {
	title: 'Política de Privacidade',
	description: 'Como o Espeleo Grupo Rio Claro usa seus dados e como entrar em contato sobre sua privacidade.',
	alternates: { canonical: '/privacidade' },
};

export default function PrivacidadePage() {
	return (
		<PaginaLegal titulo={metadata.title} lead={metadata.description} imagem="caderno">
			<h2>Quando você escreve para o grupo</h2>
			<p>
				O Espeleo Grupo Rio Claro (EGRIC) pede seu nome, e-mail, telefone e mensagem no formulário de contato.
				Usamos esses dados para entender seu pedido e responder. Evite incluir documentos pessoais ou
				informações de saúde na mensagem.
			</p>
			<p>
				O serviço de e-mail Resend encaminha a mensagem à equipe do EGRIC. O e-mail inclui os dados do
				formulário, a data e a hora do envio e, quando disponível, seu endereço IP. A correspondência
				fica na caixa de e-mail do grupo.
			</p>
			<h2>Como protegemos o formulário</h2>
			<p>
				Ao carregar o formulário, o <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</a> analisa
				sinais do navegador e da conexão, como o endereço IP, para identificar acessos automatizados.
				O site também usa o IP para limitar as tentativas de envio no intervalo de uma hora.
			</p>
			<p>Consulte a <Link href="/cookies">Política de Cookies</Link> para saber como gerenciar os dados no navegador.</p>
			<h2>Como consultar ou corrigir seus dados</h2>
			<p>
				Escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a> para saber se temos dados seus, solicitar uma cópia,
				corrigir informações, perguntar sobre compartilhamento ou pedir a exclusão nos casos previstos pela{' '}
				<a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm">Lei Geral de Proteção de Dados</a>.
			</p>
		</PaginaLegal>
	);
}
