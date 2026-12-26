import "@awesome.me/webawesome/dist/components/copy-button/copy-button.js";
import { css, html, LitElement } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import "../icon/icon.js";

/** Ouverture et fermeture de l'infobulle interne : l'application n'a pas à les connaître. */
const internalEvents = ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide", "wa-reposition"];

/**
 * Bouton qui copie un texte en un geste : un lien, un code, un identifiant. L'icône, l'infobulle et l'annonce au
 * lecteur d'écran disent ensemble si la copie a réussi. Le bouton ignore les clics pendant ce message, deux à trois
 * secondes, puis revient au repos.
 *
 * Les navigateurs n'autorisent la copie qu'en HTTPS ou en local ; ailleurs, elle échoue toujours. Ne l'utilisez pas
 * pour un secret (mot de passe, clé, jeton) : toute application peut lire le presse-papiers, et il peut être conservé.
 *
 * @element ads-copy-button
 *
 * @fires {{ value: string }} ads-copy - Le texte est dans le presse-papiers ; `detail.value` est ce texte.
 * @fires {undefined} ads-error - Rien n'est copié : `value` est vide ou le navigateur a refusé.
 *
 * @csspart button - Le bouton natif.
 */
export class AdsCopyButton extends LitElement {
	static override properties = {
		value: { reflect: true },
		copyLabel: { attribute: "copy-label", reflect: true },
		successLabel: { attribute: "success-label", reflect: true },
		errorLabel: { attribute: "error-label", reflect: true },
		disabled: { type: Boolean, reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host {
			display: inline-flex;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		wa-copy-button {
			font-family: var(--wa-font-family-body);
			font-weight: var(--wa-font-weight-body);
			overflow-wrap: anywhere;
		}

		wa-copy-button::part(button) {
			block-size: var(--wa-form-control-height);
		}

		wa-copy-button:state(success) {
			color: var(--wa-color-success-on-quiet);
		}

		wa-copy-button:state(error) {
			color: var(--wa-color-danger-on-quiet);
		}

		wa-copy-button[disabled]::part(button) {
			color: var(--ads-disabled-content);
			opacity: 1;
		}
	`;

	/** Texte à copier, tel quel : il n'est jamais interprété comme du HTML. */
	declare value: string;

	/** Nom du bouton au repos, « Copier » par défaut. Dans une autre langue, remplacez les trois libellés. */
	declare copyLabel: string;

	/** Message d'une copie réussie, « Copié » par défaut. */
	declare successLabel: string;

	/** Message d'une copie échouée, « Échec de la copie » par défaut. */
	declare errorLabel: string;

	/** Désactive le bouton. */
	declare disabled: boolean;

	/** Langue des libellés du bouton. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.value = "";
		this.copyLabel = "";
		this.successLabel = "";
		this.errorLabel = "";
		this.disabled = false;
		for (const name of internalEvents) this.addEventListener(name, this.stopEvent);
	}

	/** Copie la valeur, comme un clic de l'utilisateur. */
	override click(): void {
		this.nativeButton?.click();
	}

	/** Donne le focus au bouton natif. */
	override focus(options?: FocusOptions): void {
		this.nativeButton?.focus(options);
	}

	override render() {
		return html`<wa-copy-button
			exportparts="button"
			lang=${this.labelLanguage}
			.value=${this.value}
			copy-label=${this.copyLabel || this.localize.term("copy")}
			success-label=${this.successLabel || this.localize.term("copied")}
			error-label=${this.errorLabel || this.localize.adsTerm("copyFailed")}
			?disabled=${this.disabled}
			@wa-copy=${this.emitCopy}
			@wa-error=${this.emitError}
		>
			<ads-icon slot="copy-icon" name="copy" variant="regular"></ads-icon>
			<ads-icon slot="success-icon" name="check"></ads-icon>
			<ads-icon slot="error-icon" name="xmark"></ads-icon>
		</wa-copy-button>`;
	}

	private get nativeButton(): HTMLElement | null {
		return this.shadowRoot?.querySelector("wa-copy-button")?.shadowRoot?.querySelector("button") ?? null;
	}

	/** Un libellé de l'application suit la langue de la page, même sans traduction fournie. */
	private get labelLanguage(): string {
		const pageLanguage = this.lang || document.documentElement.lang;
		const isReplaced = [this.copyLabel, this.successLabel, this.errorLabel].some(Boolean);
		return (isReplaced && pageLanguage) || this.localize.lang();
	}

	private readonly stopEvent = (event: Event): void => {
		event.stopImmediatePropagation();
	};

	private readonly emitCopy = (event: CustomEvent<{ value: string }>): void => {
		event.stopPropagation();
		this.dispatchEvent(new CustomEvent("ads-copy", { detail: { value: event.detail.value } }));
	};

	private readonly emitError = (event: Event): void => {
		event.stopPropagation();
		this.dispatchEvent(new CustomEvent("ads-error"));
	};
}

customElements.define("ads-copy-button", AdsCopyButton);

declare global {
	interface HTMLElementTagNameMap {
		"ads-copy-button": AdsCopyButton;
	}
}
