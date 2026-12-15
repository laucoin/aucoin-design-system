import { css } from "lit";

/**
 * Barre au fond de la couleur du logiciel. Seules les rubriques suivent : leurs variables sont internes au design system,
 * pour qu'un menu ouvert depuis la barre garde les couleurs de la page.
 */
export const solidBarStyles = css`
	.solid {
		--ads-nav-text: var(--wa-color-brand-on-loud);
		--ads-nav-disabled-text: color-mix(in oklab, var(--wa-color-brand-on-loud), var(--wa-color-brand-fill-loud) 40%);
		--ads-nav-hover-fill: color-mix(in oklab, var(--wa-color-brand-fill-loud), var(--wa-color-brand-on-loud) 15%);
		--ads-nav-current-fill: var(--wa-color-brand-on-loud);
		--ads-nav-current-text: var(--wa-color-brand-fill-loud);
		--ads-nav-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-color-brand-on-loud);

		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}
`;
