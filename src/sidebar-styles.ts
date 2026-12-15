import { css } from "lit";

/** Styles d'`ads-sidebar`. */
export const sidebarStyles = css`
	:host {
		--width: var(--ads-sidebar-width, calc(var(--wa-space-3xl) * 5));

		display: block;
		flex: none;
		inline-size: fit-content;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	/* En panneau, il ne garde dans la page ni la hauteur ni l'espacement que l'application lui a donnés */
	:host(:state(panel)) {
		position: fixed !important;
		block-size: 0 !important;
	}

	.bar {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		block-size: 100%;
		overflow-y: auto;
	}

	.page {
		inline-size: var(--width);
		max-block-size: 100dvh;
		border-inline-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
	}

	:host([placement="end"]) .page {
		border-inline: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-inline-end: none;
	}

	.page.reduced {
		inline-size: fit-content;
	}

	.soft {
		background-color: var(--wa-color-surface-lowered);
		color: var(--wa-color-text-normal);
	}

	/* Seules les rubriques défilent. Sur un écran très bas, il en reste trois et tout le menu défile */
	nav {
		flex: 1 1 auto;
		min-block-size: min(calc(var(--wa-form-control-height) * 3), 100%);
		padding: var(--wa-space-xs);
		overflow-y: auto;
	}

	.end {
		display: flex;
		flex: none;
		flex-direction: column;
		align-items: start;
		overflow-wrap: anywhere;
	}

	.end ::slotted(*) {
		margin: var(--wa-space-s);
	}

	.reduced .end {
		align-items: center;
		contain: inline-size;
		overflow: hidden;
	}

	wa-drawer {
		--size: var(--width);
		--spacing: var(--wa-space-s);
	}

	wa-drawer::part(dialog) {
		overflow: hidden;
	}

	wa-drawer::part(body) {
		padding: 0;
		overflow: hidden;
	}

	wa-drawer.soft::part(dialog) {
		background-color: var(--wa-color-surface-lowered);
	}

	wa-drawer.solid::part(dialog) {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	wa-drawer.solid::part(close-button) {
		--wa-focus-ring: var(--ads-nav-focus-ring);
	}

	wa-drawer.solid::part(close-button__base) {
		background-color: transparent;
		color: var(--wa-color-brand-on-loud);
	}

	wa-drawer.solid::part(close-button__base):hover,
	wa-drawer.solid::part(close-button__base):active {
		background-color: var(--ads-nav-hover-fill);
	}
`;
