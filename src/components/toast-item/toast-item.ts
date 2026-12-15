import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/toast-item/toast-item.js";
import type WaToastItem from "@awesome.me/webawesome/dist/components/toast-item/toast-item.js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { variantIcon } from "../../variant-icons.js";

/** Sens de la notification. */
export type AdsToastItemVariant = "neutral" | "brand" | "success" | "warning" | "danger";

/** Minuterie de `wa-toast-item`, privée dans ses types. */
interface ToastItemTimer {
	handleFocusIn(): void;
	handleFocusOut(): void;
	resumeTimer(): void;
}

/**
 * Une notification : le résultat d'une action, sans interrompre l'utilisateur. Elle s'affiche quand l'application
 * l'ajoute dans un `ads-toast`, puis disparaît et quitte la page. Une notification fermée ne se réaffiche pas : en
 * ajouter une autre.
 *
 * Le titre ou le texte dit son sens ; la couleur et l'icône l'appuient. Elle est courte, et jamais indispensable : une erreur à corriger s'affiche dans la page avec `ads-callout`, une
 * décision à prendre avec `ads-dialog`. Avec un lien ou un bouton, mettre `duration="0"` pour laisser le temps d'agir.
 *
 * Le délai s'arrête pendant le survol et le focus, puis repart du début. Échap ferme la plus récente.
 *
 * @element ads-toast-item
 *
 * @slot - Message court.
 * @slot title - Titre, à la place de l'attribut `title`.
 * @slot icon - Icône, à la place de celle de la variante.
 *
 * @fires {undefined} ads-show - La notification s'affiche.
 * @fires {undefined} ads-after-show - La notification est affichée, son délai commence.
 * @fires {undefined} ads-hide - La notification va se fermer. Annulable : elle reste alors jusqu'à la prochaine demande.
 * @fires {undefined} ads-after-hide - La notification est fermée, juste avant de quitter la page.
 */
export class AdsToastItem extends LitElement {
	static override properties = {
		variant: { reflect: true },
		title: { reflect: true },
		duration: { type: Number, reflect: true },
		withoutIcon: { type: Boolean, attribute: "without-icon", reflect: true },
		closeLabel: { attribute: "close-label", reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		wa-toast-item {
			--accent-width: var(--wa-space-2xs);
		}

		wa-toast-item::part(toast-item) {
			box-shadow: var(--wa-shadow-m);
		}

		wa-toast-item::part(content) {
			overflow-wrap: anywhere;
		}

		slot[name="title"] {
			display: block;
			font-family: var(--wa-font-family-heading);
			font-weight: var(--wa-font-weight-heading);
		}

		/* L'anneau du délai bouge en continu (WCAG 2.2.2) */
		@media (prefers-reduced-motion: reduce) {
			wa-toast-item::part(progress-ring) {
				--indicator-color: transparent;
			}
		}
	`;

	/** Sens de la notification. `danger` est annoncé aussitôt, les autres après la lecture en cours. */
	declare variant: AdsToastItemVariant;

	/** Titre de la notification. */
	declare title: string;

	/** Durée d'affichage en millisecondes. `0` : elle reste jusqu'à sa fermeture. */
	declare duration: number;

	/** Retire l'icône de la notification. */
	declare withoutIcon: boolean;

	/** Nom du bouton de fermeture, « Fermer » par défaut. */
	declare closeLabel: string | undefined;

	/** Langue du libellé interne. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	private isShown = false;

	/** @internal */
	isClosing = false;

	constructor() {
		super();
		this.variant = "neutral";
		this.title = "";
		this.duration = 5000;
		this.withoutIcon = false;
	}

	/** Ferme la notification, puis la retire de la page. */
	async hide(): Promise<void> {
		await this.updateComplete;
		await this.inner?.updateComplete;
		await this.inner?.hide();
	}

	/**
	 * Affiche la notification et lance son délai ; appelée par `ads-toast`.
	 *
	 * @internal
	 */
	async startTimer(): Promise<void> {
		await this.updateComplete;
		await this.inner?.startTimer();
	}

	/** Donne le focus au bouton de fermeture. */
	override focus(options?: FocusOptions): void {
		this.closeButton?.focus(options);
	}

	private get inner(): WaToastItem | null {
		return this.shadowRoot?.querySelector("wa-toast-item") ?? null;
	}

	private get timer(): ToastItemTimer | null {
		return this.inner as unknown as ToastItemTimer | null;
	}

	private get closeButton(): HTMLElement | null {
		return this.inner?.shadowRoot?.querySelector<HTMLElement>('[part="close-button"]') ?? null;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		void this.nameCloseButton();
		if (this.isShown && changedProperties.has("duration")) this.restartTimer();
	}

	// Web Awesome nomme le bouton lui-même, sans option pour un autre nom
	private async nameCloseButton(): Promise<void> {
		await this.inner?.updateComplete;
		const ownLabel = this.closeLabel ?? "";
		this.closeButton?.setAttribute("aria-label", ownLabel || this.localize.term("close"));
	}

	private restartTimer(): void {
		this.inner?.stopTimer();
		this.timer?.resumeTimer();
	}

	// title="" sur le contenu : sans lui, le navigateur montrerait le titre en infobulle au survol
	override render() {
		return html`<wa-toast-item
			variant=${this.variant}
			.duration=${this.duration}
			?with-icon=${!this.withoutIcon}
			lang=${this.localize.labelLang(this.closeLabel)}
			title=""
			@wa-show=${this.handleShow}
			@wa-after-show=${this.handleAfterShow}
			@wa-hide=${this.handleHide}
			@wa-after-hide=${this.handleAfterHide}
			@wa-load=${this.stopInnerEvent}
			@wa-error=${this.stopInnerEvent}
			>${this.withoutIcon ? nothing : this.renderIcon()}
			<div @focusin=${this.pauseTimer} @focusout=${this.resumeTimer}>
				<slot name="title">${this.title}</slot>
				<slot></slot>
			</div>
		</wa-toast-item>`;
	}

	private renderIcon() {
		return html`<div slot="icon">
			<slot name="icon"><wa-icon family="classic" variant="solid" name=${variantIcon(this.variant)}></wa-icon></slot>
		</div>`;
	}

	// Web Awesome n'arrête le délai que sur son bouton, pas sur un lien du message
	private readonly pauseTimer = (): void => {
		this.timer?.handleFocusIn();
	};

	private readonly resumeTimer = (): void => {
		this.timer?.handleFocusOut();
	};

	private readonly handleShow = (event: Event): void => {
		if (this.stopInnerEvent(event)) this.dispatchEvent(new CustomEvent("ads-show"));
	};

	private readonly handleAfterShow = (event: Event): void => {
		if (!this.stopInnerEvent(event)) return;
		this.isShown = true;
		this.dispatchEvent(new CustomEvent("ads-after-show"));
	};

	private readonly handleHide = (event: Event): void => {
		if (!this.stopInnerEvent(event)) return;
		// Une seconde demande pendant la fermeture ne la recommence pas
		if (this.isClosing || !this.dispatchEvent(new CustomEvent("ads-hide", { cancelable: true }))) {
			event.preventDefault();
			return;
		}
		this.isClosing = true;
	};

	// Seul événement de Web Awesome qui sort : la pile l'attend pour retirer la notification, et l'arrête
	private readonly handleAfterHide = (event: Event): void => {
		if (event.target === this.inner) this.dispatchEvent(new CustomEvent("ads-after-hide"));
	};

	/** Arrête un événement de Web Awesome, sauf s'il vient du contenu donné par l'application. */
	private readonly stopInnerEvent = (event: Event): boolean => {
		const isInner = !this.contains(event.target as Node);
		if (isInner) event.stopPropagation();
		return isInner;
	};
}

customElements.define("ads-toast-item", AdsToastItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-toast-item": AdsToastItem;
	}
}
