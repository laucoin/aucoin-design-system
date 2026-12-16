import WaQrCode from "@awesome.me/webawesome/dist/components/qr-code/qr-code.js";
import { css, html, type LitElement, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { rememberDefaults } from "../../default-options.js";

/** Ce que le composant utilise de `wa-qr-code`. */
interface QrCodeBehaviour extends LitElement {
	canvas: HTMLCanvasElement;
	size: number;
	generate(): void;
}

const QrCodeBase = WaQrCode as unknown as new () => QrCodeBehaviour;

/**
 * QR code qui ouvre un lien, ou donne un texte, sur le téléphone qui le vise. Il reste foncé sur fond clair en mode sombre :
 * des téléphones ne lisent pas l'inverse.
 *
 * Donner aussi le lien en texte à côté, avec `ads-copy-button`, pour qui n'a pas de second appareil.
 *
 * Un QR code se photographie : ne pas y mettre un secret durable, comme un mot de passe ou un lien d'accès sans date de fin.
 *
 * @element ads-qr-code
 */
export class AdsQrCode extends QrCodeBase {
	static properties = {
		value: { reflect: true },
		label: { reflect: true },
		size: { type: Number, reflect: true },
		errorCorrection: { attribute: "error-correction", reflect: true },
	};

	/** @internal */
	static css = [
		WaQrCode.css,
		css`
			:host {
				display: inline-block;
				max-inline-size: 100%;
				min-inline-size: 0;
				aspect-ratio: auto;
				color: var(--ads-qr-code-fill);
				forced-color-adjust: none;
			}

			:host([hidden]),
			canvas[hidden] {
				display: none;
			}

			.frame {
				max-inline-size: 100%;
			}

			/* Marge de 4 modules exigée par la norme, sur les 29 du plus petit code : un code plus dense en a davantage */
			canvas {
				display: block;
				box-sizing: border-box;
				block-size: auto;
				aspect-ratio: 1;
				padding: calc(100% * 4 / 29);
				background-color: var(--ads-qr-code-background);
			}
		`,
	];

	/** Lien ou texte donné au téléphone. */
	declare value: string;

	/** Nom du code pour un lecteur d'écran, par exemple « Lien d'invitation ». Obligatoire. */
	declare label: string;

	/** Côté du code, marge comprise, en pixels. Par défaut, 128. Il rétrécit quand la place manque. */
	declare size: number;

	/** Part du code qui peut être abîmée sans empêcher la lecture : `L`, `M`, `Q` ou `H`, de la plus faible à la plus forte. */
	declare errorCorrection: "L" | "M" | "Q" | "H";

	constructor() {
		super();
		this.errorCorrection = "M";
		rememberDefaults(this);
	}

	/**
	 * Web Awesome laisse l'ancien code affiché quand le texte est vide ou trop long.
	 *
	 * @internal
	 */
	override generate(): void {
		this.canvas.width = 0;
		if (this.value && this.size > 0) super.generate();
		const isDrawn = this.canvas.width > 0;
		this.canvas.hidden = !isDrawn;
		if (this.value && !isDrawn)
			console.warn("ads-qr-code : texte trop long, ou option invalide ; rien n'est dessiné.", this);
	}

	protected override render(): TemplateResult {
		return html`<div class="frame" style=${styleMap({ inlineSize: `${String(this.size)}px` })}>
			<canvas
				role="img"
				aria-label=${this.label || this.value}
				hidden
				@transitionend=${this.handleColorChange}
			></canvas>
		</div>`;
	}

	private readonly handleColorChange = (): void => {
		this.generate();
	};
}

customElements.define("ads-qr-code", AdsQrCode);

declare global {
	interface HTMLElementTagNameMap {
		"ads-qr-code": AdsQrCode;
	}
}
