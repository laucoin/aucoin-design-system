import { css } from "lit";

export const accordionItemStyles = css`
	:host {
		display: block;
		color: var(--wa-color-text-normal);
	}

	/* Pas de règle sur [hidden] en général : elle empêcherait la recherche du navigateur d'ouvrir une section */
	:host([hidden]) {
		display: none;
	}

	button {
		display: flex;
		align-items: center;
		gap: var(--wa-space-s);
		box-sizing: border-box;
		width: 100%;
		margin: 0;
		padding: var(--wa-space-m);
		border: none;
		border-start-start-radius: var(--ads-accordion-top-radius);
		border-start-end-radius: var(--ads-accordion-top-radius);
		background: none;
		color: inherit;
		font-family: var(--wa-font-family-heading);
		font-size: var(--wa-font-size-m);
		font-weight: var(--wa-font-weight-bold);
		line-height: var(--wa-line-height-condensed);
		text-align: start;
		cursor: pointer;
	}

	[aria-expanded="false"] {
		border-end-start-radius: var(--ads-accordion-bottom-radius);
		border-end-end-radius: var(--ads-accordion-bottom-radius);
	}

	[aria-expanded="true"],
	.icon {
		color: var(--wa-color-brand-on-quiet);
	}

	.title {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.icon {
		display: inline-flex;
		flex: none;
		order: var(--ads-accordion-icon-order);
		font-size: var(--wa-font-size-s);
	}

	ads-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	[aria-expanded="true"] ads-icon {
		rotate: 180deg;
	}

	/* La section qui reste ouverte ne réagit pas au survol : son titre ne fait rien */
	@media (hover: hover) {
		button:enabled:not([aria-disabled]):hover {
			background: var(--wa-color-brand-fill-quiet);
		}

		button:enabled:not([aria-disabled]):hover .title {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	button:enabled:not([aria-disabled]):active .title {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	[aria-disabled] {
		cursor: default;
	}

	/* À l'intérieur : les sections se touchent */
	button:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	button:disabled,
	button:disabled .icon {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		button:disabled,
		button:disabled .icon {
			color: GrayText;
		}
	}

	/* Durée et courbe de l'ouverture, lues par le composant : aucune propriété ne change d'elle-même */
	.panel {
		transition: none var(--wa-transition-normal) var(--wa-transition-easing);
	}

	.content {
		padding: 0 var(--wa-space-m) var(--wa-space-m);
		font-size: var(--wa-font-size-s);
		overflow-wrap: anywhere;
	}
`;
