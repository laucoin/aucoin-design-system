import { css } from "lit";

/** Styles d'`ads-step`. */
export const stepStyles = css`
	:host {
		display: flex;
		flex: 1 1 0;
		min-inline-size: 0;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	.step {
		display: grid;
		flex: 1 1 auto;
		grid-template: auto 1fr / auto 1fr;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
		margin: 0;
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		text-align: start;
	}

	.content {
		grid-column: 1 / -1;
		min-inline-size: 0;
		padding-inline-end: var(--wa-space-xs);
		overflow-wrap: anywhere;
	}

	.line {
		align-self: center;
		margin-inline-end: var(--wa-space-xs);
		border-block-start: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
	}

	.completed .line {
		border-color: var(--wa-color-brand-fill-loud);
	}

	.last .line {
		visibility: hidden;
	}

	.vertical {
		padding-block-end: var(--wa-space-xs);
	}

	.vertical .content {
		grid-area: 1 / 2 / -1 / auto;
		padding-block: calc((var(--ads-step-marker-size) - 1lh) / 2) var(--wa-space-l);
	}

	.vertical .line {
		grid-area: 2 / 1;
		place-self: stretch center;
		margin: 0;
		border-block: none;
		border-inline-start: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
	}

	.vertical.completed .line {
		border-color: var(--wa-color-brand-fill-loud);
	}

	.marker {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		inline-size: var(--ads-step-marker-size);
		block-size: var(--ads-step-marker-size);
		border: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-circle);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
		font-weight: var(--wa-font-weight-bold);
		line-height: 1;
	}

	.label {
		color: var(--wa-color-text-quiet);
	}

	.description {
		display: block;
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	.locked .marker {
		border-style: dashed;
	}

	.completed .marker {
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
	}

	.active .marker {
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	.failed .marker {
		border-color: var(--wa-color-danger-fill-loud);
		background-color: var(--wa-color-danger-fill-quiet);
		color: var(--wa-color-danger-on-quiet);
	}

	.failed.active .marker {
		background-color: var(--wa-color-danger-fill-loud);
		color: var(--wa-color-danger-on-loud);
	}

	.active .label {
		color: var(--wa-color-text-normal);
		font-weight: var(--wa-font-weight-bold);
	}

	.completed .label {
		color: var(--wa-color-text-normal);
	}

	.disabled .marker {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		color: var(--ads-disabled-content);
	}

	button {
		cursor: pointer;
	}

	button[aria-disabled="true"] {
		cursor: not-allowed;
	}

	@media (hover: hover) {
		button:not([aria-disabled="true"]):hover .label {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	button:not([aria-disabled="true"]):active .label {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	button:focus-visible {
		outline: none;
	}

	button:focus-visible .marker {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	wa-spinner {
		--indicator-color: currentColor;
		--track-color: transparent;
	}

	.still {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		wa-spinner {
			display: none;
		}

		.still {
			display: inline-flex;
		}
	}

	.status {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* Couleurs forcées : le fond de l'étape en cours disparaîtrait */
	@media (forced-colors: active) {
		.active .marker {
			border-color: Highlight;
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.disabled .marker {
			border-color: GrayText;
			color: GrayText;
		}
	}
`;
