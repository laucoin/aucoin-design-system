import { css, html, LitElement, nothing } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import { characterDrawings, characterGestures } from "./character-drawings.js";

/** Personnage de la charte. */
export type AdsCharacterName = "athena" | "hephaestus" | "hermes" | "nemesis";

/**
 * Personnage de la charte. Il fait ses gestes à son apparition, moins de 5 secondes, puis reste immobile. Il l'est dès le
 * départ si l'utilisateur a demandé de réduire les animations.
 *
 * @element ads-character
 *
 * @cssproperty --ads-character-size - Côté du dessin.
 */
export class AdsCharacter extends LitElement {
	static override properties = {
		name: { reflect: true },
		label: { reflect: true },
		lang: { reflect: true },
	};

	static override styles = [
		characterGestures,
		css`
			:host {
				display: inline-block;
				inline-size: var(--ads-character-size, calc(2 * var(--wa-space-3xl)));
				max-inline-size: 100%;
				vertical-align: middle;
			}

			:host([hidden]) {
				display: none;
			}

			/* Un geste peut sortir un peu du cadre */
			svg {
				display: block;
				overflow: visible;
			}
		`,
	];

	/** Personnage affiché. */
	declare name: AdsCharacterName;

	/** Texte lu à la place du nom du personnage. Vide (`label=""`), le personnage est décoratif et ignoré. */
	declare label: string | null | undefined;

	/** Langue du nom lu. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	override render() {
		if (!Object.hasOwn(characterDrawings, this.name)) {
			const names = Object.keys(characterDrawings).join(", ");
			console.warn(`ads-character : « ${this.name} » est inconnu. Noms possibles : ${names}.`, this);
			return nothing;
		}
		const label = this.label ?? this.localize.adsTerm(this.name);
		const isDecorative = label === "";
		return html`<svg
			viewBox="0 0 120 120"
			role=${isDecorative ? nothing : "img"}
			aria-label=${isDecorative ? nothing : label}
			aria-hidden=${isDecorative ? "true" : nothing}
			lang=${this.label === label ? nothing : this.localize.lang()}
		>
			${characterDrawings[this.name]}
		</svg>`;
	}
}

customElements.define("ads-character", AdsCharacter);

declare global {
	interface HTMLElementTagNameMap {
		"ads-character": AdsCharacter;
	}
}
