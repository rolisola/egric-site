export const fotoDeRegistro = (registro) => ({
	chave: registro.cena,
	src: registro.foto,
	alt: registro.descricao,
	titulo: registro.titulo,
	detalhe: registro.ano,
	descricao: registro.descricao,
	credito: registro.credito,
	fonte: registro.fonte,
});

export const fotoDeImagem = (imagem, { titulo, detalhe } = {}) => ({
	chave: imagem.src,
	src: imagem.src,
	alt: imagem.alt,
	titulo: titulo ?? imagem.alt,
	detalhe,
	descricao: titulo ? imagem.alt : undefined,
	credito: imagem.credito,
	fonte: imagem.fonte,
});
