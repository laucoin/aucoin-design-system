import WaComparison from "@awesome.me/webawesome/dist/components/comparison/comparison.js";
import { css, html, type LitElement, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { PointerDrag } from "../../pointer-drag.js";

/** Ce que le composant utilise de `wa-comparison`, en partie privé dans ses types. */
interface ComparisonBehaviour extends LitElement {
	localize: AdsLocalizeController;
	position: number;
	customStates: { set(state: string, isActive: boolean): void };
	handleKeyDown(event: KeyboardEvent): void;
	handlePositionChange(): void;
}

const ComparisonBase = WaComparison as unknown as new () => ComparisonBehaviour;

const keyStep = 1;
const largeKeyStep = 10;
const interactive = "a[href], button, input, select, textarea, summary, label";

/**
 * Deux images superposées, un avant et un après, séparées par une limite que l'on déplace à la souris, au doigt ou au
 * clavier : flèches, Maj + flèches pour aller plus vite, Début et Fin.
 *
 * Chaque image porte son texte alternatif (`alt`) : les deux sont lues, quelle que soit la limite. Des images de proportions
 * différentes restent entières, sans être déformées. Placer directement un `<img>` ou un `<svg>` dans le slot : l'image d'un
 * `<picture>` n'est pas ajustée.
 *
 * @element ads-comparison
 *
 * @slot before - Image d'avant, visible du début jusqu'à la limite.
 * @slot after - Image d'après, visible au-delà de la limite.
 *
 * @fires {Event} change - L'utilisateur déplace la limite ; émis à chaque pas.
 */
export class AdsComparison extends ComparisonBase {
	static properties = {
		position: { type: Number, reflect: true },
		handleLabel: { attribute: "handle-label", reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = [
		WaComparison.css,
		css`
			:host {
				--handle-size: var(--wa-form-control-height);
				/* La poignée et son anneau de focus restent entiers quand la limite est au bord */
				--handle-margin: calc(var(--handle-size) / 2 + var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));

				min-block-size: calc(var(--handle-margin) * 2);
				max-block-size: none;
				cursor: pointer;
			}

			:host([hidden]) {
				display: none;
			}

			#comparison {
				display: grid;
				min-block-size: inherit;
			}

			.before,
			.after {
				position: static;
				display: grid;
				grid-area: 1 / 1;
				min-inline-size: 0;
				block-size: auto;
				background-color: var(--wa-color-surface-default);
			}

			/* L'image d'avant, lue en premier, passe devant celle d'après */
			.before {
				z-index: 1;
			}

			/* En échec, le texte de remplacement d'une image reste de son côté de la limite */
			.after {
				text-align: end;
			}

			:is(.before, .after) ::slotted(*) {
				min-inline-size: 0;
			}

			:is(.before, .after) ::slotted(:is(img, svg)) {
				inline-size: 100%;
				block-size: 100% !important;
				object-fit: contain;
			}

			/* Un filet de chaque côté garde la limite visible sur une image claire comme sur une sombre */
			.divider {
				z-index: 2;
				box-sizing: content-box;
				border-inline: var(--wa-border-width-s) solid var(--wa-color-text-normal);
				translate: -50%;
				pointer-events: none;
			}

			.handle {
				top: 50%;
				z-index: 3;
				box-sizing: border-box;
				border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
				box-shadow: 0 0 0 var(--wa-focus-ring-offset) var(--wa-color-surface-default);
				color: var(--wa-color-text-normal);
				cursor: ew-resize;
				touch-action: none;
				user-select: none;
				translate: -50% -50%;
			}

			.handle:focus-visible {
				box-shadow: 0 0 0 calc(var(--wa-focus-ring-width) * 2 + var(--wa-focus-ring-offset))
					var(--wa-color-surface-default);
			}

			:host(:state(dragging)) .handle {
				border-color: var(--wa-color-brand-fill-loud);
				background-color: var(--wa-color-brand-fill-loud);
				color: var(--wa-color-brand-on-loud);
			}

			@media (hover: hover) {
				.handle:hover {
					border-color: var(--wa-color-text-normal);
				}
			}
		`,
	];

	/** Place de la limite : part visible de l'image d'avant, de 0 à 100. Par défaut, 50. */
	declare position: number;

	/** Nom de la poignée pour un lecteur d'écran. Par défaut, « Comparer avant et après ». */
	declare handleLabel: string;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private isMovedByUser = false;
	private readonly drag: PointerDrag = new PointerDrag(this, ({ startValue, horizontal }) => {
		const share = (horizontal / this.clientWidth) * 100;
		this.moveTo(startValue + (this.localize.dir() === "rtl" ? -share : share));
	});

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.handleLabel = "";
		rememberDefaults(this);
	}

	private get limit(): number {
		return Math.min(Math.max(this.position, 0), 100) || 0;
	}

	/**
	 * Web Awesome émet aussi l'événement quand l'application déplace la limite.
	 *
	 * @internal
	 */
	override handlePositionChange(): void {
		if (this.isMovedByUser) this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
		this.isMovedByUser = false;
	}

	/**
	 * Ajoute les flèches haut et bas, attendues sur un curseur.
	 *
	 * @internal
	 */
	override handleKeyDown(event: KeyboardEvent): void {
		const step = event.shiftKey ? largeKeyStep : keyStep;
		const forward = this.localize.dir() === "rtl" ? -step : step;
		const targets: Partial<Record<string, number>> = {
			ArrowUp: this.limit + step,
			ArrowDown: this.limit - step,
			ArrowRight: this.limit + forward,
			ArrowLeft: this.limit - forward,
			Home: 0,
			End: 100,
		};
		const target = targets[event.key];
		if (target === undefined) return;
		event.preventDefault();
		this.moveTo(target);
	}

	private moveTo(position: number): void {
		const limit = Math.min(Math.max(position, 0), 100);
		if (limit === this.position) return;
		this.isMovedByUser = true;
		this.position = limit;
	}

	protected override render(): TemplateResult {
		const isRightToLeft = this.localize.dir() === "rtl";
		const hidden = `${String(100 - this.limit)}%`;
		const left = isRightToLeft ? hidden : `${String(this.limit)}%`;
		return html`
			<div id="comparison" @click=${this.handleClick} @dragstart=${preventDefault}>
				<div
					class="before"
					style=${styleMap({ clipPath: isRightToLeft ? `inset(0 0 0 ${hidden})` : `inset(0 ${hidden} 0 0)` })}
				>
					<slot name="before"></slot>
				</div>
				<div class="after"><slot name="after"></slot></div>
			</div>
			<div class="divider" style=${styleMap({ left })}></div>
			<div
				class="handle"
				style=${styleMap({ left: `clamp(var(--handle-margin), ${left}, 100% - var(--handle-margin))` })}
				role="slider"
				tabindex="0"
				lang=${this.localize.langOf(this.handleLabel)}
				aria-label=${this.handleLabel || this.localize.adsTerm("compareImages")}
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow=${Math.round(this.limit)}
				aria-valuetext=${this.localize.number(this.limit / 100, { style: "percent" })}
				@keydown=${this.handleHandleKeyDown}
				@pointerdown=${this.handleHandlePress}
			>
				<wa-icon
					library="system"
					name="grip-vertical"
					@wa-load=${stopPropagation}
					@wa-error=${stopPropagation}
				></wa-icon>
			</div>
		`;
	}

	private readonly handleHandleKeyDown = (event: KeyboardEvent): void => {
		this.handleKeyDown(event);
	};

	private readonly handleHandlePress = (event: PointerEvent): void => {
		this.shadowRoot?.querySelector<HTMLElement>(".handle")?.focus({ preventScroll: true });
		this.drag.start(event, this.limit);
	};

	private readonly handleClick = (event: MouseEvent): void => {
		// Sans position, le clic vient du clavier ; sur un lien ou un bouton, il lui est destiné
		const isForContent = event
			.composedPath()
			.some((target) => target instanceof Element && target.matches(interactive));
		if (event.detail === 0 || isForContent) return;
		const { left, width } = (event.currentTarget as Element).getBoundingClientRect();
		const share = ((event.clientX - left) / width) * 100;
		this.moveTo(this.localize.dir() === "rtl" ? 100 - share : share);
	};
}

function preventDefault(event: Event): void {
	event.preventDefault();
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-comparison", AdsComparison);

declare global {
	interface HTMLElementTagNameMap {
		"ads-comparison": AdsComparison;
	}
}
