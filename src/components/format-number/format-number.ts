import WaFormatNumber from "@awesome.me/webawesome/dist/components/format-number/format-number.js";
import { type LitElement, nothing } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import { readNumber, renderFormat } from "../../number-format.js";

/** Ce que le nombre représente. */
export type AdsFormatNumberType = "decimal" | "currency" | "percent";

/** Ce que le composant utilise de `wa-format-number`. */
interface FormatNumberBehaviour extends LitElement {
	localize: AdsLocalizeController;
}

const FormatNumberBase = WaFormatNumber as unknown as new () => FormatNumberBehaviour;

/**
 * Nombre, montant ou pourcentage écrit selon la langue de la page. Il prend la police et la couleur du texte qui
 * l'entoure. Un nombre absent ou illisible n'affiche rien.
 *
 * @element ads-format-number
 */
export class AdsFormatNumber extends FormatNumberBase {
	static properties = {
		value: { reflect: true },
		type: { reflect: true },
		currency: { reflect: true },
		minimumFractionDigits: { type: Number, attribute: "minimum-fraction-digits", reflect: true },
		maximumFractionDigits: { type: Number, attribute: "maximum-fraction-digits", reflect: true },
		lang: { reflect: true },
	};

	/** Nombre à écrire, avec un point comme séparateur décimal. */
	declare value: number | string | undefined;

	/** Nombre (`decimal`), montant (`currency`) ou pourcentage (`percent`) : `0.25` s'écrit alors « 25 % ». */
	declare type: AdsFormatNumberType;

	/** Monnaie d'un montant, en code ISO 4217 : `EUR`. Sans elle, le montant n'est pas affiché. */
	declare currency: string;

	/** Nombre minimal de décimales. Par défaut, celui de la langue et de la monnaie. */
	declare minimumFractionDigits: number | null | undefined;

	/** Nombre maximal de décimales. Par défaut, celui de la langue et de la monnaie. */
	declare maximumFractionDigits: number | null | undefined;

	/** Langue du nombre. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.value = undefined;
		this.currency = "";
		rememberDefaults(this);
	}

	override render() {
		const value = readNumber(this.value);
		if (Number.isNaN(value)) return nothing;
		if (this.type === "currency" && !this.currency) {
			console.warn("ads-format-number : la monnaie est absente.", this);
			return nothing;
		}
		// Une option retirée vaut null, que le navigateur lirait comme zéro décimale
		return renderFormat(this, this.localize.lang(), () =>
			this.localize.number(value, {
				style: this.type,
				currency: this.currency || undefined,
				minimumFractionDigits: this.minimumFractionDigits ?? undefined,
				maximumFractionDigits: this.maximumFractionDigits ?? undefined,
			}),
		);
	}
}

customElements.define("ads-format-number", AdsFormatNumber);

declare global {
	interface HTMLElementTagNameMap {
		"ads-format-number": AdsFormatNumber;
	}
}
