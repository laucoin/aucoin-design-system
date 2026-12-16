import { css } from "lit";

/** Styles propres à la liste, après ceux du champ. */
export const selectStyles = css`
	.listbox,
	.message {
		box-sizing: border-box;
		border: var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-surface-raised);
		box-shadow: var(--wa-shadow-s);
	}

	.message {
		margin: 0;
		padding: var(--wa-space-s) var(--wa-space-m);
		color: var(--wa-color-text-quiet);
	}

	:host(:state(empty)) .listbox {
		display: none;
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
		border-radius: var(--wa-border-radius-s);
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
