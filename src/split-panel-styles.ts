import { css } from "lit";

/** Styles d'`ads-split-panel`, ajoutés à ceux de Web Awesome. */
export const splitPanelStyles = css`
	:host {
		--divider-width: var(--wa-space-l);
		--divider-hit-area: var(--wa-space-l);
		--min: var(--ads-split-panel-min, 0%);
		--max: var(--ads-split-panel-max, 100%);
	}

	:host([hidden]) {
		display: none;
	}

	/* Les bornes d'un ensemble ne valent pas pour celui placé dans un de ses panneaux */
	::slotted(*) {
		--ads-split-panel-min: initial;
		--ads-split-panel-max: initial;
	}

	.start,
	.end {
		min-inline-size: 0;
		min-block-size: 0;
		overflow: auto;
		overflow-wrap: anywhere;
	}

	/* Laisse voir en entier l'anneau de focus d'un élément au bord ; sur le slot, pour qu'un panneau puisse se fermer */
	:is(.start, .end) slot {
		display: block;
		box-sizing: border-box;
		block-size: 100%;
		padding: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));
	}

	/* Une page embarquée dans un panneau prendrait les mouvements du pointeur */
	:host(:state(dragging)) :is(.start, .end) {
		pointer-events: none;
		user-select: none;
	}

	.divider {
		background-color: transparent;
		color: var(--wa-color-text-normal);
		user-select: none;
	}

	.divider::before {
		position: absolute;
		inset-block: 0;
		inline-size: var(--wa-space-2xs);
		border-radius: var(--wa-border-radius-pill);
		background-color: var(--wa-form-control-border-color);
		content: "";
	}

	:host([orientation="vertical"]) .divider::before {
		inset-block: auto;
		inset-inline: 0;
		inline-size: auto;
		block-size: var(--wa-space-2xs);
	}

	:host(:not([disabled])) .divider:focus-visible {
		outline-offset: calc(var(--wa-focus-ring-width) * -1);
	}

	.grip {
		position: relative;
		padding-block: var(--wa-space-xs);
		background-color: var(--wa-color-surface-default);
	}

	:host([orientation="vertical"]) .grip {
		rotate: 90deg;
	}

	@media (hover: hover) {
		:host(:not([disabled])) .divider:hover::before {
			background-color: var(--wa-color-text-normal);
		}
	}

	:host(:state(dragging)) .divider::before {
		background-color: var(--wa-color-brand-fill-loud);
	}

	:host(:state(dragging)) .divider {
		color: var(--wa-color-brand-on-quiet);
	}

	:host([disabled]) .divider::before {
		background-color: var(--ads-disabled-border);
	}

	@media (forced-colors: active) {
		.divider::before {
			background-color: CanvasText;
			forced-color-adjust: none;
		}

		:host(:state(dragging)) .divider::before {
			background-color: Highlight;
		}

		:host([disabled]) .divider::before {
			background-color: GrayText;
		}
	}
`;
