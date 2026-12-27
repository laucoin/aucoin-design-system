import "@awesome.me/webawesome/dist/components/progress-bar/progress-bar.js";
import { css, html, LitElement } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";

import { AdsLocalizeController } from "../../i18n.js";

/** Sens de la progression. */
export type AdsProgressBarVariant = "brand" | "success" | "warning" | "danger";

const maximum = 100;

/** Une valeur absente ou illisible vaut zéro. */
function clampPercentage(value: number): number {
	return Math.min(maximum, Math.max(0, value)) || 0;
}

/**
 * Avancement d'une tâche, en pourcentage, ou attente sans durée connue avec `indeterminate`. Une fois la tâche finie,
 * l'application la remplace par le résultat ; en cas d'échec, par un `ads-callout` qui propose de réessayer.
 *
 * @element ads-progress-bar
 *
 * @slot - Texte court affiché dans la barre, « 40 % » par exemple ; absent avec `indeterminate`. Un lecteur d'écran lit
 *   `label` et `value`, pas ce texte.
 */
export class AdsProgressBar extends LitElement {
	static override properties = {
		value: { type: Number, reflect: true },
		indeterminate: { type: Boolean, reflect: true },
		label: { reflect: true },
		variant: { reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		wa-progress-bar {
			--track-height: var(--ads-progress-height);
			--track-color: var(--ads-progress-track-color);
			--text-color: var(--wa-color-brand-on-loud);
		}

		:host([variant="success"]) wa-progress-bar {
			--indicator-color: var(--wa-color-success-fill-loud);
			--text-color: var(--wa-color-success-on-loud);
		}

		:host([variant="warning"]) wa-progress-bar {
			--indicator-color: var(--wa-color-warning-fill-loud);
			--text-color: var(--wa-color-warning-on-loud);
		}

		:host([variant="danger"]) wa-progress-bar {
			--indicator-color: var(--wa-color-danger-fill-loud);
			--text-color: var(--wa-color-danger-on-loud);
		}

		/* Sans contour, rien ne montre ce qui reste à faire (WCAG 1.4.11). */
		wa-progress-bar::part(progress-bar) {
			box-sizing: border-box;
			border: var(--wa-border-width-s) solid var(--wa-color-neutral-border-loud);
		}

		wa-progress-bar::part(indicator) {
			color: var(--text-color);
		}

		/* Texte agrandi seul par l'utilisateur : la barre grandit avec lui (WCAG 1.4.4) */
		.with-text::part(progress-bar) {
			height: auto;
			min-height: var(--wa-space-l);
		}

		/* Au début, la partie remplie est plus étroite que le texte : elle s'élargit plutôt que de le couper */
		.with-text::part(indicator) {
			box-sizing: border-box;
			min-width: max-content;
			line-height: var(--wa-line-height-condensed);
			padding-inline: var(--wa-space-xs);
		}

		.empty.with-text::part(indicator) {
			background-color: transparent;
			color: var(--wa-color-text-normal);
		}

		/* Rayée sur toute la longueur : immobile, elle ne se lit ni comme une moitié ni comme une fin (WCAG 2.2.2) */
		@media (prefers-reduced-motion: reduce) {
			wa-progress-bar[indeterminate]::part(indicator) {
				inline-size: 100%;
				animation: none;
			}
		}

		/* En contraste forcé, un dégradé disparaît : la barre garde la couleur pleine du système */
		@media (prefers-reduced-motion: reduce) and (forced-colors: none) {
			wa-progress-bar[indeterminate]::part(indicator) {
				background: repeating-linear-gradient(
					135deg,
					var(--indicator-color) 0 var(--wa-space-xs),
					var(--track-color) 0 var(--wa-space-m)
				);
			}
		}
	`;

	/** Avancement, de 0 à 100. Une valeur hors de ces bornes y est ramenée. */
	declare value: number;

	/** Avancement inconnu : la barre est animée et aucune valeur n'est annoncée. */
	declare indeterminate: boolean;

	/** Nom de la tâche, lu par un lecteur d'écran, « Progression » par défaut. */
	declare label: string;

	/** Sens de la progression. La couleur l'appuie seulement : `label`, ou un texte à côté, le dit aussi. */
	declare variant: AdsProgressBarVariant;

	/** Langue du nom par défaut. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.value = 0;
		this.indeterminate = false;
		this.label = "";
		this.variant = "brand";
	}

	// Web Awesome annonce 0 % quand l'avancement est inconnu, et une valeur hors bornes telle quelle
	override render() {
		const percentage = clampPercentage(this.value);
		const hasText = !this.indeterminate && this.textContent.trim() !== "";
		return html`<div
			role="progressbar"
			lang=${this.localize.lang()}
			aria-label=${this.label || this.localize.term("progress")}
			aria-valuemin="0"
			aria-valuemax=${maximum}
			aria-valuenow=${ifDefined(this.indeterminate ? undefined : percentage)}
		>
			<wa-progress-bar
				aria-hidden="true"
				class=${classMap({ "with-text": hasText, empty: percentage === 0 })}
				.value=${percentage}
				?indeterminate=${this.indeterminate}
				><slot @slotchange=${this.handleSlotChange}></slot
			></wa-progress-bar>
		</div>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};
}

customElements.define("ads-progress-bar", AdsProgressBar);

declare global {
	interface HTMLElementTagNameMap {
		"ads-progress-bar": AdsProgressBar;
	}
}
