import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	effect,
	ElementRef,
	inject,
	isDevMode,
	PLATFORM_ID,
	signal,
	viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IconeSvg } from '../../../shared/icone/icone';
import { ICONES } from '../../../shared/icones';
import { TURNSTILE_SITE_KEY as SITE_KEY_BUILD } from '../../../../environments/ambiente.gerado';
import {
	CampoContato,
	DadosContato,
	ErrosContato,
	LIMITES,
	mascararTelefone,
	normalizar,
	validar,
} from '../../../shared/contato';

const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
// Em desenvolvimento usa a chave de teste da Cloudflare (sempre aprova)
const SITE_KEY_TESTE = '1x00000000000000000000AA';

interface TurnstileApi {
	render(elemento: HTMLElement, opcoes: Record<string, unknown>): string;
	reset(widgetId: string): void;
	remove(widgetId: string): void;
}

declare global {
	interface Window {
		turnstile?: TurnstileApi;
	}
}

type Situacao = 'idle' | 'enviando' | 'sucesso' | 'erro';

interface CampoFormulario {
	readonly nome: CampoContato;
	readonly rotulo: string;
	readonly type?: string;
	readonly autoComplete?: string;
	readonly inputMode?: string;
	readonly maxLength?: number;
	readonly placeholder?: string;
	readonly multiline?: boolean;
}

const CAMPOS: readonly CampoFormulario[] = [
	{ nome: 'nome', rotulo: 'Nome', type: 'text', autoComplete: 'name', maxLength: LIMITES.nome.max },
	{ nome: 'email', rotulo: 'E-mail', type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: LIMITES.email.max },
	{
		nome: 'telefone',
		rotulo: 'Telefone',
		type: 'tel',
		autoComplete: 'tel-national',
		inputMode: 'tel',
		maxLength: 16,
		placeholder: '(19) 99999-9999',
	},
	{ nome: 'mensagem', rotulo: 'Mensagem', multiline: true },
];

const VAZIO: DadosContato = { nome: '', email: '', telefone: '', mensagem: '' };

let carregandoTurnstile: Promise<TurnstileApi> | undefined;

/* Carrega o script do Turnstile uma única vez, só no navegador. */
function carregarTurnstile(): Promise<TurnstileApi> {
	if (window.turnstile) return Promise.resolve(window.turnstile);
	carregandoTurnstile ??= new Promise((resolver, rejeitar) => {
		const script = document.createElement('script');
		script.src = TURNSTILE_SRC;
		script.async = true;
		script.onload = () => {
			if (window.turnstile) resolver(window.turnstile);
			else rejeitar(new Error('Turnstile indisponível após o carregamento'));
		};
		script.onerror = () => {
			carregandoTurnstile = undefined;
			script.remove();
			rejeitar(new Error('Falha ao carregar o Turnstile'));
		};
		document.head.appendChild(script);
	});
	return carregandoTurnstile;
}

/* Formulário de contato: validação no navegador (a função do servidor revalida tudo) e captcha Turnstile. */
@Component({
	selector: 'app-contato',
	imports: [IconeSvg],
	template: `
		@if (situacao() === 'sucesso') {
			<div class="contato-card card contato-sucesso" role="status">
				<app-icone [icone]="icones.confirmado" classe="contato-sucesso__icone" />
				<h3>Mensagem enviada!</h3>
				<p>Obrigado pelo contato. Responderemos assim que possível pelo e-mail informado.</p>
				<button type="button" class="btn btn-secondary" (click)="novaMensagem()">Enviar outra mensagem</button>
			</div>
		} @else {
			<form class="contato-card card" (submit)="enviar($event)" novalidate>
				<div class="contato-grid">
					@for (campo of campos; track campo.nome) {
						<div class="contato-campo" [class.contato-campo--full]="campo.multiline">
							<label [for]="'contato-' + campo.nome">{{ campo.rotulo }}</label>
							@if (campo.multiline) {
								<textarea
									[id]="'contato-' + campo.nome"
									[name]="campo.nome"
									rows="6"
									[attr.maxlength]="limiteMensagem"
									[value]="valores()[campo.nome]"
									(input)="atualizar(campo.nome, $event)"
									(blur)="marcarTocado(campo.nome)"
									[attr.aria-invalid]="!!erroDe(campo.nome)"
									[attr.aria-describedby]="'contato-' + campo.nome + '-ajuda'"
									required
								></textarea>
							} @else {
								<input
									[id]="'contato-' + campo.nome"
									[name]="campo.nome"
									[attr.type]="campo.type"
									[attr.inputmode]="campo.inputMode"
									[attr.autocomplete]="campo.autoComplete"
									[attr.maxlength]="campo.maxLength"
									[attr.placeholder]="campo.placeholder"
									[value]="valores()[campo.nome]"
									(input)="atualizar(campo.nome, $event)"
									(blur)="marcarTocado(campo.nome)"
									[attr.aria-invalid]="!!erroDe(campo.nome)"
									[attr.aria-describedby]="'contato-' + campo.nome + '-ajuda'"
									required
								/>
							}
							<span [id]="'contato-' + campo.nome + '-ajuda'" class="contato-campo__ajuda">
								@if (erroDe(campo.nome); as erro) {
									<span class="contato-campo__erro">{{ erro }}</span>
								}
								@if (campo.multiline) {
									<span class="contato-campo__contador">{{ valores().mensagem.length }}/{{ limiteMensagem }}</span>
								}
							</span>
						</div>
					}
				</div>

				<!-- Honeypot: invisível para pessoas, robôs costumam preencher -->
				<div class="contato-honeypot" aria-hidden="true">
					<label for="contato-website">Não preencha este campo</label>
					<input id="contato-website" #honeypot type="text" name="website" tabindex="-1" autocomplete="off" value="" />
				</div>

				<div class="contato-captcha" #captcha></div>
				@if (captchaIndisponivel()) {
					<p class="contato-aviso contato-aviso--erro" role="alert">
						A verificação de segurança não carregou. Recarregue a página ou fale conosco pelo e-mail no rodapé.
					</p>
				}

				@if (aviso()) {
					<p class="contato-aviso contato-aviso--erro" role="alert">{{ aviso() }}</p>
				}

				<div class="contato-acoes">
					<button type="submit" class="btn btn-primary" [disabled]="enviando() || captchaIndisponivel()">
						<app-icone [icone]="icones.enviar" /> {{ enviando() ? 'Enviando…' : 'Enviar mensagem' }}
					</button>
					<span class="contato-privacidade">Usamos seus dados apenas para responder ao seu contato.</span>
				</div>
			</form>
		}
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contato {
	protected readonly campos = CAMPOS;
	protected readonly limiteMensagem = LIMITES.mensagem.max;
	protected readonly icones = { enviar: ICONES.enviar, confirmado: ICONES.confirmado };

	protected readonly valores = signal<DadosContato>(VAZIO);
	protected readonly erros = signal<ErrosContato>({});
	protected readonly tocados = signal<Partial<Record<CampoContato, boolean>>>({});
	protected readonly situacao = signal<Situacao>('idle');
	protected readonly aviso = signal('');
	protected readonly token = signal('');
	protected readonly captchaIndisponivel = signal(false);

	protected readonly enviando = () => this.situacao() === 'enviando';

	private readonly navegadorEhBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly siteKey = SITE_KEY_BUILD || (isDevMode() ? SITE_KEY_TESTE : '');
	private readonly honeypot = viewChild<ElementRef<HTMLInputElement>>('honeypot');
	private readonly captcha = viewChild<ElementRef<HTMLElement>>('captcha');
	private widgetId: string | null = null;
	private inicio = 0;

	constructor() {
		afterNextRender(() => {
			this.captchaIndisponivel.set(!this.siteKey);
		});

		// Sempre que o formulário (re)aparece, reinicia o cronômetro e o captcha
		effect((aoLimpar) => {
			const elemento = this.captcha()?.nativeElement;
			if (!this.navegadorEhBrowser || !elemento || this.situacao() === 'sucesso') return;

			this.inicio = Date.now();
			if (!this.siteKey) return;

			let cancelado = false;
			carregarTurnstile()
				.then((turnstile) => {
					if (cancelado) return;
					this.widgetId = turnstile.render(elemento, {
						sitekey: this.siteKey,
						language: 'pt-br',
						theme: 'auto',
						callback: (valor: string) => this.token.set(valor),
						'expired-callback': () => this.token.set(''),
						'error-callback': () => this.token.set(''),
					});
				})
				.catch(() => {
					if (!cancelado) this.captchaIndisponivel.set(true);
				});

			aoLimpar(() => {
				cancelado = true;
				if (this.widgetId !== null && window.turnstile) window.turnstile.remove(this.widgetId);
				this.widgetId = null;
				this.token.set('');
			});
		});
	}

	protected atualizar(campo: CampoContato, evento: Event): void {
		const alvo = evento.target as HTMLInputElement | HTMLTextAreaElement;
		const valor = campo === 'telefone' ? mascararTelefone(alvo.value) : alvo.value;
		const proximos = { ...this.valores(), [campo]: valor };
		this.valores.set(proximos);
		if (this.tocados()[campo]) this.erros.set(validar(normalizar(proximos)));
	}

	protected marcarTocado(campo: CampoContato): void {
		this.tocados.update((atuais) => ({ ...atuais, [campo]: true }));
		this.erros.set(validar(normalizar(this.valores())));
	}

	protected erroDe(campo: CampoContato): string | undefined {
		return this.tocados()[campo] ? this.erros()[campo] : undefined;
	}

	protected novaMensagem(): void {
		this.situacao.set('idle');
	}

	protected async enviar(evento: Event): Promise<void> {
		evento.preventDefault();
		if (this.situacao() === 'enviando') return;

		const dados = normalizar(this.valores());
		const encontrados = validar(dados);
		this.erros.set(encontrados);
		this.tocados.set({ nome: true, email: true, telefone: true, mensagem: true });
		if (Object.keys(encontrados).length) {
			return this.falhar('Verifique os campos destacados.');
		}
		if (!this.token()) {
			return this.falhar('Aguarde a verificação de segurança concluir.');
		}

		this.situacao.set('enviando');
		this.aviso.set('');
		try {
			const resposta = await fetch('/api/contato', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...dados,
					website: this.honeypot()?.nativeElement.value ?? '',
					tempoPreenchimento: Date.now() - this.inicio,
					turnstileToken: this.token(),
				}),
			});
			const resultado = await resposta.json().catch(() => ({}));

			if (resposta.ok && resultado.ok) {
				this.valores.set(VAZIO);
				this.erros.set({});
				this.tocados.set({});
				this.situacao.set('sucesso');
				return;
			}
			if (resultado.campos) this.erros.set(resultado.campos);
			this.falhar(resultado.erro || 'Não foi possível enviar sua mensagem. Tente novamente.');
		} catch {
			this.falhar('Sem conexão com o servidor. Verifique sua internet e tente novamente.');
		}
		this.reiniciarCaptcha();
	}

	private falhar(mensagem: string): void {
		this.situacao.set('erro');
		this.aviso.set(mensagem);
	}

	private reiniciarCaptcha(): void {
		this.token.set('');
		if (this.widgetId !== null && window.turnstile) window.turnstile.reset(this.widgetId);
	}
}
