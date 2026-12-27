import { css } from "lit";

/** Styles propres à la liste, après ceux du champ. */
export const selectStyles = css`
	/* Le cadre entoure la recherche, les options et le message ; seules les options défilent */
	.select::part(popup) {
		box-sizing: border-box;
		max-block-size: var(--auto-size-available-height);
		border: var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-m);
		background: var(--wa-color-surface-raised);
		box-shadow: var(--ads-shadow-menu);
	}

	.select[active]::part(popup) {
		display: flex;
		flex-direction: column;
	}

	.listbox {
		flex: 1 1 auto;
		min-block-size: 0;
		border: none;
		background: none;
		box-shadow: none;
	}

	:host(:state(without-list)) .listbox {
		display: none;
	}

	.search {
		box-sizing: border-box;
		flex: none;
		min-inline-size: 0;
		min-block-size: var(--wa-form-control-height);
		margin: var(--wa-space-2xs);
		padding: 0 var(--wa-form-control-padding-inline);
		border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
		border-radius: var(--ads-border-radius-option);
		background: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		font: inherit;
	}

	.search::placeholder {
		color: var(--wa-form-control-placeholder-color);
		opacity: 1;
	}

	.search:focus-visible {
		outline: var(--wa-focus-ring);
	}

	/* Un seul contour de focus à la fois. Sans « :host », après lequel Firefox ne recalcule pas « :has() » */
	.enabled.open.open:has(.search:focus) [part~="combobox"] {
		outline-color: transparent;
	}

	.message {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-s);
		margin: 0;
		padding: var(--wa-space-s) var(--wa-space-m);
		color: var(--wa-color-text-quiet);
		overflow-wrap: anywhere;
	}

	@media (prefers-reduced-motion: reduce) {
		.message wa-spinner {
			display: none;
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

	[part~="clear-button"]:focus-visible {
		border-radius: var(--ads-border-radius-inner);
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	:host([readonly]) [part~="clear-button"] {
		display: none;
	}

	:host([readonly]) .combobox {
		cursor: default;
	}

	:host(:disabled) :is(.start, .end, .expand-icon) {
		color: inherit;
	}

	:host(:disabled) wa-tag::part(content) {
		color: var(--ads-disabled-content);
	}

	.tags {
		min-inline-size: 0;
	}

	.tags wa-tag {
		min-inline-size: 0;
		max-inline-size: 100%;
	}

	.tags wa-tag:not([pill]) {
		border-radius: var(--ads-border-radius-chip);
	}

	.tag-label {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	:host wa-tag::part(content) {
		display: flex;
		align-items: center;
		max-inline-size: 100%;
		min-inline-size: 0;
	}

	wa-tag button {
		flex: none;
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
`;
