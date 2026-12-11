import React from 'react';

export const metadata = {
	title: 'Espeleologia',
	description: 'O que é espeleologia: a ciência que estuda as cavernas e demais cavidades naturais subterrâneas, sua formação e seus ecossistemas.',
	alternates: { canonical: '/espeleologia' },
};

const Espeleologia = () => {
    return (
        <div className="App">
            <div className="main-content">
                <section id="espeleologia" className="page-shell espeleologia-section">
                    <div className="container">
                        <div className="page-header">
                            <h1>Espeleologia</h1>
                        </div>
                        <div className="content">
                            <p>
                                A espeleologia é a ciência que estuda as cavernas e demais cavidades naturais
                                subterrâneas, sua formação, composição, morfologia, hidrologia, fauna e flora.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Espeleologia;
