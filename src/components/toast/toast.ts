import WaToast from "@awesome.me/webawesome/dist/components/toast/toast.js";
import { css, type LitElement } from "lit";

import { restoreFocus } from "../../restore-focus.js";
import "../toast-item/toast-item.js";
import type { AdsToastItem } from "../toast-item/toast-item.js";
import { rememberDefaults } from "../../default-options.js";

/** Coin ou bord de l'écran où s'affichent les notifications. */
export type AdsToastPlacement =
	"top-start" | "top-center" | "top-end" | "bottom-start" | "bottom-center" | "bottom-end";

/** Méthodes de `wa-toast` que la pile remplace, privées dans ses types. */
interface ToastStack extends LitElement {
	announceToastItem(item: Pick<AdsToastItem, "textContent" | "variant">): void;
	getToastItems(): AdsToastItem[];
}

const ToastStackBase = WaToast as unknown as new () => ToastStack;

/** Titre puis message, dans l'ordre où ils se lisent. */
function announcement(item: AdsToastItem): string {
	const title = item.querySelector(':scope > [slot="title"]')?.textContent ?? item.title;
	const message = [...item.childNodes]
		.filter((node) => (node instanceof Element ? !node.slot : node instanceof Text))
		.map((node) => node.textContent);
	return [title, message.join(" ")]
		.map((text) => text.replaceAll(/\s+/g, " ").trim())
		.filter(Boolean)
		.join(". ");
}

/**
 * Pile de notifications, par-dessus la page et sans la bloquer. La placer une fois dans la page, vide ; y ajouter un
 * `ads-toast-item` affiche la notification et la fait lire par un lecteur d'écran, sans déplacer le focus.
 *
 * Une fenêtre ouverte passe devant la pile et la rend muette : notifier après l'avoir fermée.
 *
 * @element ads-toast
 *
 * @slot - Les `ads-toast-item`, du plus ancien au plus récent.
 */
export class AdsToast extends ToastStackBase {
	static properties = {
		placement: { reflect: true },
	};

	// Héritage et non composition : Web Awesome cherche les notifications parmi ses propres enfants
	/** @internal */
	static css = css`
		${WaToast.css}

		:host {
			max-width: 100vw;
		}

		/* Ajoutée en dernier, la plus récente est en bas : l'ordre vu est celui du focus */
		:host([placement^="bottom"]) .stack {
			flex-direction: column;
		}

		/* Une pile plus haute que l'écran défile jusqu'à la plus ancienne */
		:host([placement^="bottom"]) {
			justify-content: normal;
		}

		:host([placement^="bottom"]) .stack {
			margin-block-start: auto;
		}
	`;

	/**
	 * Celle de Web Awesome écrirait du HTML, et une notification que la pile ne connaît pas.
	 *
	 * @internal
	 */
	readonly create = undefined;

	/** Coin ou bord de l'écran. */
	declare placement: AdsToastPlacement;

	/** Élément qui avait le focus avant la pile, puis ses ancêtres. */
	private pathToOrigin: EventTarget[] = [];

	constructor() {
		super();
		this.placement = "bottom-end";
		// En capture, avant que Web Awesome ne retire la notification, et le focus avec elle
		this.addEventListener("wa-after-hide", this.moveFocus, { capture: true });
		this.addEventListener("wa-after-hide", this.stopAfterHide);
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		document.addEventListener("focusout", this.rememberOrigin);
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		document.removeEventListener("focusout", this.rememberOrigin);
	}

	/**
	 * Une notification qui se ferme n'est plus à fermer : un second Échap passe à la suivante.
	 *
	 * @internal
	 */
	override getToastItems(): AdsToastItem[] {
		return [...this.querySelectorAll<AdsToastItem>(":scope > ads-toast-item")].filter((item) => !item.isClosing);
	}

	/**
	 * Web Awesome n'annoncerait que le contenu, sans l'attribut title.
	 *
	 * @internal
	 */
	override announceToastItem(item: AdsToastItem): void {
		super.announceToastItem({ textContent: announcement(item), variant: item.variant });
		requestAnimationFrame(this.showNewest);
	}

	private readonly showNewest = (): void => {
		this.scrollTop = this.scrollHeight;
	};

	// Seul le chemin de l'événement traverse les shadow DOM de l'application
	private readonly rememberOrigin = (event: FocusEvent): void => {
		const isEntering = this.contains(event.relatedTarget as Node | null) && !this.contains(event.target as Node);
		if (isEntering) this.pathToOrigin = event.composedPath();
	};

	private readonly moveFocus = ({ target }: Event): void => {
		const closed = target as AdsToastItem;
		if (closed.parentElement !== this || !closed.matches(":focus-within")) return;
		const others = this.getToastItems();
		const isAfter = (item: AdsToastItem): boolean =>
			(closed.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
		const next = others.find(isAfter) ?? others.at(-1);
		if (next) next.focus();
		else
			void restoreFocus(
				this.pathToOrigin.filter((step): step is HTMLElement => step instanceof HTMLElement && step !== document.body),
			);
	};

	private readonly stopAfterHide = (event: Event): void => {
		const target = event.target as Element;
		if (target.parentElement === this || !this.contains(target)) event.stopImmediatePropagation();
	};
}

customElements.define("ads-toast", AdsToast);

declare global {
	interface HTMLElementTagNameMap {
		"ads-toast": AdsToast;
	}
}
