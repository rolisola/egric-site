'use client';

import dynamic from 'next/dynamic';

// O react-pdf depende do navegador (canvas/DOMMatrix): carrega só no cliente.
const PdfPreview = dynamic(() => import('./pdf-preview'), {
	ssr: false,
	loading: () => (
		<div className="preview-loading">
			<div className="spinner-small"></div>
		</div>
	),
});

const CartilhaPreview = ({ pdf }) => <PdfPreview pdf={pdf} />;

export default CartilhaPreview;
