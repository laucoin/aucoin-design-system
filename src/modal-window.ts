import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, type LitElement, type PropertyValues } from "lit";

import { AdsLocalizeController } from "./i18n.js";
import { focusedPath, restoreFocus } from "./restore-focus.js";

/** Origine d'une demande de fermeture : la croix, Échap, un clic à l'extérieur, ou `open` retiré par l'application. */
export type ModalCloseSource = "close-button" | "escape" | "outside" | "application";

/** Ce que `wa-dialog` et `wa-drawer` ont en commun, privé dans leurs types. */
interface ModalBase extends LitElement {
	open: boolean;
	hasSlotController: { test(name: string): boolean };
	requestClose(source: Element): Promise<void>;
	handleOpenChange(): void;
	handleDialogCancel(event: Event): void;
	handleDialogPointerDown(event: PointerEvent): Promise<void>;
}

/** Ce que `ads-dialog` et `ads-drawer` reçoivent du comportement commun. */
export interface ModalWindowElement extends ModalBase {
	title: string;
	lightDismiss: boolean;
	closeLabel: string | undefined;
	windowClass(): string;
}

/** Styles communs à la fenêtre et au panneau, après ceux de Web Awesome. */
export const modalWindowStyles = css`
	dialog {
		overflow-wrap: anywhere;
	}

	.title {
		min-width: 0;
		font-family: var(--wa-font-family-heading);
		font-size: var(--wa-font-size-xl);
		font-weight: var(--wa-font-weight-bold);
		/* Aligne la première ligne d'un long titre sur la croix, sans la coller au bord */
		padding-block: var(--wa-space-s);
	}

	/* Garde la croix, dans son bouton de 48 pixels, alignée sur le contenu */
	.header {
		padding-block-start: calc(var(--spacing) - var(--wa-space-m));
		padding-inline-end: calc(var(--spacing) - var(--wa-space-m));
	}

	@media (max-width: 420px) {
		:host {
			--spacing: var(--wa-space-m);
		}
	}

	/* Écran très bas, ou page agrandie à 400 % : titre et actions ne laisseraient rien au contenu (WCAG 1.4.10) */
	@media (max-height: 320px) {
		:host([open]) dialog {
			display: block;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:host dialog.pulse {
			animation: none;
		}
	}
`;

/**
 * Comportement commun à `ads-dialog` et `ads-drawer` : rendu, événements, origine de la fermeture et retour du focus.
 * Leurs deux classes de base sont distinctes dans Web Awesome, d'où une fonction plutôt qu'une classe.
 *
 * @param WebAwesomeWindow - `WaDialog` ou `WaDrawer`.
 */
export function modalWindow(WebAwesomeWindow: unknown): new () => ModalWindowElement {
	return class extends (WebAwesomeWindow as new () => ModalBase) {
		declare title: string;

		declare lightDismiss: boolean;

		declare closeLabel: string | undefined;

		private readonly localize = new AdsLocalizeController(this);

		private closeSource: ModalCloseSource = "escape";

		private isClosing = false;

		private pathToTrigger: HTMLElement[] = [];

		private get nativeDialog(): HTMLDialogElement {
			const native = this.shadowRoot?.querySelector("dialog");
			if (!native) throw new Error(`${this.localName} : fenêtre absente avant son premier rendu`);
			return native;
		}

		constructor() {
			super();
			this.title = "";
			this.addEventListener("wa-show", this.handleShow);
			this.addEventListener("wa-after-show", this.handleAfterShow);
			this.addEventListener("wa-hide", this.handleHide);
			this.addEventListener("wa-after-hide", this.handleAfterHide);
		}

		// Web Awesome ouvre sans événement ni autofocus une fenêtre déjà ouverte à son premier rendu
		protected override firstUpdated(changedProperties: PropertyValues<this>): void {
			const isOpen = this.open;
			this.open = false;
			super.firstUpdated(changedProperties);
			this.open = isOpen;
			if (isOpen) void this.openOnceFocusable();
		}

		// Sans la croix, le focus irait aux actions : sur un écran bas, la fenêtre s'ouvrirait défilée jusqu'en bas
		private async openOnceFocusable(): Promise<void> {
			await this.shadowRoot?.querySelector("wa-button")?.updateComplete;
			if (this.open) this.handleOpenChange();
		}

		protected override updated(changedProperties: PropertyValues<this>): void {
			super.updated(changedProperties);
			const isNamed = this.title !== "" || this.querySelector(':scope > [slot="title"]') !== null;
			if (changedProperties.has("open") && this.open && !isNamed) {
				console.warn(`${this.localName} : sans titre, la fenêtre n'a pas de nom pour un lecteur d'écran.`, this);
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
		private closeFrom(source: ModalCloseSource, close: () => void): void {
			this.closeSource = source;
			close();
			this.closeSource = "escape";
		}

		// title="" sur la fenêtre : sans lui, le navigateur montrerait le titre en infobulle au survol
		override render() {
			return html`<dialog
				class=${this.windowClass()}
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

		/**
		 * Classes CSS de Web Awesome sur la fenêtre.
		 *
		 * @internal
		 */
		windowClass(): string {
			return "dialog";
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
		private readonly finishClosing = async (): Promise<void> => {
			await restoreFocus(this.pathToTrigger);
			this.dispatchEvent(new CustomEvent("ads-after-hide"));
		};

		private readonly handleCloseClick = (): void => {
			this.closeFrom("close-button", () => void this.requestClose(this.nativeDialog));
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
	};
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}
