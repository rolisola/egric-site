const UnderConstruction = ({
	title = 'Em construção',
	description = 'Estamos preparando este conteúdo. Volte em breve!'
}) => {
	return (
		<section className="page-shell" aria-label="Página em construção">
			<div className="container">
				<div className="page-header">
					<h1>{title}</h1>
					<p className="subtitle">{description}</p>
				</div>
			</div>
		</section>
	);
};

export default UnderConstruction;
