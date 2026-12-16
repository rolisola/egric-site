'use client';

import { useEffect, useRef, useState } from 'react';
import { LuAudioLines } from 'react-icons/lu';

// Ruído filtrado de água corrente e gotas com ecos. Só cria áudio após o clique.
function criarAmbiente(contexto) {
	const agua = contexto.createBufferSource();
	const som = contexto.createBuffer(2, contexto.sampleRate * 8, contexto.sampleRate);
	for (let canal = 0; canal < 2; canal++) {
		const dados = som.getChannelData(canal);
		let anterior = 0;
		for (let i = 0; i < dados.length; i++) {
			anterior = anterior * .96 + (Math.random() - .5) * .024;
			dados[i] = anterior;
		}
	}
	agua.buffer = som;
	agua.loop = true;
	agua.connect(contexto.destination);
	agua.start();

	const gotejar = () => {
		const tom = 480 + Math.random() * 420;
		const inicio = contexto.currentTime;
		for (let eco = 0; eco < 4; eco++) {
			const gota = contexto.createOscillator();
			const volume = contexto.createGain();
			const tempo = inicio + eco * .16;
			gota.frequency.setValueAtTime(tom, tempo);
			gota.frequency.exponentialRampToValueAtTime(tom * 1.65, tempo + .045);
			volume.gain.setValueAtTime(0, tempo);
			volume.gain.linearRampToValueAtTime(.036 * .44 ** eco, tempo + .004);
			volume.gain.exponentialRampToValueAtTime(.00001, tempo + .3);
			gota.connect(volume).connect(contexto.destination);
			gota.start(tempo);
			gota.stop(tempo + .31);
		}
		timer = setTimeout(gotejar, 1200 + Math.random() * 4300);
	};
	let timer = setTimeout(gotejar, 750);
	return () => {
		clearTimeout(timer);
		contexto.close();
	};
}

export default function SomAmbiente() {
	const [ativo, setAtivo] = useState(false);
	const [erro, setErro] = useState(false);
	const parar = useRef(null);

	useEffect(() => () => parar.current?.(), []);

	const alternar = () => {
		if (ativo) {
			parar.current();
			parar.current = null;
		} else {
			try {
				parar.current = criarAmbiente(new AudioContext());
			} catch {
				setErro(true);
				return;
			}
		}
		setAtivo(!ativo);
	};

	if (erro) return <span role="status">Áudio indisponível</span>;
	return (
		<button type="button" aria-pressed={ativo} onClick={alternar}>
			<LuAudioLines aria-hidden="true" /> Som ambiente
			<span className="rv-som__interruptor" aria-hidden="true" />
		</button>
	);
}
