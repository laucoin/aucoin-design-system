import { css } from "lit";

/** Styles d'`ads-tab-group`. */
export const tabGroupStyles = css`
	:host {
		display: block;
	}

	:host([hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
	}

	:host([placement="bottom"]) .group {
		flex-direction: column-reverse;
	}

	.bar {
		display: flex;
		min-inline-size: 0;
	}

	.tabs {
		display: flex;
		flex: 1 1 auto;
		min-inline-size: 0;
		overflow-x: auto;
		scrollbar-width: none;
	}

	/* Prolonge le trait des onglets jusqu'au bout de la barre */
	.tabs::after {
		flex: 1 1 auto;
		border: 0 solid var(--wa-color-surface-border);
		content: "";
	}

	.tabs::after,
	.tabs ::slotted(ads-tab) {
		border-block-end-width: var(--wa-border-width-m);
	}

	:host([placement="bottom"]) .tabs::after,
	:host([placement="bottom"]) .tabs ::slotted(ads-tab) {
		border-block-width: var(--wa-border-width-m) 0;
	}

	.panels {
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.scroll {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		padding: 0;
		border: none;
		background: none;
		color: var(--wa-color-text-quiet);
		cursor: pointer;
		font: inherit;
	}

	.scroll:dir(rtl) wa-icon {
		scale: -1 1;
	}

	@media (hover: hover) {
		.scroll:hover {
			color: var(--wa-color-text-normal);
		}
	}

	:host(:is([placement="start"], [placement="end"])) .tabs {
		flex-direction: column;
		overflow-x: visible;
	}

	:host([placement="start"]) .tabs::after,
	:host([placement="start"]) .tabs ::slotted(ads-tab) {
		border-width: 0;
		border-inline-end-width: var(--wa-border-width-m);
	}

	:host([placement="end"]) .tabs::after,
	:host([placement="end"]) .tabs ::slotted(ads-tab) {
		border-width: 0;
		border-inline-start-width: var(--wa-border-width-m);
	}

	/* Les onglets de côté passent au-dessus de leur panneau quand il n'aurait plus la moitié de la place */
	:host([placement="start"]) .group {
		flex-flow: row wrap;
		column-gap: var(--wa-space-m);
	}

	:host([placement="end"]) .group {
		flex-flow: row-reverse wrap;
		column-gap: var(--wa-space-m);
	}

	:host(:is([placement="start"], [placement="end"])) .bar {
		flex: 1 1 auto;
	}

	:host(:is([placement="start"], [placement="end"])) .panels {
		flex: 999 1 0;
		min-inline-size: 50%;
	}
`;
