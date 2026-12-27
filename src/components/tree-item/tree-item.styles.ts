import { css } from "lit";

// Les --ads-tree-* sont internes : chaque niveau ajoute son retrait à celui de son parent
export const treeItemStyles = css`
	:host {
		--ads-tree-own-indent: var(--ads-tree-indent, 0px);

		display: block;
		min-width: 0;
		color: var(--wa-color-text-normal);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]),
	[hidden] {
		display: none;
	}

	[role="group"] {
		--ads-tree-indent: calc(var(--ads-tree-own-indent) + var(--wa-space-l));
	}

	.row {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-height: var(--wa-form-control-height);
		padding-inline: var(--ads-tree-own-indent) var(--wa-space-s);
		border-radius: var(--wa-border-radius-s);
		cursor: pointer;
	}

	.toggle {
		display: flex;
		flex: none;
		align-items: center;
		align-self: stretch;
		justify-content: center;
		width: var(--wa-space-xl);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	ads-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	:host(:dir(rtl)) ads-icon {
		rotate: 180deg;
	}

	[aria-expanded="true"] ads-icon {
		rotate: 90deg;
	}

	wa-checkbox {
		flex: none;
	}

	wa-checkbox::part(control) {
		border-radius: var(--ads-border-radius-checkbox);
	}

	.label {
		flex: 1;
		min-width: 0;
		padding-block: var(--wa-space-2xs);
		overflow-wrap: anywhere;
	}

	@media (hover: hover) {
		.row:hover {
			background: var(--wa-color-brand-fill-quiet);
		}

		.row:hover .label {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.row:active .label {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.row:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	[aria-selected="true"] {
		background: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	/* Le trait et le gras marquent le choix sans la couleur */
	[aria-selected="true"]::before {
		position: absolute;
		inset-block: var(--wa-space-2xs);
		inset-inline-start: 0;
		border-inline-start: var(--wa-border-width-m) solid currentColor;
		content: "";
	}

	[aria-disabled],
	[aria-disabled] .toggle {
		background: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	[aria-disabled] .label {
		text-decoration: none;
	}

	@media (forced-colors: active) {
		[aria-selected="true"] {
			background: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		[aria-disabled] {
			color: GrayText;
		}
	}
`;
