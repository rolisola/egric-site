import Link from 'next/link';
import { PaginaLegal } from '../../components/pagina/pagina';
import { EMAIL } from '../../content/paginas';

export const metadata = {
	title: 'Termos de Uso',
	description: 'Orientações para consultar e compartilhar os materiais do Espeleo Grupo Rio Claro.',
	alternates: { canonical: '/termos' },
};

export default function TermosPage() {
	return (
		<PaginaLegal titulo={metadata.title} lead={metadata.description} imagem="portal-petar">
			<h2>Expedições e cursos</h2>
			<p>
				O EGRIC publica relatos de campo, fotografias e materiais educativos sobre espeleologia.
				Os relatos descrevem atividades que o grupo realizou. A publicação de um roteiro ou de uma foto
				não autoriza a entrada em uma caverna.
			</p>
			<p>
				Para participar de um curso ou de uma saída de campo, <Link href="/#contato">fale com o grupo</Link> e
				confirme as datas, as vagas e os requisitos da atividade.
			</p>
			<h2>Fotos, textos e cartilhas</h2>
			<p>
				Ao compartilhar um material, mantenha os créditos e indique o link da fonte.
				Antes de reproduzir uma obra, confira a licença indicada pelo autor. Se precisar de autorização,
				entre em contato com o titular dos direitos.
			</p>
			<h2>Contato e links externos</h2>
			<p>
				Use o formulário para assuntos relacionados ao EGRIC. Não envie spam nem dados pessoais de outras pessoas
				sem autorização. A <Link href="/privacidade">Política de Privacidade</Link> explica como tratamos as mensagens.
			</p>
			<p>
				Redes sociais, mapas e outros sites que indicamos têm termos próprios. Para comunicar um link quebrado,
				corrigir um crédito ou tirar dúvidas, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
			</p>
		</PaginaLegal>
	);
}
