import { css } from "lit";

/** Styles de la zone de dépôt et de la liste des fichiers. */
export const fileUploadStyles = css`
	.zone {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-2xs) var(--wa-space-xs);
		box-sizing: border-box;
		inline-size: 100%;
		padding: var(--wa-space-m);
		border: var(--wa-border-width-s) dashed var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		cursor: pointer;
	}

	@media (hover: hover) {
		.zone:hover {
			border-color: var(--wa-color-text-normal);
		}
	}

	.zone:has(:focus-visible) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* Le contour de sélection, plein et épais, ne dépend pas de la couleur */
	.zone.is-dragging {
		outline: var(--wa-border-width-m) solid var(--wa-color-brand-border-loud);
		background-color: var(--wa-color-brand-fill-quiet);
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) .zone {
		border-color: var(--wa-color-danger-fill-loud);
		border-width: var(--wa-border-width-m);
	}

	:host(:disabled) .zone {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.prompt {
		font-weight: var(--wa-font-weight-bold);
		text-decoration: underline;
	}

	.hidden {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		margin: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.files {
		display: grid;
		gap: var(--wa-space-2xs);
		box-sizing: border-box;
		inline-size: 100%;
		margin: var(--wa-space-xs) 0 0;
		padding: 0;
		list-style: none;
	}

	.file {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 var(--wa-space-xs);
		padding: var(--wa-space-2xs) var(--wa-space-xs);
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
	}

	.name {
		overflow-wrap: anywhere;
	}

	a.name {
		color: var(--wa-color-text-link);
	}

	a.name:focus-visible,
	.retry:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.description {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 var(--wa-space-xs);
		min-inline-size: 0;
	}

	.description ads-progress-bar {
		flex-basis: 100%;
		margin-block: var(--wa-space-2xs);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: var(--wa-space-2xs);
	}

	.retry {
		min-block-size: var(--wa-space-l);
		padding: 0 var(--wa-space-2xs);
		border: none;
		border-radius: var(--ads-border-radius-inner);
		background: none;
		color: var(--wa-color-text-link);
		font: inherit;
		font-size: var(--wa-font-size-xs);
		text-decoration: underline;
		cursor: pointer;
	}

	.retry:disabled {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.status {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		overflow-wrap: anywhere;
	}

	.uploaded {
		color: var(--wa-color-success-on-quiet);
	}

	.failed {
		color: var(--wa-color-danger-on-quiet);
	}

	.size {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		white-space: nowrap;
	}

	.file wa-button::part(button) {
		inline-size: var(--wa-space-l);
		block-size: var(--wa-space-l);
		padding: 0;
		border-radius: var(--ads-border-radius-inner);
	}

	#rejections div + div {
		margin-block-start: var(--wa-space-2xs);
	}

	@media (forced-colors: active) {
		:host(:disabled) .zone {
			border-color: GrayText;
			color: GrayText;
		}

		.zone.is-dragging {
			outline-color: Highlight;
		}
	}
`;
