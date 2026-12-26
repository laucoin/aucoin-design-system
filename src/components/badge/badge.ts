import "@awesome.me/webawesome/dist/components/badge/badge.js";
import type WaBadge from "@awesome.me/webawesome/dist/components/badge/badge.js";
import { css, html, LitElement } from "lit";

/** Sens de l'étiquette. */
export type AdsBadgeVariant = "neutral" | "brand" | "success" | "warning" | "danger";

/** Apparence : fond plein, fond doux ou contour. */
export type AdsBadgeAppearance = "solid" | "soft" | "outlined";

const webAwesomeAppearances: Record<string, WaBadge["appearance"]> = { solid: "accent", outlined: "outlined" };

/**
 * Étiquette courte qui donne l'état ou le nombre d'un élément, sans action. Son texte dit l'état : la couleur ne fait que
 * l'appuyer. Pour une étiquette à retirer, prenez `ads-tag`.
 *
 * @element ads-badge
 *
 * @slot - Texte court.
 * @slot start - Icône avant le texte.
 * @slot end - Icône après le texte.
 */
export class AdsBadge extends LitElement {
	static override properties = {
		variant: { reflect: true },
		appearance: { reflect: true },
	};

	static override styles = css`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		/* Un texte long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
		wa-badge {
			min-width: 0;
			border-radius: var(--ads-border-radius-chip);
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Les marges de Web Awesome n'atteignent pas un slot transmis */
		::slotted([slot="start"]) {
			margin-inline-end: var(--wa-space-2xs);
		}

		::slotted([slot="end"]) {
			margin-inline-start: var(--wa-space-2xs);
		}
	`;

	/** Sens de l'étiquette. */
	declare variant: AdsBadgeVariant;

	/** Apparence : fond plein (`solid`), fond doux (`soft`) ou contour (`outlined`). */
	declare appearance: AdsBadgeAppearance;

	constructor() {
		super();
		this.variant = "neutral";
		this.appearance = "soft";
	}

	protected override updated(): void {
		void this.silence();
	}

	/** Web Awesome fait annoncer chaque changement de texte, trop bavard pour une étiquette dans une liste. */
	private async silence(): Promise<void> {
		const inner = this.shadowRoot?.querySelector("wa-badge");
		await inner?.updateComplete;
		inner?.shadowRoot?.querySelector('[role="status"]')?.removeAttribute("role");
	}

	override render() {
		return html`<wa-badge
			variant=${this.variant}
			appearance=${webAwesomeAppearances[this.appearance] ?? "filled-outlined"}
			><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot
		></wa-badge>`;
	}
}

customElements.define("ads-badge", AdsBadge);

declare global {
	interface HTMLElementTagNameMap {
		"ads-badge": AdsBadge;
	}
}
