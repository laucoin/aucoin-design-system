import { css } from "lit";

/** Styles de la tuile : icône, textes et badge dans un cadre qui réagit d'un bloc. */
export const tileStyles = css`
	:host {
		display: block;
		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.tile {
		display: flex;
		align-items: flex-start;
		gap: var(--wa-space-s);
		box-sizing: border-box;
		inline-size: 100%;
		block-size: 100%;
		margin: 0;
		padding: var(--wa-space-m);
		border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--ads-interactive-border-color);
		border-radius: var(--wa-panel-border-radius);
		background: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font: inherit;
		text-align: start;
		text-decoration: none;
		overflow-wrap: anywhere;
		cursor: pointer;
	}

	.tile:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.icon {
		display: flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
		font-size: var(--wa-font-size-xl);
	}

	.texts {
		display: block;
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.title {
		display: block;
		color: var(--wa-color-brand-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	.description {
		display: block;
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	.badge {
		flex: none;
		max-inline-size: 50%;
	}

	@media (hover: hover) {
		.tile:not([aria-disabled]):hover {
			border-color: var(--wa-color-brand-border-loud);
		}

		.tile:not([aria-disabled]):hover .title {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.tile:not([aria-disabled]):active {
		background: var(--wa-color-brand-fill-quiet);
	}

	.tile:not([aria-disabled]):active .title {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.tile[aria-disabled] {
		border-color: var(--ads-disabled-border);
		background: var(--ads-disabled-fill);
		cursor: not-allowed;
	}

	.tile[aria-disabled] :is(.title, .description, .icon) {
		color: var(--ads-disabled-content);
	}

	.tile[aria-disabled] .icon {
		background: transparent;
	}

	@media (forced-colors: active) {
		.tile[aria-disabled],
		.tile[aria-disabled] :is(.title, .description, .icon) {
			border-color: GrayText;
			color: GrayText;
		}
	}
`;
