import WaDrawer from "@awesome.me/webawesome/dist/components/drawer/drawer.js";
import { css } from "lit";

import { modalWindow, modalWindowStyles, type ModalCloseSource } from "../../modal-window.js";
import { rememberDefaults } from "../../default-options.js";

/** Origine d'une demande de fermeture : la croix, Échap, un clic à l'extérieur, ou `open` retiré par l'application. */
export type AdsDrawerCloseSource = ModalCloseSource;

/** Côté de l'écran d'où vient le panneau. */
export type AdsDrawerPlacement = "start" | "end" | "top" | "bottom";

/**
 * Panneau qui glisse depuis un côté de l'écran, pour un détail ou des réglages, en gardant la page en vue. Le focus y
 * reste, la page derrière ne défile plus, Échap le ferme et le focus revient où il était. Un contenu avec `autofocus`
 * reçoit le focus à l'ouverture. Une réponse à obtenir avant de continuer se demande plutôt avec `ads-dialog`.
 *
 * Le titre nomme le panneau : sans lui, un avertissement s'affiche dans la console. Si une action échoue, l'application
 * l'affiche dans le panneau avec un `ads-callout`.
 *
 * @element ads-drawer
 *
 * @slot - Contenu. Trop haut pour le panneau, il défile seul.
 * @slot title - Titre, à la place de l'attribut `title`.
 * @slot header-actions - Actions de l'en-tête, avant la croix.
 * @slot footer - Boutons d'action.
 *
 * @fires {undefined} ads-show - Le panneau s'ouvre.
 * @fires {undefined} ads-after-show - Le panneau est ouvert.
 * @fires {{ source: "close-button" | "escape" | "outside" | "application" }} ads-hide - Le panneau va se fermer. Annulable : il reste alors ouvert.
 * @fires {undefined} ads-after-hide - Le panneau est fermé et le focus rendu : l'application peut le placer ailleurs.
 *
 * @cssproperty [--ads-drawer-size=25rem] - Largeur du panneau, ou sa hauteur en haut et en bas, réduite à celle de l'écran.
 */
export class AdsDrawer extends modalWindow(WaDrawer) {
	static properties = {
		open: { type: Boolean, reflect: true },
		title: { reflect: true },
		placement: { reflect: true },
		lightDismiss: { type: Boolean, attribute: "light-dismiss", reflect: true },
		closeLabel: { attribute: "close-label", reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = css`
		${WaDrawer.css}
		${modalWindowStyles}

		:host {
			--show-duration: var(--wa-transition-slow);
			--hide-duration: var(--wa-transition-slow);
		}

		.start,
		.end {
			width: var(--ads-drawer-size, var(--size));
		}

		.top,
		.bottom {
			height: var(--ads-drawer-size, var(--size));
		}

		/* Seul le bord qui touche la page a un contour, visible en sombre où l'ombre ne l'est pas */
		.start {
			border-inline-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-end-radius: var(--wa-border-radius-l);
			border-end-end-radius: var(--wa-border-radius-l);
		}

		.end {
			border-inline-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-start-radius: var(--wa-border-radius-l);
			border-end-start-radius: var(--wa-border-radius-l);
		}

		.top {
			border-block-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-end-start-radius: var(--wa-border-radius-l);
			border-end-end-radius: var(--wa-border-radius-l);
		}

		.bottom {
			border-block-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-start-radius: var(--wa-border-radius-l);
			border-start-end-radius: var(--wa-border-radius-l);
		}
	`;

	/** Panneau ouvert. Pour le rouvrir aussitôt fermé, attendre `ads-after-hide`. */
	declare open: boolean;

	/** Titre du panneau, annoncé à l'ouverture. */
	declare title: string;

	/** Côté de l'écran, dans le sens de lecture : `end` est à droite en français. */
	declare placement: AdsDrawerPlacement;

	/** Un clic à l'extérieur ferme le panneau. */
	declare lightDismiss: boolean;

	/** Nom de la croix, « Fermer » par défaut. */
	declare closeLabel: string | undefined;

	/** Langue du libellé interne. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		this.placement = "end";
		rememberDefaults(this);
	}

	/** @internal */
	override windowClass(): string {
		return `drawer ${this.placement}`;
	}
}

customElements.define("ads-drawer", AdsDrawer);

declare global {
	interface HTMLElementTagNameMap {
		"ads-drawer": AdsDrawer;
	}
}
