import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement } from "lit";

import "../../icons.js";
import { variantIcon } from "../../variant-icons.js";

/**
 * Message d'erreur d'un formulaire : une règle qui lie plusieurs champs, une liste incomplète. Un lecteur d'écran le lit
 * quand il apparaît ; vide, il ne s'affiche pas.
 *
 * Le laisser dans la page et changer son texte, plutôt que l'ajouter avec l'erreur : l'annonce est alors sûre. L'erreur
 * d'un seul champ se donne à ce champ, avec son attribut `error`.
 *
 * @element ads-field-error
 *
 * @slot - Message : ce qui ne va pas, et comment le corriger.
 */
export class AdsFieldError extends LitElement {
	static override styles = css`
		:host {
			display: block;
			color: var(--wa-color-danger-on-quiet);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-xs);
			line-height: var(--wa-line-height-normal);
			overflow-wrap: anywhere;
		}

		:host([hidden]) {
			display: none;
		}

		.message {
			display: flex;
			gap: var(--wa-space-2xs);
			margin-block-start: var(--wa-space-2xs);
		}

		.empty {
			margin: 0;
		}

		/* L'icône se centre sur la première ligne du message */
		wa-icon {
			flex: none;
			block-size: 1lh;
		}
	`;

	private hasMessage = false;

	// Un framework change souvent le texte sur place : le slot n'en dit rien
	private readonly textObserver = new MutationObserver(() => {
		this.updateHasMessage();
	});

	override connectedCallback(): void {
		super.connectedCallback();
		this.textObserver.observe(this, { characterData: true, childList: true, subtree: true });
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.textObserver.disconnect();
	}

	override render() {
		return html`<div class=${this.hasMessage ? "message" : "empty"} aria-live="polite">
			${this.hasMessage ? this.renderIcon() : ""}<span><slot @slotchange=${this.updateHasMessage}></slot></span>
		</div>`;
	}

	private renderIcon() {
		return html`<wa-icon
			family="classic"
			variant="solid"
			name=${variantIcon("danger")}
			@wa-load=${this.stopInnerEvent}
			@wa-error=${this.stopInnerEvent}
		></wa-icon>`;
	}

	private readonly updateHasMessage = (): void => {
		const nodes = this.shadowRoot?.querySelector("slot")?.assignedNodes({ flatten: true }) ?? [];
		this.hasMessage = nodes.some((node) => node.textContent?.trim());
		this.requestUpdate();
	};

	private readonly stopInnerEvent = (event: Event): void => {
		event.stopPropagation();
	};
}

customElements.define("ads-field-error", AdsFieldError);

declare global {
	interface HTMLElementTagNameMap {
		"ads-field-error": AdsFieldError;
	}
}
