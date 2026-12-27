import WaDialog from "@awesome.me/webawesome/dist/components/dialog/dialog.js";
import { css } from "lit";

import { modalWindow, modalWindowStyles, type ModalCloseSource } from "../../modal-window.js";
import { rememberDefaults } from "../../default-options.js";

/** Origine d'une demande de fermeture : la croix, Échap, un clic à l'extérieur, ou `open` retiré par l'application. */
export type AdsDialogCloseSource = ModalCloseSource;

/**
 * Fenêtre qui demande une réponse, par-dessus la page : le focus y reste, la page derrière ne défile plus, Échap la
 * ferme et le focus revient où il était. Un contenu avec `autofocus` reçoit le focus à l'ouverture.
 *
 * Le titre nomme la fenêtre : sans lui, un avertissement s'affiche dans la console. Si l'action échoue, l'application
 * l'affiche dans la fenêtre avec un `ads-callout`.
 *
 * @element ads-dialog
 *
 * @slot - Contenu. Trop haut pour l'écran, il défile seul.
 * @slot title - Titre, à la place de l'attribut `title`.
 * @slot header-actions - Actions de l'en-tête, avant la croix.
 * @slot footer - Boutons de réponse.
 *
 * @fires {undefined} ads-show - La fenêtre s'ouvre.
 * @fires {undefined} ads-after-show - La fenêtre est ouverte.
 * @fires {{ source: "close-button" | "escape" | "outside" | "application" }} ads-hide - La fenêtre va se fermer. Annulable : elle reste alors ouverte.
 * @fires {undefined} ads-after-hide - La fenêtre est fermée et le focus rendu : l'application peut le placer ailleurs.
 *
 * @cssproperty [--ads-dialog-width=520px] - Largeur de la fenêtre, réduite si l'écran est plus étroit.
 */
export class AdsDialog extends modalWindow(WaDialog) {
	static properties = {
		open: { type: Boolean, reflect: true },
		title: { reflect: true },
		lightDismiss: { type: Boolean, attribute: "light-dismiss", reflect: true },
		closeLabel: { attribute: "close-label", reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = css`
		${WaDialog.css}

		${modalWindowStyles}

		.dialog {
			width: var(--ads-dialog-width, var(--ads-dialog-default-width));
			border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-radius: var(--wa-border-radius-l);
		}
	`;

	/** Fenêtre ouverte. Pour la rouvrir aussitôt fermée, attendre `ads-after-hide`. */
	declare open: boolean;

	/** Titre de la fenêtre, annoncé à l'ouverture. */
	declare title: string;

	/** Un clic à l'extérieur ferme la fenêtre. */
	declare lightDismiss: boolean;

	/** Nom de la croix, « Fermer » par défaut. */
	declare closeLabel: string | undefined;

	/** Langue du libellé interne. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		rememberDefaults(this);
	}
}

customElements.define("ads-dialog", AdsDialog);

declare global {
	interface HTMLElementTagNameMap {
		"ads-dialog": AdsDialog;
	}
}
