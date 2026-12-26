import { css } from "lit";

/**
 * Styles d'`ads-nav-item`. Une barre au fond coloré change ses couleurs par les variables `--ads-nav-*`, internes au design
 * system : un menu ouvert depuis cette barre garde ainsi celles de la page.
 */
export const navItemStyles = css`
	:host {
		display: block;
		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	.item {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-xs) var(--wa-space-s);
		border-radius: var(--ads-nav-item-radius, var(--wa-border-radius-s));
		color: var(--ads-nav-text, var(--wa-color-text-normal));
		overflow-wrap: anywhere;
		text-decoration-line: none;
	}

	.label {
		flex: 1 1 auto;
		min-inline-size: 0;
	}

	.item[href] {
		cursor: pointer;
	}

	@media (hover: hover) {
		.item[href]:hover {
			background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
		}

		.item[href]:hover .label {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.item[href]:active .label {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.reduced[href]:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	.item:focus-visible {
		outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
		outline-offset: var(--wa-focus-ring-offset);
	}

	.item[aria-current] {
		background-color: var(--ads-nav-current-fill, var(--wa-color-brand-fill-quiet));
		color: var(--ads-nav-current-text, var(--wa-color-brand-on-quiet));
		font-weight: var(--wa-font-weight-bold);
	}

	/* Le trait et le gras marquent la rubrique courante sans la couleur */
	.item[aria-current]::before {
		position: absolute;
		inset: var(--wa-space-2xs);
		border: 0 solid currentColor;
		border-inline-start-width: var(--ads-nav-side-mark, var(--wa-border-width-m));
		border-block-end-width: var(--ads-nav-bottom-mark, 0);
		pointer-events: none;
		content: "";
	}

	.item[aria-disabled] {
		color: var(--ads-nav-disabled-text, var(--ads-disabled-content));
		cursor: not-allowed;
	}

	.reduced {
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		padding: 0;
	}

	/* Toujours lus par un lecteur d'écran, avec le compteur */
	.reduced .text {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.text {
		display: flex;
		flex: 1 1 auto;
		align-items: center;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
	}

	@media (forced-colors: active) {
		.item[aria-current]:not([aria-disabled]) {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.item[aria-current]:focus-visible {
			outline-color: Highlight;
		}

		.item[aria-disabled] {
			color: GrayText;
		}
	}
`;
