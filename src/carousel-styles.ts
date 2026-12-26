import { css } from "lit";

/** Styles d'`ads-carousel`, ajoutés à ceux de Web Awesome. */
export const carouselStyles = css`
	:host {
		--aspect-ratio: var(--ads-carousel-aspect-ratio, 16 / 9);
		--ring: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));

		display: block;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]) {
		display: none;
	}

	.carousel {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		min-block-size: 0;
	}

	/* Une marge intérieure laisse voir en entier l'anneau de focus d'un lien placé au bord d'une vue */
	.slides {
		--scroll-hint: var(--ring);

		box-sizing: border-box;
		block-size: auto;
		padding-block: var(--ring);
		aspect-ratio: auto;
		grid-auto-rows: auto;
		align-items: stretch;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: var(--wa-space-xs);
	}

	.control,
	.dot {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: none;
		background: none;
		color: var(--wa-color-text-normal);
		cursor: pointer;
		font: inherit;
	}

	.control {
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-surface-default);
	}

	.control:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	.control[aria-disabled="true"] {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		box-shadow: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.dots {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
	}

	.dot {
		min-inline-size: var(--wa-space-l);
		block-size: var(--wa-space-l);
		border-radius: var(--wa-border-radius-pill);
	}

	.dot::before {
		box-sizing: border-box;
		inline-size: var(--wa-space-s);
		block-size: var(--wa-space-s);
		border: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-pill);
		content: "";
	}

	/* La vue affichée se reconnaît à la forme de son point, pas seulement à sa couleur */
	.dot[aria-current]::before {
		inline-size: var(--wa-space-l);
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-loud);
	}

	.dot[aria-current] {
		padding-inline: var(--wa-space-3xs);
	}

	@media (hover: hover) {
		.control:not([aria-disabled="true"]):hover,
		.dot:not([aria-current]):hover::before {
			border-color: var(--wa-color-text-normal);
		}
	}

	.control:focus-visible,
	.dot:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		.dot[aria-current]::before {
			border-color: Highlight;
			background-color: Highlight;
			forced-color-adjust: none;
		}

		.control[aria-disabled="true"] {
			border-color: GrayText;
			color: GrayText;
		}
	}
`;
