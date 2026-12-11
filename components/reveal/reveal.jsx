'use client';

import { useReveal } from '../../hooks/useReveal';
import './reveal.css';

const Reveal = ({ as = 'div', className = '', children, ...props }) => {
	const [ref, visivel] = useReveal();
	const classes = ['reveal', visivel && 'is-visible', className].filter(Boolean).join(' ');
	const Elemento = as;

	return (
		<Elemento ref={ref} className={classes} {...props}>
			{children}
		</Elemento>
	);
};

export default Reveal;
