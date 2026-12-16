import { css } from "lit";

/** Cadre d'un champ de saisie avec ses boutons, comme celui de Web Awesome. */
export const textBoxStyles = css`
	.box {
		display: flex;
		align-items: center;
		box-sizing: border-box;
		inline-size: 100%;
		min-block-size: var(--wa-form-control-height);
		border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
		border-radius: var(--wa-form-control-border-radius);
		background-color: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		font-weight: var(--wa-form-control-value-font-weight);
		line-height: var(--wa-form-control-value-line-height);
	}

	.box:has(input:focus) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* Seule la saisie à corriger est en erreur, pas toutes celles du champ */
	:host(:state(user-invalid)) .box:not(:has([aria-invalid])) {
		--wa-form-control-border-color: inherit;
		--wa-form-control-border-width: inherit;
	}

	.box input {
		flex: 1 1 auto;
		box-sizing: border-box;
		inline-size: 100%;
		min-inline-size: 0;
		margin: 0;
		padding: 0 var(--wa-form-control-padding-inline);
		border: none;
		outline: none;
		background: none;
		color: inherit;
		font: inherit;
		appearance: none;
	}

	.box input::placeholder {
		color: var(--wa-form-control-placeholder-color);
		opacity: 1;
	}

	.box button {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-space-xl);
		block-size: var(--wa-space-xl);
		margin-inline-end: var(--wa-space-2xs);
		padding: 0;
		border: none;
		border-radius: var(--wa-border-radius-s);
		background: none;
		color: var(--wa-color-text-quiet);
		font: inherit;
		cursor: pointer;
	}

	.box button:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	.box button:disabled {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (hover: hover) {
		.box button:enabled:hover {
			background-color: var(--wa-color-neutral-fill-quiet);
			color: var(--wa-color-text-normal);
		}
	}

	.popup::part(popup) {
		box-sizing: border-box;
		border: var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-surface-raised);
		box-shadow: var(--wa-shadow-s);
	}
`;
