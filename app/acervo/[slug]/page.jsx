import { notFound } from 'next/navigation';
import AcervoPost from '../../../views/acervo/acervo-post';
import { ACERVO_POR_SLUG, POSTS_ACERVO } from '../../../content/acervo';

export function generateStaticParams() {
	return POSTS_ACERVO.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const post = ACERVO_POR_SLUG[slug];
	if (!post) return {};
	return {
		title: `${post.titulo} · Acervo`,
		description: post.resumo,
		alternates: { canonical: `/acervo/${post.slug}` },
	};
}

const AcervoPostPage = async ({ params }) => {
	const { slug } = await params;
	const post = ACERVO_POR_SLUG[slug];
	if (!post) notFound();
	return <AcervoPost post={post} />;
};

export default AcervoPostPage;
