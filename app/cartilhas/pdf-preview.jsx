'use client';

import { Document, Page, pdfjs } from 'react-pdf';

// Worker do PDF.js carregado do CDN, como no site anterior
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PdfPreview = ({ pdf }) => (
	<Document
		file={pdf}
		loading={
			<div className="preview-loading">
				<div className="spinner-small"></div>
			</div>
		}
		error={
			<div className="preview-placeholder">
				<span className="icon-large">📄</span>
			</div>
		}
	>
		<Page pageNumber={1} width={undefined} renderTextLayer={false} renderAnnotationLayer={false} />
	</Document>
);

export default PdfPreview;
