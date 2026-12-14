/*
 * Link estático: o site é multipágina (Astro), então um <a> comum basta.
 * Mantém a prop `to` dos componentes que vieram do React Router.
 */
export const Link = ({ to, ...props }) => <a href={to} {...props} />;
