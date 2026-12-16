import WaFormatBytes from "@awesome.me/webawesome/dist/components/format-bytes/format-bytes.js";
import { type LitElement, nothing } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import { readNumber, renderFormat } from "../../number-format.js";

/** Unité comptée. */
export type AdsFormatBytesUnit = "byte" | "bit";

/** Écriture de l'unité : abrégée ou en toutes lettres. */
export type AdsFormatBytesDisplay = "short" | "long";

/** Ce que le composant utilise de `wa-format-bytes`. */
interface FormatBytesBehaviour extends LitElement {
	localize: AdsLocalizeController;
}

const FormatBytesBase = WaFormatBytes as unknown as new () => FormatBytesBehaviour;

/**
 * Taille d'un fichier ou d'un envoi, arrondie et écrite selon la langue de la page. Un millier
 * d'octets fait un kilo-octet. Une taille absente, illisible ou négative n'affiche rien.
 *
 * @element ads-format-bytes
 */
export class AdsFormatBytes extends FormatBytesBase {
	static properties = {
		value: { reflect: true },
		unit: { reflect: true },
		display: { reflect: true },
		lang: { reflect: true },
	};

	/** Taille, dans l'unité donnée par `unit`. */
	declare value: number | string | undefined;

	/** Unité comptée : octet (`byte`) ou bit (`bit`). */
	declare unit: AdsFormatBytesUnit;

	/** Unité abrégée (`short`, « 5 Mo ») ou en toutes lettres (`long`, « 5 mégaoctets »). */
	declare display: AdsFormatBytesDisplay;

	/** Langue de la taille. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.value = undefined;
		rememberDefaults(this);
	}

	override render() {
		const size = readNumber(this.value);
		if (!Number.isFinite(size) || size < 0) return nothing;
		return renderFormat(this, this.localize.lang(), () => super.render());
	}
}

customElements.define("ads-format-bytes", AdsFormatBytes);

declare global {
	interface HTMLElementTagNameMap {
		"ads-format-bytes": AdsFormatBytes;
	}
}
