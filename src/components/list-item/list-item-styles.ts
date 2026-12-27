import { css } from "lit";

/** Styles d'un élément de liste : ses blocs passent à la ligne quand la place manque. */
export const listItemStyles = css`
	:host {
		display: block;
		min-inline-size: 0;
		border-block-end: var(--wa-border-width-s) solid var(--ads-separator-color);
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([size="small"]) {
		font-size: var(--wa-font-size-s);
	}

	/* Le cadre de la liste ferme le dernier élément */
	:host(:last-child) {
		border-block-end: none;
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.item {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs) var(--wa-space-s);
		box-sizing: border-box;
		min-block-size: var(--ads-list-row-minimum);
		padding: var(--wa-space-s) var(--wa-space-m);
		overflow-wrap: anywhere;
	}

	:host([size="small"]) .item {
		min-block-size: 0;
		padding: var(--wa-space-2xs) var(--wa-space-s);
	}

	.main {
		display: flex;
		/* Sous une douzaine de caractères, l'état et les actions passent dessous : une mesure de texte, sans jeton */
		flex: 1 1 12ch;
		align-items: center;
		gap: var(--wa-space-s);
		min-inline-size: 0;
	}

	.start {
		flex: none;
	}

	.texts {
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.title {
		font-weight: var(--wa-font-weight-bold);
	}

	.description {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	:host([size="small"]) .description {
		font-size: var(--wa-font-size-xs);
	}

	.end,
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs);
		max-inline-size: 100%;
	}

	a {
		color: inherit;
		text-decoration: none;
		outline: none;
	}

	/* Le lien couvre la ligne : toute la ligne se clique, et reste un seul arrêt au clavier */
	a::after {
		position: absolute;
		inset: 0;
		z-index: 1;
		cursor: pointer;
		content: "";
	}

	a:focus-visible::after {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	/* Les actions restent au-dessus du lien */
	.actions {
		position: relative;
		z-index: 2;
	}

	@media (hover: hover) {
		.item:has(a[href]:hover) {
			background-color: var(--wa-color-brand-fill-quiet);
		}

		a[href]:hover {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	a[href]:active {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	:host([disabled][href]) .item {
		background-color: var(--ads-disabled-fill);
	}

	/* La description, hors du lien désactivé, reste lisible */
	:host([disabled][href]) :is(.title, .start) {
		color: var(--ads-disabled-content);
	}

	:host([disabled][href]) a::after {
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		:host([disabled][href]) :is(.title, .start) {
			color: GrayText;
		}
	}
`;
