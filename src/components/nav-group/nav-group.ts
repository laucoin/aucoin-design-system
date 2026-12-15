import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement, type PropertyValues, type TemplateResult } from "lit";

import "../../icons.js";

/**
 * Rubriques d'un même sujet, sous un titre. Avec `collapsible`, l'utilisateur les masque ou les montre.
 *
 * @element ads-nav-group
 *
 * @slot - Rubriques : des `ads-nav-item`.
 * @slot title - Titre du groupe, à la place de l'attribut `title`.
 *
 * @fires ads-expand - L'utilisateur montre les rubriques.
 * @fires ads-collapse - L'utilisateur masque les rubriques.
 */
export class AdsNavGroup extends LitElement {
	static override properties = {
		title: { reflect: true },
		collapsible: { type: Boolean, reflect: true },
		expanded: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
			min-inline-size: 0;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-s);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none;
		}

		.title {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: var(--wa-space-xs);
			box-sizing: border-box;
			inline-size: 100%;
			min-block-size: var(--wa-form-control-height);
			margin: 0;
			padding: var(--wa-space-xs) var(--wa-space-s);
			border: none;
			border-radius: var(--wa-border-radius-s);
			background: none;
			color: var(--ads-nav-text, var(--wa-color-text-quiet));
			font: inherit;
			font-weight: var(--wa-font-weight-bold);
			overflow-wrap: anywhere;
			text-align: start;
		}

		/* Une ligne sépare les groupes d'un menu réduit ; leur titre reste lu */
		.title.reduced {
			contain: inline-size;
			block-size: 0;
			min-block-size: 0;
			margin-block: var(--wa-space-xs);
			padding: 0;
			overflow: hidden;
			border-block-start: var(--wa-border-width-s) solid var(--ads-nav-text, var(--wa-color-surface-border));
			border-radius: 0;
		}

		button.title {
			cursor: pointer;
		}

		@media (hover: hover) {
			button.title:hover {
				background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
				text-decoration-line: underline;
				text-decoration-thickness: var(--wa-border-width-s);
				text-underline-offset: var(--wa-space-2xs);
			}
		}

		button.title:active {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-m);
			text-underline-offset: var(--wa-space-2xs);
		}

		button.title:focus-visible {
			outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
			outline-offset: var(--wa-focus-ring-offset);
		}

		wa-icon {
			flex: none;
			transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
		}

		[aria-expanded="true"] wa-icon {
			rotate: 180deg;
		}
	`;

	/** Titre du groupe, lu avant ses rubriques. */
	declare title: string;

	/** L'utilisateur peut masquer les rubriques en activant le titre. */
	declare collapsible: boolean;

	/** Rubriques visibles. Sans `collapsible`, elles le sont toujours. */
	declare expanded: boolean;

	private isReduced = false;

	constructor() {
		super();
		this.title = "";
		this.collapsible = false;
		this.expanded = false;
	}

	private get isOpen(): boolean {
		return this.expanded || !this.collapsible || this.isReduced;
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.reduce(false);
	}

	/**
	 * Suit le menu latéral réduit : le titre n'est plus que lu, et toutes les rubriques sont visibles.
	 *
	 * @internal
	 */
	reduce(isReduced: boolean): void {
		if (isReduced === this.isReduced) return;
		this.isReduced = isReduced;
		this.requestUpdate();
	}

	// Le focus ne reste pas sur une rubrique qui disparaît
	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const hasItemFocus = this.matches(":focus-within") && !this.shadowRoot?.activeElement;
		if (!this.isOpen && hasItemFocus) this.shadowRoot?.querySelector("button")?.focus();
	}

	override render() {
		// title="" sur le groupe : sans lui, le navigateur montrerait le titre en infobulle au survol
		return html`<div title="">
			${this.collapsible && !this.isReduced ? this.renderButton() : this.renderPlainTitle()}
			<div id="items" role="group" aria-labelledby="title" ?hidden=${!this.isOpen}><slot></slot></div>
		</div>`;
	}

	private renderPlainTitle(): TemplateResult {
		return html`<div class="title ${this.isReduced ? "reduced" : ""}" id="title">${this.renderTitle()}</div>`;
	}

	private renderButton(): TemplateResult {
		return html`<button
			class="title"
			type="button"
			aria-expanded=${String(this.expanded)}
			aria-controls="items"
			@click=${this.toggle}
		>
			<span id="title">${this.renderTitle()}</span>
			<wa-icon library="system" name="chevron-down" @wa-load=${stopPropagation} @wa-error=${stopPropagation}></wa-icon>
		</button>`;
	}

	private renderTitle(): TemplateResult {
		return html`<slot name="title">${this.title}</slot>`;
	}

	private readonly toggle = (): void => {
		this.expanded = !this.expanded;
		this.dispatchEvent(this.expanded ? new CustomEvent("ads-expand") : new CustomEvent("ads-collapse"));
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-nav-group", AdsNavGroup);

declare global {
	interface HTMLElementTagNameMap {
		"ads-nav-group": AdsNavGroup;
	}
}
