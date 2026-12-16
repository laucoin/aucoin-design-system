import "@awesome.me/webawesome/dist/components/relative-time/relative-time.js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { parseInstant } from "../../civil-date.js";
import { AdsLocalizeController } from "../../i18n.js";
import { knownOption } from "../../known-option.js";

/** Longueur du texte : « il y a 3 minutes », « il y a 3 min » ou « -3 min ». */
export type AdsRelativeTimeFormat = "long" | "short" | "narrow";

const formats = ["long", "short", "narrow"] as const;

/**
 * Temps écoulé ou restant, dans la langue de la page : « il y a 3 jours », « dans 2 heures ». Pour un jour précis,
 * prendre `ads-format-date`.
 *
 * @element ads-relative-time
 */
export class AdsRelativeTime extends LitElement {
	static override properties = {
		date: { reflect: true },
		format: { reflect: true },
		sync: { type: Boolean, reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host([hidden]) {
			display: none;
		}
	`;

	/**
	 * Instant ISO 8601, avec son fuseau : `2026-10-31T13:30:00Z`. Vide, rien ne s'affiche ; illisible non plus, et la
	 * console le dit.
	 */
	declare date: string;

	/** Longueur du texte. */
	declare format: AdsRelativeTimeFormat;

	/** Garde le texte à jour pendant que le temps passe, sans l'annoncer. */
	declare sync: boolean;

	/** Langue du texte. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.date = "";
		this.format = "long";
		this.sync = false;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		if (!changedProperties.has("date") || !this.date || parseInstant(this.date)) return;
		console.warn(`ads-relative-time : « ${this.date} » n'est pas un instant avec son fuseau.`, this);
	}

	// « Hier » serait faux : Web Awesome compte des tranches de 24 heures, pas des jours du calendrier
	override render() {
		const instant = parseInstant(this.date || "");
		if (!instant) return nothing;
		return html`<wa-relative-time
			lang=${this.localize.lang()}
			.date=${instant.toISOString()}
			.format=${knownOption(this.format, formats, "long")}
			numeric="always"
			?sync=${this.sync}
		></wa-relative-time>`;
	}
}

customElements.define("ads-relative-time", AdsRelativeTime);

declare global {
	interface HTMLElementTagNameMap {
		"ads-relative-time": AdsRelativeTime;
	}
}
