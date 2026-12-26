import { css } from "lit";

export const timelineStyles = css`
	:host {
		display: block;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-s);
	}

	:host([hidden]) {
		display: none;
	}

	.track {
		display: grid;
		gap: var(--wa-space-2xs);
		min-block-size: 2lh;
		padding-block: var(--wa-space-2xs);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-neutral-fill-normal);
	}

	.row {
		position: relative;
		min-block-size: 1.5lh;
	}

	.period {
		position: absolute;
		inset-block-start: 0;
		box-sizing: border-box;
		block-size: 1.5lh;
		/* Sépare deux périodes qui se suivent, et les dessine quand le système impose ses couleurs */
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--ads-border-radius-inner);
		background-clip: padding-box;
		align-content: center;
		overflow: hidden;
	}

	/* À part : sur la période même, cette marge élargirait les plus courtes */
	.name {
		padding-inline: var(--wa-space-2xs);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.period:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* La marge rétrécit avant le texte : les dates restent dans la frise, même au bord */
	.dates {
		display: flex;
		padding-block-start: 1.5lh;
	}

	.dates > :last-child {
		flex: none;
		max-inline-size: 100%;
		padding-inline: var(--wa-space-2xs);
		box-sizing: border-box;
	}

	.bounds {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		column-gap: var(--wa-space-m);
		margin-block-start: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-2xs) var(--wa-space-m);
		margin: var(--wa-space-s) 0 0;
		padding: 0;
		list-style: none;
	}

	.legend li {
		display: flex;
		gap: var(--wa-space-2xs);
		overflow-wrap: anywhere;
	}

	.swatch {
		flex: none;
		box-sizing: border-box;
		inline-size: 1em;
		block-size: 1em;
		margin-block-start: calc((1lh - 1em) / 2);
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--ads-border-radius-inner);
	}

	.neutral {
		background-color: var(--wa-color-neutral-fill-loud);
		color: var(--wa-color-neutral-on-loud);
	}

	.brand {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	.success {
		background-color: var(--wa-color-success-fill-loud);
		color: var(--wa-color-success-on-loud);
	}

	.warning {
		background-color: var(--wa-color-warning-fill-loud);
		color: var(--wa-color-warning-on-loud);
	}

	.danger {
		background-color: var(--wa-color-danger-fill-loud);
		color: var(--wa-color-danger-on-loud);
	}
`;
