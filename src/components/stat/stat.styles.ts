import { css } from "lit";

export const statStyles = css`
	:host {
		display: flex;
		min-width: 0;
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.stat {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--wa-space-xs);
		min-width: 0;
		padding: var(--wa-space-l);
		border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-panel-border-radius);
		background: var(--wa-color-surface-default);
		box-shadow: var(--wa-shadow-s);
		color: var(--wa-color-text-normal);
		overflow-wrap: anywhere;
	}

	#title,
	.hint,
	.unit {
		color: var(--wa-color-text-quiet);
	}

	.value {
		font-family: var(--wa-font-family-heading);
		font-size: var(--wa-font-size-3xl);
		font-weight: var(--wa-font-weight-heading);
		line-height: var(--wa-line-height-condensed);
	}

	.unit {
		font-size: var(--wa-font-size-xl);
	}

	/* La hauteur d'une ligne de la valeur : rien ne bouge quand elle arrive */
	wa-skeleton {
		width: calc(2 * var(--wa-space-3xl));
		max-width: 100%;
		height: 1lh;
		min-height: 0;
	}

	wa-skeleton::part(indicator) {
		border-radius: var(--wa-border-radius-s);
	}

	@media (forced-colors: none) {
		wa-skeleton {
			--color: var(--wa-color-neutral-border-quiet);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		wa-skeleton::part(indicator) {
			animation: none;
		}
	}

	.evolution {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-2xs) var(--wa-space-xs);
		font-size: var(--wa-font-size-s);
	}

	.trend {
		color: var(--wa-color-neutral-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	.trend[data-variant="brand"] {
		color: var(--wa-color-brand-on-quiet);
	}

	.trend[data-variant="success"] {
		color: var(--wa-color-success-on-quiet);
	}

	.trend[data-variant="warning"] {
		color: var(--wa-color-warning-on-quiet);
	}

	.trend[data-variant="danger"] {
		color: var(--wa-color-danger-on-quiet);
	}

	::slotted([slot="title"]) {
		margin-block: 0;
	}
`;
