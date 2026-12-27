import WaPopover from "@awesome.me/webawesome/dist/components/popover/popover.js";
import type WaPopup from "@awesome.me/webawesome/dist/components/popup/popup.js";
import { css, type LitElement, type PropertyValues } from "lit";

import { focusedPath } from "../../restore-focus.js";
import { nativeControl, whenControlRendered } from "../../native-control.js";
import { rememberDefaults } from "../../default-options.js";

/** Côté préféré, dans le sens de lecture ; le contenu passe de l'autre côté quand la place manque. */
export type AdsPopoverPlacement = "top" | "bottom" | "start" | "end";

/** Ce que le composant remplace dans `wa-popover`, privé dans ses types. */
interface PopoverBehaviour extends LitElement {
	dialog: HTMLDialogElement;
	popup: WaPopup;
	handleOpenChange(): Promise<void>;
	focusAnchor(): void;
	getTriggerAriaTarget(anchor: Element): Element;
	syncTriggerAria(anchor: Element): Promise<void>;
}

const PopoverBase = WaPopover as unknown as new () => PopoverBehaviour;

/**
 * Contenu qui s'ouvre à côté d'un bouton, interactif ou non : une aide longue, un petit formulaire, des liens. Un
 * second appui sur le bouton, Échap ou un clic ailleurs le ferme. Un seul est ouvert à la fois.
 *
 * Le placer juste après son bouton : la touche Tab passe alors du bouton au contenu, puis à la suite de la page. Un texte
 * court qui précise un élément au survol est un `ads-tooltip` ; une liste d'actions, un `ads-menu`.
 *
 * @element ads-popover
 *
 * @slot - Contenu. Trop haut pour l'écran, il défile.
 *
 * @fires {undefined} ads-show - Le contenu s'ouvre.
 * @fires {undefined} ads-after-show - Le contenu est ouvert.
 * @fires {undefined} ads-hide - Le contenu va se fermer. Annulable : il reste alors ouvert.
 * @fires {undefined} ads-after-hide - Le contenu est fermé.
 *
 * @cssproperty [--ads-popover-max-width=25rem] - Largeur maximale, réduite si l'écran est plus étroit.
 */
export class AdsPopover extends PopoverBase {
	static properties = {
		for: { reflect: true },
		open: { type: Boolean, reflect: true },
		placement: { reflect: true },
		label: { reflect: true },
	};

	// Héritage et non composition : Web Awesome cherche `for` dans la même racine que son élément
	/** @internal */
	static css = css`
		${WaPopover.css}

		.body {
			box-sizing: border-box;
			max-width: min(var(--ads-popover-max-width, var(--max-width)), calc(100vw - 2 * var(--wa-space-m)));
			max-height: var(--auto-size-available-height);
			overflow: auto;
			overflow-wrap: anywhere;
			font-family: var(--wa-font-family-body);
			font-weight: var(--wa-font-weight-body);
			box-shadow: var(--ads-shadow-menu);
		}
	`;

	/** `id` du bouton qui l'ouvre, présent dans la même page avant lui. */
	declare for: string | null;

	/** Contenu ouvert. */
	declare open: boolean;

	/** Côté préféré ; le contenu passe de l'autre côté quand la place manque. */
	declare placement: AdsPopoverPlacement;

	/** Nom du contenu, lu à l'ouverture : son sujet, « Filtres des devis » par exemple. */
	declare label: string;

	private isFocusRequested = false;

	private isClosing = false;

	constructor() {
		super();
		this.placement = "bottom";
		this.label = "";
		this.addEventListener("wa-show", this.handleShow);
		this.addEventListener("wa-after-show", this.handleAfterShow);
		this.addEventListener("wa-hide", this.handleHide);
		this.addEventListener("wa-after-hide", this.handleAfterHide);
		this.addEventListener("wa-reposition", this.stopOwnEvent);
		rememberDefaults(this);
	}

	// Web Awesome n'écoute ni Échap ni les clics pour un contenu déjà ouvert à son premier rendu
	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		const isOpen = this.open;
		this.open = false;
		super.firstUpdated(changedProperties);
		this.popup.autoSize = "vertical";
		this.open = isOpen;
		if (isOpen) void this.openOnceRendered();
	}

	private async openOnceRendered(): Promise<void> {
		await this.popup.updateComplete;
		if (this.open) await this.handleOpenChange();
	}

	// Web Awesome n'écoute plus ni Échap ni les clics pour un contenu ouvert, déplacé ailleurs dans la page
	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.open = false;
	}

	/**
	 * Web Awesome masque à la fin d'une fermeture un contenu rouvert entre-temps : la réouverture attend cette fin.
	 *
	 * @internal
	 */
	override async handleOpenChange(): Promise<void> {
		if (this.isClosing) return;
		this.isClosing = !this.open;
		const isClosing = this.isClosing;
		await super.handleOpenChange();
		if (!isClosing) return;
		this.isClosing = false;
		const isReopened = this.open && !this.popup.active;
		if (isReopened) await this.handleOpenChange();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.popup.placement = this.physicalPlacement;
		this.dialog.ariaLabel = this.label;
		if (changedProperties.has("open") && this.open && !this.label) {
			console.warn("ads-popover : renseignez « label », sans lui le contenu n'a pas de nom.", this);
		}
	}

	/** Web Awesome ne connaît que la gauche et la droite. */
	private get physicalPlacement(): "top" | "bottom" | "left" | "right" {
		const isRightToLeft = this.matches(":dir(rtl)");
		if (this.placement === "start") return isRightToLeft ? "right" : "left";
		if (this.placement === "end") return isRightToLeft ? "left" : "right";
		return this.placement;
	}

	/** @internal */
	override getTriggerAriaTarget(anchor: Element): Element {
		return nativeControl(anchor);
	}

	/** @internal */
	override async syncTriggerAria(anchor: Element): Promise<void> {
		await whenControlRendered(anchor);
		await super.syncTriggerAria(anchor);
	}

	/**
	 * Web Awesome rend le focus avant de savoir si l'application annule la fermeture.
	 *
	 * @internal
	 */
	override focusAnchor(): void {
		this.isFocusRequested = true;
	}

	private get hasFocus(): boolean {
		return focusedPath().includes(this);
	}

	private readonly stopOwnEvent = (event: Event): boolean => {
		const isOwn = event.target === this;
		if (isOwn) event.stopImmediatePropagation();
		return isOwn;
	};

	private readonly handleShow = (event: Event): void => {
		if (this.stopOwnEvent(event)) this.dispatchEvent(new CustomEvent("ads-show"));
	};

	private readonly handleAfterShow = (event: Event): void => {
		if (this.stopOwnEvent(event) && this.open) this.dispatchEvent(new CustomEvent("ads-after-show"));
	};

	private readonly handleHide = (event: Event): void => {
		if (!this.stopOwnEvent(event)) return;
		const isFocusReturned = this.isFocusRequested || this.hasFocus;
		this.isFocusRequested = false;
		if (!this.dispatchEvent(new CustomEvent("ads-hide", { cancelable: true }))) event.preventDefault();
		else if (isFocusReturned) super.focusAnchor();
	};

	private readonly handleAfterHide = (event: Event): void => {
		if (this.stopOwnEvent(event)) this.dispatchEvent(new CustomEvent("ads-after-hide"));
	};
}

customElements.define("ads-popover", AdsPopover);

declare global {
	interface HTMLElementTagNameMap {
		"ads-popover": AdsPopover;
	}
}
