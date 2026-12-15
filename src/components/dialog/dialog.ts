import "@awesome.me/webawesome/dist/components/button/button.js";
import WaDialog from "@awesome.me/webawesome/dist/components/dialog/dialog.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, type LitElement, type PropertyValues } from "lit";
import { classMap } from "lit/directives/class-map.js";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import { focusedPath, restoreFocus } from "../../restore-focus.js";

/** Origine d'une demande de fermeture : la croix, Échap, un clic à l'extérieur, ou `open` retiré par l'application. */
export type AdsDialogCloseSource = "close-button" | "escape" | "outside" | "application";

/** Ce que le rendu utilise de `wa-dialog`, privé dans ses types. */
interface DialogBehaviour extends LitElement {
	dialog: HTMLDialogElement;
	hasSlotController: { test(name: string): boolean };
	requestClose(source: Element): Promise<void>;
	handleOpenChange(): void;
	handleDialogCancel(event: Event): void;
	handleDialogPointerDown(event: PointerEvent): Promise<void>;
}

const DialogBase = WaDialog as unknown as new () => DialogBehaviour;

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
 * @cssproperty [--ads-dialog-width=31rem] - Largeur de la fenêtre, réduite si l'écran est plus étroit.
 */
export class AdsDialog extends DialogBase {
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

		.dialog {
			width: var(--ads-dialog-width, var(--width));
			border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			overflow-wrap: anywhere;
		}

		.title {
			min-width: 0;
			font-family: var(--wa-font-family-heading);
		}

		@media (max-width: 420px) {
			:host {
				--spacing: var(--wa-space-m);
			}
		}

		/* Écran très bas, ou page agrandie à 400 % : titre et actions ne laisseraient rien au contenu (WCAG 1.4.10) */
		@media (max-height: 320px) {
			.dialog {
				display: block;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			.dialog.pulse {
				animation: none;
			}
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

	private readonly localize = new AdsLocalizeController(this);

	private closeSource: AdsDialogCloseSource = "escape";

	private isClosing = false;

	private pathToTrigger: HTMLElement[] = [];

	constructor() {
		super();
		this.title = "";
		this.addEventListener("wa-show", this.handleShow);
		this.addEventListener("wa-after-show", this.handleAfterShow);
		this.addEventListener("wa-hide", this.handleHide);
		this.addEventListener("wa-after-hide", this.handleAfterHide);
		rememberDefaults(this);
	}

	// Web Awesome ouvre sans événement ni autofocus une fenêtre déjà ouverte à son premier rendu
	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		const isOpen = this.open;
		this.open = false;
		super.firstUpdated(changedProperties);
		this.open = isOpen;
		if (isOpen) this.handleOpenChange();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const isNamed = this.title !== "" || this.querySelector(':scope > [slot="title"]') !== null;
		if (changedProperties.has("open") && this.open && !isNamed) {
			console.warn("ads-dialog : sans titre, la fenêtre n'a pas de nom pour un lecteur d'écran.", this);
		}
	}

	/**
	 * Une seconde demande pendant la fermeture ne la recommence pas.
	 *
	 * @internal
	 */
	override async requestClose(source: Element): Promise<void> {
		if (!this.isClosing) await super.requestClose(source);
	}

	/** @internal */
	override handleOpenChange(): void {
		this.closeFrom("application", () => {
			super.handleOpenChange();
		});
	}

	/** Web Awesome demande la fermeture pendant `close` ; hors d'ici, seule la touche Échap la demande. */
	private closeFrom(source: AdsDialogCloseSource, close: () => void): void {
		this.closeSource = source;
		close();
		this.closeSource = "escape";
	}

	// title="" sur la fenêtre : sans lui, le navigateur montrerait le titre en infobulle au survol
	override render() {
		return html`<dialog
			class=${classMap({ dialog: true, open: this.open })}
			aria-labelledby="title"
			title=""
			@cancel=${this.handleCancel}
			@pointerdown=${this.handlePointerDown}
		>
			<div class="header">
				<h2 class="title" id="title"><slot name="title">${this.title}</slot></h2>
				<div class="header-actions">
					<slot name="header-actions"></slot>
					${this.renderCloseButton()}
				</div>
			</div>
			<div class="body"><slot></slot></div>
			<div class="footer" ?hidden=${!this.hasSlotController.test("footer")}><slot name="footer"></slot></div>
		</dialog>`;
	}

	private renderCloseButton() {
		const ownLabel = this.closeLabel ?? "";
		return html`<wa-button
			appearance="plain"
			lang=${this.localize.labelLang(ownLabel)}
			@click=${this.handleCloseClick}
			@wa-load=${stopEvent}
			@wa-error=${stopEvent}
			><wa-icon library="system" name="xmark" label=${ownLabel || this.localize.term("close")}></wa-icon
		></wa-button>`;
	}

	// Le focus est rendu avant l'événement : l'application peut encore le placer ailleurs
	private async finishClosing(): Promise<void> {
		await restoreFocus(this.pathToTrigger);
		this.dispatchEvent(new CustomEvent("ads-after-hide"));
	}

	private readonly handleCloseClick = (): void => {
		this.closeFrom("close-button", () => void this.requestClose(this.dialog));
	};

	private readonly handleCancel = (event: Event): void => {
		this.handleDialogCancel(event);
	};

	private readonly handlePointerDown = (event: PointerEvent): void => {
		this.closeFrom("outside", () => void this.handleDialogPointerDown(event));
	};

	private readonly handleShow = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		this.pathToTrigger = focusedPath();
		this.dispatchEvent(new CustomEvent("ads-show"));
	};

	private readonly handleAfterShow = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		this.dispatchEvent(new CustomEvent("ads-after-show"));
	};

	private readonly handleHide = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		const detail = { source: this.closeSource };
		this.isClosing = this.dispatchEvent(new CustomEvent("ads-hide", { cancelable: true, detail }));
		if (!this.isClosing) event.preventDefault();
	};

	private readonly handleAfterHide = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		this.isClosing = false;
		void this.finishClosing();
	};
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-dialog", AdsDialog);

declare global {
	interface HTMLElementTagNameMap {
		"ads-dialog": AdsDialog;
	}
}
