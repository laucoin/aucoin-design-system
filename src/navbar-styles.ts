import { css } from "lit";

/** Styles d'`ads-navbar`. */
export const navbarStyles = css`
	:host {
		display: block;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	/* Rubriques côte à côte : la barre de la rubrique courante passe dessous */
	.bar,
	.subnav {
		--ads-nav-side-mark: 0;
		--ads-nav-bottom-mark: var(--wa-border-width-m);

		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs) var(--wa-space-m);
		padding: var(--wa-space-xs) var(--wa-space-m);
	}

	.bar {
		box-sizing: border-box;
		min-block-size: var(--ads-navbar-minimum);
	}

	.soft {
		border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
	}

	.zone {
		display: flex;
		flex: 0 1 auto;
		align-items: center;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
	}

	.actions {
		margin-inline-start: auto;
	}

	.zone ::slotted(*) {
		min-inline-size: 0;
	}

	/* Les styles d'une page l'emportent sur ::slotted : ceux de Web Awesome lisent cette variable */
	.zone ::slotted(a) {
		--wa-color-text-link: currentColor;

		color: inherit;
	}

	/*
	 * « Plus » garde toujours sa place dans la largeur minimale : sinon, son arrivée ferait passer la barre à la ligne, où
	 * tout tient de nouveau, et la barre clignoterait sans fin
	 */
	.items {
		display: grid;
		flex: 1 1 0;
		grid-template-columns: 1fr auto;
		align-items: center;
		column-gap: var(--wa-space-2xs);
		min-inline-size: min-content;
	}

	/* La largeur des rubriques ne pousse pas la barre : celles qui dépassent vont dans « Plus » */
	.fitting {
		display: flex;
		grid-area: 1 / 1;
		gap: var(--wa-space-2xs);
		contain: inline-size;
	}

	.fitting:has(+ .unused) {
		grid-column: 1 / -1;
	}

	.fitting ::slotted(*) {
		flex: none;
	}

	.end {
		display: flex;
		gap: var(--wa-space-2xs);
		margin-inline-start: auto;
	}

	.start {
		display: flex;
		gap: var(--wa-space-2xs);
	}

	.more {
		position: relative;
		display: inline-flex;
		grid-area: 1 / 2;
		align-items: center;
		gap: var(--wa-space-2xs);
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-xs) var(--wa-space-s);
		border: none;
		border-radius: var(--wa-border-radius-s);
		background: none;
		color: var(--ads-nav-text, var(--wa-color-text-normal));
		cursor: pointer;
		font: inherit;
		font-weight: var(--wa-font-weight-bold);
	}

	.more.unused {
		visibility: hidden;
	}

	@media (hover: hover) {
		.more:hover {
			background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.more:active {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.more:focus-visible {
		outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* La rubrique courante est dans « Plus » : sans cela, rien ne dirait où est l'utilisateur */
	.more[aria-current] {
		background-color: var(--ads-nav-current-fill, var(--wa-color-brand-fill-quiet));
		color: var(--ads-nav-current-text, var(--wa-color-brand-on-quiet));
	}

	/* Même barre que sur une rubrique courante : l'état ne tient pas à la seule couleur */
	.more[aria-current]::before {
		position: absolute;
		inset: auto var(--wa-space-2xs) var(--wa-space-2xs);
		border-block-end: var(--wa-border-width-m) solid currentColor;
		content: "";
	}

	.more wa-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	.more[aria-expanded="true"] wa-icon {
		rotate: 180deg;
	}

	/* Hors de la barre colorée à l'œil : ses rubriques reprennent les couleurs de la page */
	.panel {
		--ads-nav-side-mark: initial;
		--ads-nav-bottom-mark: initial;
		--ads-nav-text: initial;
		--ads-nav-disabled-text: initial;
		--ads-nav-hover-fill: initial;
		--ads-nav-current-fill: initial;
		--ads-nav-current-text: initial;
		--ads-nav-focus-ring: initial;
		--ads-nav-item-radius: var(--ads-menu-item-radius);

		box-sizing: border-box;
		min-inline-size: min(var(--ads-menu-min-width), 100vw);
		max-inline-size: 100vw;
		/* Laisse voir la page derrière, même avec beaucoup de rubriques */
		max-block-size: 70dvh;
		padding: var(--wa-space-xs);
		overflow-y: auto;
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-m);
		background-color: var(--wa-color-surface-raised);
		box-shadow: var(--ads-shadow-menu);
		color: var(--wa-color-text-normal);
	}

	.subnav {
		gap: var(--wa-space-2xs);
		border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-lowered);
		color: var(--wa-color-text-normal);
	}

	.solid .zone ::slotted(:is(a, button):focus-visible) {
		outline: var(--ads-nav-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		.bar.solid {
			border-block-end: var(--wa-border-width-s) solid CanvasText;
		}

		.more[aria-current] {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.more[aria-current]:focus-visible {
			outline-color: Highlight;
		}
	}
`;
