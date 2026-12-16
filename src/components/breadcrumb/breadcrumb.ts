import { css, html, LitElement, nothing } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import { AdsBreadcrumbItem } from "../breadcrumb-item/breadcrumb-item.js";

/**
 * Chemin de la page dans l'application, du plus général au plus précis, pour se repérer et remonter. Ses niveaux sont des
 * `ads-breadcrumb-item` ; le dernier, la page affichée, porte `current` et peut se passer de lien.
 *
 * Un seul fil d'Ariane par page, avant son titre. Trop long, il passe à la ligne.
 *
 * @element ads-breadcrumb
 *
 * @slot - Niveaux du chemin : des `ads-breadcrumb-item`.
 * @slot separator - Séparateur à la place du chevron : une icône ou un caractère, dans un seul élément. Chaque niveau en
 * affiche une copie, où les classes CSS de la page ne s'appliquent pas : un style se met sur l'élément lui-même.
 *
 * @fires {{ href: string }} ads-navigate - Le lien d'un niveau va être suivi dans la page. Annulable : l'application
 * route alors elle-même.
 */
export class AdsBreadcrumb extends LitElement {
	static override properties = {
		label: { reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		.levels {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
		}
	`;

	/** Nom de la navigation pour un lecteur d'écran. Par défaut, « Fil d'Ariane ». */
	declare label: string;

	/** Langue du nom par défaut. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	private readonly levelsObserver = new MutationObserver(() => {
		this.separateLevels();
	});

	constructor() {
		super();
		this.label = "";
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.separateLevels();
		this.levelsObserver.observe(this, {
			childList: true,
			characterData: true,
			subtree: true,
			attributeFilter: ["hidden", "name", "slot"],
		});
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.levelsObserver.disconnect();
	}

	override render() {
		return html`<nav
			aria-label=${this.label || this.localize.adsTerm("breadcrumb")}
			lang=${this.label ? nothing : this.localize.lang()}
		>
			<div class="levels" role="list"><slot></slot></div>
		</nav>`;
	}

	private readonly separateLevels = (): void => {
		const levels = Array.from(this.children)
			.filter((child) => child instanceof AdsBreadcrumbItem)
			.filter((level) => !level.hidden);
		const separator = this.querySelector(':scope > [slot="separator"]');
		for (const level of levels.slice(0, -1)) level.showSeparator(separator ? cloneSeparator(separator) : undefined);
		levels.at(-1)?.hideSeparator();
	};
}

// L'identifiant ne désigne que le séparateur de l'application
function cloneSeparator(separator: Element): Node {
	const clone = separator.cloneNode(true) as Element;
	clone.removeAttribute("id");
	clone.removeAttribute("slot");
	return clone;
}

customElements.define("ads-breadcrumb", AdsBreadcrumb);

declare global {
	interface HTMLElementTagNameMap {
		"ads-breadcrumb": AdsBreadcrumb;
	}
}
